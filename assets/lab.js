/* The lab lock: a curtain, not a vault. Apps in experiments/open are plain files shown once the password is right.
   Any remaining .lab file is AES-256 encrypted, and the same password unwraps the key that opens it.
   A device that has unlocked once remembers the key until you press "Lock" on the experiments page. */
(function () {
  const W = 'ALRkmFgeGrpNp4OW5kTd9g==.heDJbAW+fhHv7Kd8.2gJ89KxVt+/eIQjevPou30VUrmmq9ZajnfaugV82udQzLDwF4BLNFhXo4m6DKOHy', STORE = 'lab-key', enc = new TextEncoder();
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const b64 = u => btoa(String.fromCharCode(...u));
  const [salt, iv, wrapped] = W.split('.').map(bytes);
  const asKey = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  /* first 12 bytes of every locked file are its nonce */
  const open = async (key, data) => new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.subarray(0, 12) }, key, data.subarray(12)));
  /* Swap the app into this page. Not document.write: that leaves browsers unable to hold on to a drag (knobs, sliders, keys). */
  const show = async html => {
    const doc = new DOMParser().parseFromString(html, 'text/html'), root = document.documentElement;
    const scripts = [...doc.querySelectorAll('script')].filter(s => !s.closest('template'));
    for (const a of [...root.attributes]) root.removeAttribute(a.name);
    for (const a of doc.documentElement.attributes) root.setAttribute(a.name, a.value);
    root.replaceChild(document.adoptNode(doc.head), document.head);
    root.replaceChild(document.adoptNode(doc.body), document.body);
    /* styles first, so the app measures a finished layout */
    await Promise.all([...document.querySelectorAll('link[rel="stylesheet"]')].map(l => l.sheet ? 0 : new Promise(ok => { l.onload = l.onerror = ok; setTimeout(ok, 3000); })));
    /* scripts that arrive this way don't run by themselves: replace each with a live copy, in order */
    const runs = s => !s.type || /^(module|(text|application)\/(java|ecma)script)$/i.test(s.type);
    const later = [];
    const run = old => new Promise(ok => {
      const s = document.createElement('script'); for (const a of old.attributes) s.setAttribute(a.name, a.value);
      s.textContent = old.textContent; const wait = s.src || s.type === 'module';
      if (wait) { if (!old.hasAttribute('async')) s.async = false; s.onload = s.onerror = ok; }
      old.replaceWith(s); if (!wait || old.hasAttribute('async')) ok();
    });
    for (const s of scripts) { if (s.type === 'importmap') await Promise.race([run(s), 0]); else if (runs(s)) { if (s.type === 'module' || (s.defer && s.src)) later.push(s); else await run(s); } }
    for (const s of later) await run(s);
    document.dispatchEvent(new Event('DOMContentLoaded', { bubbles: true })); window.dispatchEvent(new Event('load')); window.dispatchEvent(new Event('resize'));
  };
  /* Driftfield once had an offline helper that kept serving old copies. Clear it out wherever it's still installed. */
  const tidy = async () => {
    try {
      for (const g of await navigator.serviceWorker.getRegistrations()) if (g.scope.endsWith('/experiments/driftfield/')) await g.unregister();
      for (const k of await caches.keys()) if (k.startsWith('driftfield-')) await caches.delete(k);
    } catch (e) {}
  };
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
        await tidy();
        const r = await fetch(file, { cache: 'no-cache' }); if (!r.ok) throw new Error('missing');
        const data = new Uint8Array(await r.arrayBuffer());
        const html = new TextDecoder().decode(/\.lab$/.test(file) ? await open(key, data) : data);
        delete window.Lab; window.__lab = 1; await show(html);
        const t = document.createElement('script'), app = location.pathname.replace(/\/(index\.html)?$|\.html$/, '').split('/').pop();
        t.src = '/assets/track.js'; t.onload = () => window.siteCount && siteCount.app(app, true); document.head.appendChild(t);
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
