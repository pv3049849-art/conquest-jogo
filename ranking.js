// Ranking simples guardado em arquivo JSON (sem dependências)
const fs = require('fs');
const path = require('path');
const FILE = path.join(process.env.DATA_DIR || __dirname, 'ranking.json');
let DB = {};
try { DB = JSON.parse(fs.readFileSync(FILE, 'utf8')) || {}; } catch (e) { DB = {}; }
let timer = null;
const save = () => { clearTimeout(timer); timer = setTimeout(() => { try { fs.writeFileSync(FILE, JSON.stringify(DB)); } catch (e) {} }, 1500); };
const recent = new Map();

function clean(n) {
  n = String(n || '').replace(/[\u0000-\u001f<>&"'`]/g, '').trim().slice(0, 16);
  return n.length >= 2 ? n : '';
}
const BAD = new Set(['convidado', 'aguardando...', 'jogador', 'general ia', 'ia']);

function addResult(body) {
  const w = clean(body && body.winner), l = clean(body && body.loser);
  if (!w || !l || w.toLowerCase() === l.toLowerCase()) return { ok: false, error: 'nomes invalidos' };
  if (BAD.has(w.toLowerCase()) || BAD.has(l.toLowerCase())) return { ok: false, error: 'nome generico' };
  const key = String(body.room || '') + '|' + w + '|' + l;
  const now = Date.now();
  for (const [k, t] of recent) if (now - t > 120000) recent.delete(k);
  if (recent.has(key)) return { ok: true, dup: true };
  recent.set(key, now);
  const kw = w.toLowerCase(), kl = l.toLowerCase();
  DB[kw] = DB[kw] || { n: w, w: 0, l: 0, last: 0 };
  DB[kl] = DB[kl] || { n: l, w: 0, l: 0, last: 0 };
  DB[kw].n = w; DB[kl].n = l;
  DB[kw].w++; DB[kl].l++; DB[kw].last = DB[kl].last = now;
  save();
  return { ok: true };
}

function top(limit) {
  return Object.values(DB)
    .map(p => ({ n: p.n, w: p.w, l: p.l, pct: p.w + p.l ? Math.round(100 * p.w / (p.w + p.l)) : 0 }))
    .sort((a, b) => b.w - a.w || b.pct - a.pct || a.l - b.l)
    .slice(0, limit || 20);
}

function handle(req, res) {
  const url = (req.url || '').split('?')[0];
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type', 'content-type': 'application/json' };
  if (req.method === 'OPTIONS') { res.writeHead(204, cors); res.end(); return true; }
  if (url === '/api/ranking' && req.method === 'GET') { res.writeHead(200, cors); res.end(JSON.stringify({ top: top(20) })); return true; }
  if (url === '/api/result' && req.method === 'POST') {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 2000) req.destroy(); });
    req.on('end', () => {
      let b = null; try { b = JSON.parse(data); } catch (e) {}
      const r = addResult(b);
      res.writeHead(r.ok ? 200 : 400, cors); res.end(JSON.stringify(r));
    });
    return true;
  }
  return false;
}
module.exports = { handle, addResult, top };
