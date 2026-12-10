// Cliente del Apps Script. Sin URL o clave = modo solo local (no hace nada ni da errores).
import * as store from './store.js';

const SKEY = 'rutina:sync';
// URL pública del Apps Script. Sola no da acceso: sin la clave el servidor rechaza todo.
export const DEFAULT_URL = 'https://script.google.com/macros/s/AKfycbwb9XVCp8fPCXeM2Io6HY6DUxh3Wou2fR-f4Kc54fq-HNsDYByN7X665zsqtaTXjI9ELw/exec';
let cfg = { url: '', key: '', lastPull: 0, lastOk: 0, lastError: '' };
let status = 'idle'; // idle | busy | ok | err
let timer = null;
let running = false;
const listeners = new Set();

function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* noop */ } }

export function loadSync() {
  try { const raw = lsGet(SKEY); if (raw) cfg = { ...cfg, ...JSON.parse(raw) }; } catch (e) { /* noop */ }
  if (!cfg.url) cfg.url = DEFAULT_URL;
}
function saveSync() { lsSet(SKEY, JSON.stringify(cfg)); }
function notify() { listeners.forEach((fn) => { try { fn(); } catch (e) { /* noop */ } }); }
export function onStatus(fn) { listeners.add(fn); }
export function getSyncInfo() { return { url: cfg.url, key: cfg.key, lastOk: cfg.lastOk, lastError: cfg.lastError, status, configured: isConfigured(), pending: store.pendingCount() }; }
export function isConfigured() { return !!(cfg.url && cfg.key); }
export function setCredentials(url, key) {
  cfg.url = (url || '').trim() || DEFAULT_URL; cfg.key = (key || '').trim(); cfg.lastPull = 0; cfg.lastError = '';
  saveSync(); status = 'idle'; notify();
}

async function call(action, extra = {}) {
  if (!isConfigured()) throw new Error('Falta la URL o la clave.');
  let res;
  try {
    res = await fetch(cfg.url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ key: cfg.key, action, ...extra }),
      redirect: 'follow',
    });
  } catch (e) { throw new Error('No hay conexión con el Apps Script.'); }
  let data;
  try { data = await res.json(); } catch (e) { throw new Error('Respuesta no válida. Revisa la URL /exec y que el acceso sea "Cualquiera".'); }
  if (!data || data.ok !== true) throw new Error((data && data.error) === 'unauthorized' ? 'Clave incorrecta.' : ((data && data.error) || 'Error del servidor.'));
  return data;
}

export async function ping() {
  status = 'busy'; notify();
  try { await call('ping'); status = 'ok'; cfg.lastError = ''; notify(); return { ok: true }; }
  catch (e) { status = 'err'; cfg.lastError = e.message; saveSync(); notify(); return { ok: false, error: e.message }; }
}

export async function syncNow() {
  if (!isConfigured() || running) return { ok: false, skipped: true };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return { ok: false, skipped: true };
  running = true; status = 'busy'; notify();
  try {
    const rows = store.pendingRows();
    if (rows.length) {
      const r = await call('push', { rows });
      store.ackPushed(rows);
      if (r.newer && r.newer.length) store.applyRows(r.newer); // el servidor tenía algo más reciente
    }
    // Una vez por versión de datos se trae todo (por si una versión vieja ignoró filas nuevas, como steps:).
    const FULL_V = 1;
    const since = cfg.fullV === FULL_V ? Math.max(0, (cfg.lastPull || 0) - 10 * 60 * 1000) : 0; // margen por relojes distintos
    const p = await call('pull', { since });
    store.applyRows(p.rows || []);
    cfg.lastPull = Number(p.serverTime) || Date.now(); cfg.fullV = FULL_V;
    cfg.lastOk = Date.now(); cfg.lastError = ''; status = 'ok'; saveSync();
    return { ok: true };
  } catch (e) {
    cfg.lastError = e.message; status = 'err'; saveSync();
    return { ok: false, error: e.message };
  } finally { running = false; notify(); }
}

// Sincroniza 3 s después del último cambio.
export function schedule() {
  if (!isConfigured()) return;
  clearTimeout(timer);
  timer = setTimeout(() => { syncNow(); }, 3000);
}
