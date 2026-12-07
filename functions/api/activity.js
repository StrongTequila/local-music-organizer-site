// Only this endpoint uses LMO_ACTIVITY. No license database access.
const origin = 'https://local-music-organizer-site.pages.dev';
const pages = new Set(['/', '/missing-music-files', '/duplicate-songs-music-app', '/compare-audio-recordings', '/same-recording-different-names', '/support', '/privacy', '/open-source', '/why-i-built-shuffle-builder', '/listings']);
const host = s => typeof s === 'string' && s.length <= 253 && /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{0,62}$/i.test(s);
const campaigns = new Set(['gearspace','soundonsound','stereonet','macosaudio','macrumors','hydrogenaudio','macuser','arstechnica','lemmy','hifiguides','apfeltalk','audiosciencereview','vicontrol','musicradar','futuremusic','cdm','audioxpress','theaudiomagazine','hificafe','fazier','tinylaunch','launchscaler','alternativeto','macupdate','producthunt','builtbyindies','uneed','youtube','google','bing','newsletter']);
function validSource(s) { return s === 'Direct / unknown' || (typeof s === 'string' && s.startsWith('UTM: ') && campaigns.has(s.slice(5))) || (typeof s === 'string' && s.startsWith('Internal: ') && pages.has(s.slice(10))) || host(s); }
function validTarget(k, t) {
  if (typeof t !== 'string' || t.length > 253) return false;
  switch(k) {
    case 'page_view': case 'engaged30': case 'scroll50': case 'scroll90': return t === '';
    case 'app_store': return t === 'Mac App Store';
    case 'guide': return /^User Guide(?: #page=\d{1,3})?$/.test(t);
    case 'video': return t === 'YouTube';
    case 'contact': return t === 'Email';
    case 'external': return host(t);
    case 'internal': return pages.has(t);
    case 'section': return /^#[a-z0-9-]{1,70}$/i.test(t);
    case 'resource': return /^\/go-[1-6]$/.test(t);
    case 'screenshot': return /^\/screenshots\/[a-z0-9._-]+\.(jpg|jpeg|png|webp)$/i.test(t);
    default: return false;
  }
}
function reply(status) { return new Response(null, {status, headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}}); }
export async function onRequest({request, env}) {
  if (request.method !== 'POST') return reply(405);
  if (new URL(request.url).origin !== origin || request.headers.get('Origin') !== origin || request.headers.get('Sec-Fetch-Site') === 'cross-site') return reply(403);
  if (request.headers.get('Sec-GPC') === '1' || request.headers.get('DNT') === '1') return reply(204);
  if (!env.LMO_ACTIVITY) return reply(503);
  if (!(request.headers.get('Content-Type') || '').startsWith('application/json')) return reply(415);
  // Hard bound even for chunked requests; never log arbitrary payloads.
  const reader = request.body?.getReader(); if (!reader) return reply(400);
  let size = 0, chunks = [];
  try {
    while (true) { const {done,value} = await reader.read(); if (done) break; size += value.byteLength; if (size > 2048) { await reader.cancel(); return reply(413); } chunks.push(value); }
    const bytes = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { bytes.set(chunk,offset); offset += chunk.byteLength; }
    const e = JSON.parse(new TextDecoder().decode(bytes));
    if (!e || !pages.has(e.page) || !validSource(e.source) || !validTarget(e.kind,e.target)) return reply(400);
    const ua = request.headers.get('User-Agent') || '';
    if (/bot\b|spider|crawler|headless|curl\/|wget\//i.test(ua)) return reply(204);
    const os = /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Android/i.test(ua) ? 'Android' : /Macintosh|Mac OS X/i.test(ua) ? 'macOS' : /Windows/i.test(ua) ? 'Windows' : /Linux/i.test(ua) ? 'Linux' : 'Other / unknown';
    env.LMO_ACTIVITY.writeDataPoint({indexes:[e.kind], blobs:[e.kind,e.page,e.source,e.target,os]});
    return reply(204);
  } catch (_) { return reply(400); }
}
