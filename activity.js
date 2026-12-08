/* LMO first-party aggregate website activity. No cookies or IDs. Tab-local source only; optional browser opt-out preference. */
(() => {
  'use strict';
  const origin = 'https://local-music-organizer-site.pages.dev';
  if (location.origin !== origin || navigator.webdriver) return;
  const pages = new Set(['/', '/missing-music-files', '/duplicate-songs-music-app', '/compare-audio-recordings', '/same-recording-different-names', '/support', '/privacy', '/open-source', '/why-i-built-shuffle-builder', '/listings']);
  function pagePath(path) { const p = path.replace(/\.html$/, '').replace(/\/$/, '') || '/'; return p === '/index' ? '/' : p; }
  const page = pagePath(location.pathname);
  if (!pages.has(page)) return;
  const params = new URLSearchParams(location.search);
  const optKey = 'lmo.activity.disabled';
  const sourceKey = 'lmo.activity.source.v2';
  // Browser-local preference. The persistent setting is authoritative across tabs.
  function privacySignal() { return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1'; }
  function preference() {
    try { return { disabled: localStorage.getItem(optKey) === '1', persistent: true }; } catch (_) {}
    try { return { disabled: sessionStorage.getItem(optKey) === '1', persistent: false }; } catch (_) {}
    return { disabled: false, persistent: false, unavailable: true };
  }
  function applyPreference(disabled) {
    // Read back the value rather than claim success when a browser blocks writes.
    try {
      if (disabled) localStorage.setItem(optKey, '1'); else localStorage.removeItem(optKey);
      if ((localStorage.getItem(optKey) === '1') === disabled) {
        try { sessionStorage.removeItem(optKey); sessionStorage.removeItem(sourceKey); } catch (_) {}
        return true;
      }
    } catch (_) {}
    try {
      if (disabled) sessionStorage.setItem(optKey, '1'); else sessionStorage.removeItem(optKey);
      sessionStorage.removeItem(sourceKey);
      return (sessionStorage.getItem(optKey) === '1') === disabled && !preference().persistent;
    } catch (_) { return false; }
  }
  const mode = params.get('lmo_monitor');
  const manage = page === '/privacy' && ['off', 'on', 'status'].includes(mode);
  let saved = true;
  if (manage && mode !== 'status') saved = applyPreference(mode === 'off');
  function showStatus() {
    const el = document.getElementById('lmo-activity-status');
    if (!el) return;
    const p = preference();
    let message;
    if (privacySignal()) message = 'Activity is excluded by your browser privacy signal (Do Not Track or Global Privacy Control). This signal takes priority over the saved preference.';
    else if (p.disabled && p.persistent) message = 'Activity excluded in this browser. Your future visits will not be counted in Activity.';
    else if (p.disabled) message = 'Activity excluded in this tab only. Browser storage is unavailable for a persistent preference.';
    else if (p.unavailable) message = 'Browser storage is unavailable. A persistent exclusion cannot be confirmed.';
    else message = 'Activity counting is enabled in this browser (subject to browser/network blocking).';
    if (!saved) message = 'Could not save the requested preference. ' + message;
    el.textContent = message;
  }
  if (page === '/privacy') {
    showStatus();
    window.addEventListener('storage', e => { if (e.key === optKey || e.key === null) showStatus(); });
    window.addEventListener('pageshow', showStatus);
  }
  if (manage || privacySignal() || preference().disabled) return;
  const campaigns = new Set(['gearspace','soundonsound','stereonet','macosaudio','macrumors','hydrogenaudio','macuser','arstechnica','lemmy','hifiguides','apfeltalk','audiosciencereview','vicontrol','musicradar','futuremusic','cdm','audioxpress','theaudiomagazine','hificafe','fazier','tinylaunch','launchscaler','alternativeto','macupdate','producthunt','builtbyindies','uneed','youtube','google','bing','newsletter']);
  const known = s => typeof s === 'string' && (s.startsWith('UTM: ') ? campaigns.has(s.slice(5)) : s.length <= 253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,62}$/i.test(s));
  let source = 'Direct / unknown', internal = false;
  try { const r = new URL(document.referrer); if (r.protocol === 'https:' || r.protocol === 'http:') { internal = r.origin === origin; source = internal ? 'Internal: ' + (pages.has(pagePath(r.pathname)) ? pagePath(r.pathname) : '/') : r.hostname.toLowerCase(); } } catch (_) {}
  const campaign = (params.get('utm_source') || '').trim().toLowerCase();
  let reload = false;
  try { reload = performance.getEntriesByType('navigation')[0]?.type === 'reload'; } catch (_) {}
  if (campaigns.has(campaign)) source = 'UTM: ' + campaign;
  else if (internal || (source === 'Direct / unknown' && reload)) {
    try { const saved = JSON.parse(sessionStorage.getItem(sourceKey) || 'null'); const age = Date.now() - (saved?.at || 0); if (saved && age >= 0 && age <= 1800000 && known(saved.source)) source = saved.source; } catch (_) {}
  }
  // Carry only a known source, for up to 30 minutes since the last qualifying page load.
  // A new untagged direct entry does not inherit an older external campaign.
  try { if (known(source)) sessionStorage.setItem(sourceKey, JSON.stringify({source, at: Date.now()})); else sessionStorage.removeItem(sourceKey); } catch (_) {}

  let sent = 0;
  const once = new Set();
  function emit(kind, target = '', single = false) {
    if (privacySignal() || preference().disabled) return;
    const key = kind + ':' + target;
    if (sent >= 40 || (single && once.has(key))) return;
    if (single) once.add(key);
    sent++;
    const body = JSON.stringify({ kind, page, source, target });
    // No wait, redirect, or navigation interception. No cookies on the request.
    try { fetch('/api/activity', { method: 'POST', body, keepalive: true, credentials: 'omit', headers: {'Content-Type':'application/json'}, cache: 'no-store' }).catch(() => {}); } catch (_) {}
  }
  emit('page_view', '', true);
  function classify(url) {
    if (url.protocol === 'mailto:') return ['contact', 'Email'];
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    const host = url.hostname.toLowerCase(), path = pagePath(url.pathname);
    if (host === 'apps.apple.com' && /\/id6790746382(?:\/|$)/.test(url.pathname)) return ['app_store', 'Mac App Store'];
    if (['youtube.com','www.youtube.com','youtu.be','www.youtube-nocookie.com'].includes(host)) return ['video', 'YouTube'];
    if (url.origin !== origin) return ['external', host];
    if (/\/LocalMusicOrganizer_UserGuide\.pdf$/i.test(url.pathname)) return ['guide', /^#page=\d{1,3}$/.test(url.hash) ? 'User Guide ' + url.hash : 'User Guide'];
    if (/^\/screenshots\/[a-z0-9._-]+\.(jpg|jpeg|png|webp)$/i.test(url.pathname)) return ['screenshot', url.pathname];
    if (/^\/go-[1-6]$/.test(path)) return ['resource', path];
    if (pages.has(path) && path !== page) return ['internal', path];
    if (pages.has(path) && /^#[a-z0-9-]{1,70}$/i.test(url.hash)) return ['section', url.hash];
    return null;
  }
  function clicked(e) {
    if (!e.isTrusted || (e.type === 'auxclick' && e.button !== 1) || (e.type === 'click' && e.button !== 0)) return;
    const element = e.target instanceof Element ? e.target : null;
    if (e.type === 'click' && element) {
      // Embedded demos are explicit user actions, not automatic video loads.
      // Reuse the existing video/YouTube aggregate event; never track playback.
      if (element.closest('button.lmo-demo-trigger[data-youtube-id], button#recover-video-button, button#fingerprint-video-play')) {
        emit('video', 'YouTube');
        return;
      }
      const button = element.closest('button.shot-button, button[data-shot-file]');
      if (button) {
        const file = button.dataset.shotFile || button.querySelector('img')?.src;
        if (file) {
          try {
            const name = new URL(file, origin).pathname.split('/').pop();
            if (/^[a-z0-9._-]+\.(jpg|jpeg|png|webp)$/i.test(name)) emit('screenshot', '/screenshots/' + name);
          } catch (_) {}
        }
        return;
      }
    }
    const a = element?.closest('a[href]');
    if (!a) return;
    try { const result = classify(new URL(a.href, origin)); if (result) emit(...result); } catch (_) {}
  }
  document.addEventListener('click', clicked, true);
  document.addEventListener('auxclick', clicked, true);
  let pending = false;
  function scroll() {
    if (pending || document.visibilityState !== 'visible') return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      const height = document.documentElement.scrollHeight;
      if (height <= innerHeight + 20 || scrollY <= 0) return;
      const depth = (scrollY + innerHeight) / height;
      if (depth >= .5) emit('scroll50', '', true);
      if (depth >= .9) emit('scroll90', '', true);
    });
  }
  window.addEventListener('scroll', scroll, {passive: true});
  let remaining = 30000, start = 0, timer;
  function visibility() {
    clearTimeout(timer);
    if (start) remaining -= performance.now() - start;
    start = 0;
    if (remaining <= 0) { emit('engaged30', '', true); return; }
    if (document.visibilityState === 'visible') {
      start = performance.now();
      timer = setTimeout(() => { remaining = 0; start = 0; emit('engaged30', '', true); }, remaining);
    }
  }
  document.addEventListener('visibilitychange', visibility);
  visibility();
})();
