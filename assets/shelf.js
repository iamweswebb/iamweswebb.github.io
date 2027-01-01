/* The lab list. One password reveals it here and opens every app.
   ARCHIVE: apps that live on the archive page instead of the experiments page. To move one, add or remove its file name. */
{
  const ARCHIVE = ['weight-tracker', 'loops', 'undertow'];
  const LIST = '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';
  const form = document.getElementById('lab'), pw = document.getElementById('pw'), msg = document.getElementById('msg'), shelf = document.getElementById('shelf');
  const old = shelf.dataset.show === 'archive', file = href => href.replace(/\/(index\.html)?$|\.html$/, '').split('/').pop();
  const row = ([href, name, about]) => {
    const a = document.createElement('a'), n = document.createElement('strong'), d = document.createElement('span');
    a.href = href; n.textContent = name; d.textContent = about || ''; a.append(n, d); return a;
  };
  const reveal = async key => {
    const list = JSON.parse(new TextDecoder().decode(await Lab.open(key, Lab.bytes(LIST))));
    const rows = list.filter(r => ARCHIVE.includes(file(r[0])) === old).map(r => { const a = row(r); a.target = '_blank'; a.rel = 'noreferrer'; return a; });
    if (!old) { const more = row(['archive.html', 'Archive \u2192']); more.className = 'more'; rows.push(more); }
    const lock = document.createElement('button'); lock.id = 'relock'; lock.type = 'button'; lock.textContent = 'Lock this device';
    lock.onclick = () => { Lab.forget(); shelf.hidden = true; shelf.replaceChildren(); form.hidden = false; };
    shelf.replaceChildren(...rows, lock); shelf.hidden = false; form.hidden = true; msg.textContent = '';
  };
  pw.addEventListener('input', () => { msg.textContent = ''; });
  form.addEventListener('submit', async ev => {
    ev.preventDefault(); if (!pw.value) return pw.focus();
    msg.textContent = 'Checking'; const key = await Lab.unlock(pw.value).catch(() => null); pw.value = '';
    if (key) reveal(key); else msg.textContent = 'Nope.';
  });
  Lab.saved().then(key => { if (key) return reveal(key); form.hidden = false; }).catch(() => { Lab.forget(); form.hidden = false; });
}
