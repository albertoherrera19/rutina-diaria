/**
 * Backend de Rutina diaria (Google Apps Script).
 * Pega este archivo en el editor de Apps Script de tu Google Sheets.
 *
 * La clave NO va aquí: se guarda en Propiedades del script (Script Properties)
 * con el nombre RUTINA_KEY.
 *
 * Protocolo (POST con Content-Type text/plain, cuerpo JSON):
 *   { key, action: 'ping' }
 *   { key, action: 'pull', since: <ms> }          -> { ok, rows:[{id,json,updatedAt}], serverTime }
 *   { key, action: 'push', rows:[{id,json,updatedAt}] } -> { ok, accepted, newer:[...] }
 *   { key, action: 'steps', steps: <n>, date?: 'YYYY-MM-DD' } -> { ok, steps, date }   (atajo del iPhone; fila "steps:FECHA")
 * Gana la escritura más reciente (updatedAt) por cada id.
 * Ids: "config" y "day:YYYY-MM-DD". Hoja: "Datos" con columnas id | json | updatedAt.
 */

var SHEET_NAME = 'Datos';

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function keyOk_(key) {
  var real = PropertiesService.getScriptProperties().getProperty('RUTINA_KEY');
  return !!real && typeof key === 'string' && key === real;
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, 3).setValues([['id', 'json', 'updatedAt']]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function handle_(req) {
  if (!req || !keyOk_(req.key)) return { ok: false, error: 'unauthorized' };
  var action = req.action;
  if (action === 'ping') return { ok: true, serverTime: Date.now() };

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var sh = sheet_();
    var last = sh.getLastRow();
    var values = last > 1 ? sh.getRange(2, 1, last - 1, 3).getValues() : [];

    if (action === 'pull') {
      var since = Number(req.since) || 0;
      var rows = [];
      for (var i = 0; i < values.length; i++) {
        var ts = Number(values[i][2]) || 0;
        if (ts > since) rows.push({ id: String(values[i][0]), json: String(values[i][1]), updatedAt: ts });
      }
      return { ok: true, rows: rows, serverTime: Date.now() };
    }

    if (action === 'push') {
      var incoming = req.rows || [];
      var index = {};
      for (var j = 0; j < values.length; j++) index[String(values[j][0])] = { row: j + 2, ts: Number(values[j][2]) || 0, json: String(values[j][1]) };
      var accepted = 0, newer = [];
      for (var k = 0; k < incoming.length; k++) {
        var r = incoming[k];
        if (!r || !r.id) continue;
        var its = Number(r.updatedAt) || 0;
        var cur = index[r.id];
        if (cur && cur.ts > its) { newer.push({ id: r.id, json: cur.json, updatedAt: cur.ts }); continue; }
        if (cur) sh.getRange(cur.row, 1, 1, 3).setValues([[r.id, r.json, its]]);
        else { sh.appendRow([r.id, r.json, its]); index[r.id] = { row: sh.getLastRow(), ts: its, json: r.json }; }
        accepted++;
      }
      return { ok: true, accepted: accepted, newer: newer, serverTime: Date.now() };
    }

    if (action === 'steps') {
      var n = Math.round(Number(String(req.steps).replace(/[^0-9.,]/g, '').replace(',', '.')));
      if (!isFinite(n) || n < 0 || n > 300000) return { ok: false, error: 'pasos invalidos' };
      var date = /^\d{4}-\d{2}-\d{2}$/.test(String(req.date || '')) ? String(req.date) : Utilities.formatDate(new Date(), 'America/Lima', 'yyyy-MM-dd');
      var sid = 'steps:' + date, now = Date.now(), json = JSON.stringify({ steps: n }), found = false;
      for (var q = 0; q < values.length; q++) {
        if (String(values[q][0]) === sid) { sh.getRange(q + 2, 1, 1, 3).setValues([[sid, json, now]]); found = true; break; }
      }
      if (!found) sh.appendRow([sid, json, now]);
      return { ok: true, steps: n, date: date };
    }

    return { ok: false, error: 'accion desconocida' };
  } finally {
    lock.releaseLock();
  }
}

function doPost(e) {
  try {
    var req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    return out_(handle_(req));
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}

function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    return out_(handle_({ key: p.key, action: p.action || 'ping', since: p.since }));
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  }
}
