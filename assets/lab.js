/* The lab lock. Locked apps are AES-256 encrypted; the password unwraps the key that opens them.
   A device that has unlocked once remembers the key until you press "Lock" on the experiments page. */
(function () {
  const W = 'ALRkmFgeGrpNp4OW5kTd9g==.heDJbAW+fhHv7Kd8.2gJ89KxVt+/eIQjevPou30VUrmmq9ZajnfaugV82udQzLDwF4BLNFhXo4m6DKOHy', STORE = 'lab-key', enc = new TextEncoder();
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const b64 = u => btoa(String.fromCharCode(...u));
  const [salt, iv, wrapped] = W.split('.').map(bytes);
  const asKey = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  /* first 12 bytes of every locked file are its nonce */
  const open = async (key, data) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.subarray(0, 12) }, key, data.subarray(12)));
  const Lab = {
    bytes, open,
    async saved() { try { const k = localStorage.getItem(STORE); return k ? await asKey(bytes(k)) : null; } catch (e) { return null; } },
    async unlock(password) {
      const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
      const kek = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 310000 }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      let raw; try { raw = new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, kek, wrapped)); } catch (e) { return null; }
      try { localStorage.setItem(STORE, b64(raw)); } catch (e) {}
      return asKey(raw);
    },
    forget() { try { localStorage.removeItem(STORE); } catch (e) {} },
    /* used by each locked app page */
    async gate(file) {
      const form = document.querySelector('form'), pw = form.querySelector('input'), msg = document.querySelector('output');
      const run = async key => {
        form.hidden = true; msg.textContent = 'Loading';
        const r = await fetch(file); if (!r.ok) throw new Error('missing');
        const html = new TextDecoder().decode(await open(key, new Uint8Array(await r.arrayBuffer())));
        delete window.Lab; document.open(); document.write(html); document.close();
      };
      const fail = () => { form.hidden = false; msg.textContent = 'That didn\u2019t load. Try again.'; };
      form.addEventListener('submit', async e => {
        e.preventDefault(); if (!pw.value) return pw.focus();
        msg.textContent = 'Checking'; const key = await Lab.unlock(pw.value).catch(() => null); pw.value = '';
        if (key) run(key).catch(fail); else msg.textContent = 'Nope.';
      });
      const key = await Lab.saved(); if (key) run(key).catch(() => { Lab.forget(); fail(); }); else { form.hidden = false; pw.focus(); }
    }
  };
  window.Lab = Lab;
})();
