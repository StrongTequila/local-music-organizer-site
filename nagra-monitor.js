/* Load the heavy 3D meter only while the user is looking at it. */
(() => {
  'use strict';
  const launch = document.getElementById('lmo-monitor-launch');
  const dialog = document.getElementById('lmo-monitor-dialog');
  const close = document.getElementById('lmo-monitor-close');
  const host = document.getElementById('lmo-monitor-frame-host');
  if (!launch || !dialog || !close || !host) return;
  let frame = null;
  let previousOverflow = '';
  function sourceURL() {
    const url = new URL('nagra-monitor.html', document.baseURI);
    url.searchParams.set('v','20270101n');
    // The parent navigation is the real measurement, not the iframe download.
    const navigation = performance.getEntriesByType('navigation')[0];
    if (/^https?:$/.test(location.protocol) && navigation &&
        navigation.requestStart > 0 && navigation.responseStart >= navigation.requestStart) {
      url.searchParams.set('response', String(Math.round(navigation.responseStart - navigation.requestStart)));
    }
    return url.href;
  }
  function openPanel() {
    if (dialog.open) return;
    previousOverflow = document.documentElement.style.overflow;
    // Open first so the canvas sees its actual viewport, not a zero-size hidden element.
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    launch.setAttribute('aria-expanded', 'true');
    frame = document.createElement('iframe');
    frame.title = 'Vintage site monitor';
    frame.referrerPolicy = 'no-referrer';
    frame.src = sourceURL();
    host.replaceChildren(frame);
    close.focus({preventScroll:true});
  }
  function closePanel() { if (dialog.open) dialog.close(); }
  launch.addEventListener('click', openPanel);
  close.addEventListener('click', closePanel);
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closePanel();
  });
  dialog.addEventListener('close', () => {
    // Removing the frame destroys its WebGL context, timers and requests.
    host.replaceChildren();
    frame = null;
    document.documentElement.style.overflow = previousOverflow;
    launch.setAttribute('aria-expanded', 'false');
    launch.focus({preventScroll:true});
  });
  window.addEventListener('message', event => {
    if (!frame || event.source !== frame.contentWindow || event.origin !== location.origin) return;
    if (event.data === 'lmo-nagra-close') closePanel();
  });
})();
