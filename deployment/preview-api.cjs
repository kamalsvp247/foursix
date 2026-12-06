// Public preview only. Deliberately never loads the application routes or DB.
const http = require('node:http');
const port = Number(process.env.PORT || 5300);
const origins = new Set((process.env.PREVIEW_ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean));
http.createServer((req, res) => {
  const origin = req.headers.origin;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'Origin');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (origins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  const path = new URL(req.url, 'http://localhost').pathname;
  if (req.method === 'OPTIONS' && origins.has(origin)) { res.writeHead(204); return res.end(); }
  if ((req.method === 'GET' || req.method === 'HEAD') && (path === '/' || path === '/healthz')) {
    res.writeHead(200); return res.end(JSON.stringify({status:'ok', mode:'preview', database:'disabled', applicationRoutes:'disabled'}));
  }
  res.writeHead(503); res.end(JSON.stringify({error:'Preview only. Application API is disabled.'}));
}).listen(port, '0.0.0.0', () => console.log('Preview API listening on port ' + port));
