/* Visitor counts, sent to GoatCounter: what happens, never who did it. No cookies.
   siteCount(path, title) counts one event, once per page load. siteCount.app(id) counts how long an app holds people.
   On a page: <script src="/assets/track.js" data-app="pocket"></script>. Locked apps are started by lab.js. */
(() => {
  if (window.siteCount) return;
  const SITE = 'https://iamweswebb.goatcounter.com/count', here = document.currentScript, queue = [], sent = new Set();
  /* tool: counts only while someone is using it. The others count while on screen, or while playing if we can tell. */
  const APPS = {
    'pocket': { name: 'Pocket', playing: () => !!document.querySelector('#play.on') },
    'salvaged-sun': { name: 'The Salvaged Sun', tool: 1 },
    'lull': { name: 'Lull', playing: () => document.querySelector('#bGo')?.getAttribute('aria-label') === 'Rest' },
    'driftfield': { name: 'Driftfield' }, 'sample-looper': { id: 'orbit', name: 'Orbit' }, 'drone-synth': { id: 'drone', name: 'Drøne' },
    'adhd-mute': { id: 'mute', name: 'Müte' }, 'layers': { name: 'Layers' }, 'loops': { name: 'Loops' }, 'undertow': { name: 'Undertow' }, 'slow-air': { name: 'Slow Air' },
    'kerf': { name: 'Kerf', tool: 1 }, 'bionic-reading': { name: 'Bionic Reading', tool: 1 }, 'weight-tracker': { name: 'Weight tracker', tool: 1 }, 'project-mgmt': { id: 'project-tracker', name: 'Project tracker', tool: 1 }
  };
  const MINUTES = [1, 5, 15, 30];

  /* one at a time, so GoatCounter's rate limit never drops any */
  const pump = setInterval(() => {
    if (!queue.length || !window.goatcounter || !window.goatcounter.count) return;
    try { window.goatcounter.count(queue.shift()); } catch (e) {}
  }, 350);
  setTimeout(() => { if (!window.goatcounter) clearInterval(pump); }, 60000); // blocked by the browser: stop trying

  window.siteCount = (path, title) => { if (sent.has(path)) return; sent.add(path); queue.push({ path, title, event: true }); };

  siteCount.app = (file, opened) => {
    const a = APPS[file]; if (!a || siteCount.app.on) return; siteCount.app.on = true;
    const id = a.id || file; if (opened) siteCount(id + '-open', a.name + ': opened');
    let used = 0, secs = 0, last = performance.now();
    for (const e of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(e, ev => { if (used || ev.type !== 'pointermove') used = performance.now(); }, { capture: true, passive: true });
    setInterval(() => {
      const now = performance.now(), dt = Math.min(now - last, 70000) / 1000; last = now; // a sleeping laptop doesn't count
      const on = a.playing ? a.playing() : used && !document.hidden && (!a.tool || now - used < 120000);
      if (!on) return; secs += dt;
      for (const m of MINUTES) if (secs >= m * 60) siteCount(`${id}-${m}-min`, `${a.name}: still going after ${m} minute${m > 1 ? 's' : ''}`);
    }, 5000);
  };

  /* arrived from one of the short video links, like /jam */
  const from = new URLSearchParams(location.search).get('utm_campaign');
  if (from && /^[a-z0-9-]{1,40}$/.test(from)) siteCount('from-' + from, 'Came from video: ' + from.replace(/-/g, ' '));

  const s = document.createElement('script'); s.async = true; s.dataset.goatcounter = SITE; s.src = 'https://gc.zgo.at/count.js';
  if (window.__lab) s.dataset.goatcounterSettings = '{"no_onload":true}'; // locked apps count as opened instead of as a page view
  if (!document.querySelector('script[data-goatcounter]')) document.head.appendChild(s);
  if (here && here.dataset.app) siteCount.app(here.dataset.app);
})();
