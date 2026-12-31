/* Project Fireground web server. Serves the game, which is one page, and keeps the maps made in the Studio.
   No packages needed. Settings it reads:
     PORT                         where to listen (Railway sets this)
     STUDIO_PASSWORD              the owner's password for the Studio, 10 or more characters. Without it the Studio stays locked
     RAILWAY_VOLUME_MOUNT_PATH    where a Railway volume is attached (Railway sets this). Without one the Studio can't save here
     STUDIO_DATA                  a folder to use instead, for running it on your own computer */
import http from 'node:http';
import {createHash, createHmac, randomBytes, scryptSync, timingSafeEqual} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, readdirSync, renameSync, statSync, unlinkSync, writeFileSync} from 'node:fs';
import {promisify} from 'node:util';
import path from 'node:path';
import zlib from 'node:zlib';
import {fileURLToPath} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), PUB = path.join(HERE, 'public'), PORT = +process.env.PORT || 8080;
const VOL = process.env.RAILWAY_VOLUME_MOUNT_PATH || process.env.STUDIO_DATA || '', DATA = VOL && path.join(VOL, 'studio');
const PW = process.env.STUDIO_PASSWORD || '', READY = PW.length >= 10, MAX = 8 * 1024 * 1024, DAYS = 14;
// a new password signs everyone out, because the key comes from it
const KEY = READY ? scryptSync(PW, 'project-fireground-studio', 32) : randomBytes(32);
const gzip = promisify(zlib.gzip), brotli = promisify(zlib.brotliCompress), log = (...a) => console.log(new Date().toISOString(), ...a);

const HEAD = {
  'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()', 'Strict-Transport-Security': 'max-age=31536000',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'",
};
const MIME = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.mp3': 'audio/mpeg'};

/* ---------- files ---------- */
let SAVE = false;
if (DATA) try { mkdirSync(path.join(DATA, 'versions'), {recursive: true}); writeFileSync(path.join(DATA, '.ok'), 'ok'); SAVE = true } catch (e) { log('the storage can not be written to:', e.message) }
const readJ = (f, d) => { try { return JSON.parse(readFileSync(path.join(DATA, f), 'utf8')) } catch (e) { if (e.code !== 'ENOENT') log('could not read', f, e.message); return d } };
// written next to the old file first, so a power cut never leaves half a file
const writeJ = (f, v) => { const p = path.join(DATA, f), t = p + '.' + randomBytes(4).toString('hex') + '.tmp'; writeFileSync(t, typeof v === 'string' ? v : JSON.stringify(v)); renameSync(t, p) };
let live = SAVE ? readJ('live.json', null) : null, list = SAVE ? readJ('versions/index.json', []) : [], draft = SAVE ? readJ('draft.json', null) : null;

/* ---------- only what the map can use gets through ---------- */
const num = (v, a, b, z = 0) => Number.isFinite(+v) ? Math.min(b, Math.max(a, +v)) : z, txt = (v, n = 60) => String(v ?? '').slice(0, n);
function clean(d) {
  const o = {fg: 1, rev: 0, t: num(d?.t, 0, 1e15), obj: {}, fold: {}};
  if (!d || typeof d !== 'object' || typeof d.obj !== 'object' || !d.obj) return null;
  for (const k of Object.keys(d.fold || {}).slice(0, 2000)) { const f = d.fold[k]; if (/^f:[\w-]{1,24}$/.test(k) && f) o.fold[k] = {n: txt(f.n) || 'Folder', ...(f.gr ? {gr: 1} : {}), ...(f.lk ? {lk: 1} : {}), ...(f.hd ? {hd: 1} : {})} }
  let c = 0;
  for (const k of Object.keys(d.obj)) {
    const s = d.obj[k];
    if (!/^[wpn]:[\w.~@,:-]{1,60}$/.test(k) || !s || !Array.isArray(s.g) || typeof s.id !== 'string' || !/^_?[\w~]{1,24}$/.test(s.id) || ++c > 40000) continue;
    const q = {id: s.id, g: [num(s.g[0], -3000, 20000), num(s.g[1], -3000, 20000)], y: num(s.y, -60, 600), a: num(s.a, -1000, 1000)};
    if (Array.isArray(s.r) && (+s.r[0] || +s.r[1])) q.r = [num(s.r[0], -7, 7), num(s.r[1], -7, 7)];
    if (Array.isArray(s.s) && s.s.some(v => +v !== 1)) q.s = [0, 1, 2].map(i => num(s.s[i], .05, 20, 1));
    if (s.n) q.n = txt(s.n);
    if (s.f && Object.hasOwn(o.fold, s.f)) q.f = s.f;
    for (const e of ['lk', 'hd', 'dl']) if (s[e]) q[e] = 1;
    o.obj[k] = q;
  }
  return o;
}

/* ---------- versions ---------- */
const KEEP = {save: 40, auto: 20, live: 40, before: 20};
function keepVersion(kind, doc, note) {
  const id = Date.now().toString(36) + randomBytes(3).toString('hex');
  writeJ(`versions/${id}.json`, {doc});
  list.unshift({id, t: Date.now(), n: Object.keys(doc.obj).length, kind, ...(note ? {note: txt(note, 120)} : {})});
  const seen = {};
  list = list.filter(v => { seen[v.kind] = (seen[v.kind] || 0) + 1; if (seen[v.kind] <= (KEEP[v.kind] || 20)) return true; try { unlinkSync(path.join(DATA, 'versions', v.id + '.json')) } catch {} return false });
  writeJ('versions/index.json', list);
}

/* ---------- the game page, with the live map inside it ---------- */
const files = new Map(), MARK = '<script id="fgLive" type="application/json">null</script>';
function load(dir, at) { for (const n of readdirSync(dir)) { const p = path.join(dir, n); statSync(p).isDirectory() ? load(p, at + n + '/') : files.set(at + n, {type: MIME[path.extname(n)] || 'application/octet-stream', raw: readFileSync(p)}) } }
load(PUB, '/');
const page = files.get('/index.html').raw.toString('utf8');
if (!page.includes(MARK)) log('this page has no place for the live map, so the Studio is off');
let turn = 0;
async function bake(f, raw) {
  const t = ++turn; f.t = t;
  Object.assign(f, {raw, tag: '"' + createHash('sha256').update(raw).digest('base64url').slice(0, 22) + '"', gz: null, br: null});
  if (!/text|json|javascript|svg/.test(f.type)) return;
  const gz = await gzip(raw, {level: 6}); if (f.t === t) f.gz = gz;
  const br = await brotli(raw, {params: {[zlib.constants.BROTLI_PARAM_QUALITY]: 6, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: raw.length}}); if (f.t === t) f.br = br;
}
const setPage = () => bake(files.get('/index.html'), Buffer.from(page.replace(MARK, () => MARK.replace('null', () => JSON.stringify({v: 1, doc: live?.doc || null}).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, c => c === '\u2028' ? '\\u2028' : '\\u2029'))), 'utf8'));

/* ---------- who is asking ---------- */
const mac = s => createHmac('sha256', KEY).update(s).digest('base64url'), same = (a, b) => { const x = Buffer.from(a), y = Buffer.from(b); return x.length === y.length && timingSafeEqual(x, y) };
const isIn = q => { if (!READY) return false; const m = /(?:^|;\s*)fgs=([^;]+)/.exec(q.headers.cookie || ''), p = m && m[1].split('.'); return !!p && p.length === 3 && +p[0] > Date.now() && same(p[2], mac(p[0] + '.' + p[1])) };
const cookie = (v, age) => `fgs=${v}; Path=/api/studio; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}`;
const tries = new Map(), WAIT = 10 * 60e3;
function tooMany(ip) { const n = Date.now(); for (const [k, v] of tries) { const l = v.filter(t => n - t < WAIT); l.length ? tries.set(k, l) : tries.delete(k) } return (tries.get(ip)?.length || 0) >= 8 || (tries.get('*')?.length || 0) >= 60 }
const missed = ip => { for (const k of [ip, '*']) tries.set(k, [...(tries.get(k) || []), Date.now()]) };

const body = q => new Promise((y, n) => {
  if (+q.headers['content-length'] > MAX) { q.resume(); return n(Object.assign(new Error('That map is too big to save here'), {code: 413})) }
  const a = []; let l = 0;
  q.on('data', c => { l += c.length; if (l > MAX) { q.destroy(); n(Object.assign(new Error('That map is too big to save here'), {code: 413})) } else a.push(c) });
  q.on('end', () => { try { y(JSON.parse(Buffer.concat(a).toString('utf8') || '{}')) } catch { n(Object.assign(new Error('That did not arrive in one piece'), {code: 400})) } }); q.on('error', n);
});
const err = (code, m, x) => Object.assign(new Error(m), {code, x});

async function api(q, r, at) {
  const send = (o, h = {}, code = 200) => { r.writeHead(code, {...HEAD, 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...h}); r.end(JSON.stringify(o)) };
  try {
    const m = q.method, get = m === 'GET';
    // only our own page may ask, never a form or a script from another site
    if (q.headers['x-studio'] !== '1') throw err(403, 'Not from the Studio');
    if (q.headers.origin && new URL(q.headers.origin).host !== q.headers.host) throw err(403, 'Not from the Studio');
    if (get && at === 'me') return send({v: 1, set: READY, in: isIn(q), store: SAVE ? 'volume' : 'temp'});
    if (m === 'POST' && at === 'login') {
      if (!READY) throw err(403, 'The Studio has no password yet');
      const ip = String(q.headers['x-real-ip'] || q.socket.remoteAddress || '');
      if (tooMany(ip)) throw err(429, 'Too many tries. Wait ten minutes and try again');
      const p = String((await body(q)).p ?? '');
      if (!same(createHash('sha256').update(p).digest('hex'), createHash('sha256').update(PW).digest('hex'))) { missed(ip); log('studio: wrong password'); await new Promise(y => setTimeout(y, 400)); throw err(401, 'That password is not right') }
      const t = Date.now() + DAYS * 864e5, n = randomBytes(9).toString('base64url'); log('studio: signed in');
      return send({ok: 1}, {'Set-Cookie': cookie(`${t}.${n}.${mac(t + '.' + n)}`, DAYS * 86400)});
    }
    if (m === 'POST' && at === 'logout') return send({ok: 1}, {'Set-Cookie': cookie('', 0)});
    if (!isIn(q)) throw err(401, 'Sign in first');
    if (!SAVE) throw err(503, 'The server has no storage yet');
    if (get && at === 'draft') return send(draft);
    if (m === 'PUT' && at === 'draft') {
      const b = await body(q), doc = clean(b.doc); if (!doc) throw err(400, 'That is not a map');
      if (draft && b.base !== draft.rev) { if (!b.force) throw err(409, 'The draft on the server is a different one', {rev: draft.rev, t: draft.t}); keepVersion('before', draft.doc) }
      const last = list.find(v => v.kind === 'auto' || v.kind === 'save');
      draft = {rev: (draft?.rev || 0) + 1, t: Date.now(), doc}; writeJ('draft.json', draft);
      if (b.kind === 'save') keepVersion('save', doc); else if (!last || Date.now() - last.t > 10 * 60e3) keepVersion('auto', doc);
      return send({rev: draft.rev, t: draft.t});
    }
    if (get && at === 'versions') return send({list});
    const v = /^versions\/([a-z0-9]{6,24})$/.exec(at);
    if (get && v) { if (!list.some(e => e.id === v[1])) throw err(404, 'That version is gone'); return send(readJ(`versions/${v[1]}.json`, null) || (() => { throw err(404, 'That version is gone') })()) }
    if (m === 'POST' && at === 'live') {
      const b = await body(q), doc = clean(b.doc); if (!doc) throw err(400, 'That is not a map');
      const nx = {rev: (live?.rev || 0) + 1, t: Date.now(), doc}; writeJ('live.json', nx); live = nx; keepVersion('live', doc, b.note); await setPage(); log('studio: new live map,', Object.keys(doc.obj).length, 'changes');
      return send({rev: nx.rev, t: nx.t});
    }
    throw err(404, 'Not here');
  } catch (e) { const c = e.code >= 400 && e.code < 600 ? e.code : 500; if (c === 500) log('studio error', e); if (!r.headersSent) send({error: c === 500 ? 'Something went wrong on the server' : e.message, ...(e.x || {})}, {}, c) }
}

const server = http.createServer((q, r) => {
  let p; try { p = decodeURIComponent(new URL(q.url, 'http://x').pathname) } catch { p = '/' }
  if (p === '/health') { r.writeHead(200, {'Content-Type': 'text/plain'}); return r.end('ok') }
  if (p.startsWith('/api/studio/')) return void api(q, r, p.slice(12));
  if (q.method !== 'GET' && q.method !== 'HEAD') { r.writeHead(405, HEAD); return r.end() }
  const f = files.get(p) || files.get('/index.html'), h = {...HEAD, 'Content-Type': f.type, 'Cache-Control': 'no-cache', ETag: f.tag, Vary: 'Accept-Encoding'};
  if (q.headers['if-none-match'] === f.tag) { r.writeHead(304, h); return r.end() }
  const a = q.headers['accept-encoding'] || ''; let b = f.raw;
  if (f.br && /\bbr\b/.test(a)) { b = f.br; h['Content-Encoding'] = 'br' } else if (f.gz && /\bgzip\b/.test(a)) { b = f.gz; h['Content-Encoding'] = 'gzip' }
  h['Content-Length'] = b.length; r.writeHead(200, h); r.end(q.method === 'HEAD' ? undefined : b);
});
server.requestTimeout = 60e3; server.headersTimeout = 20e3;
for (const f of files.values()) if (f !== files.get('/index.html')) bake(f, f.raw).catch(e => log(e));
setPage().catch(e => log(e));
server.listen(PORT, () => log(`up on ${PORT}. Studio password ${READY ? 'is set' : 'is not set'}, storage ${SAVE ? 'at ' + DATA : 'not attached'}, live map ${live ? 'rev ' + live.rev : 'is the original'}`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 4000).unref() });
