const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = process.env.PORT || 3000;
const DATA = path.join(__dirname, 'registrations.json');

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type + '; charset=utf-8' });
  res.end(body);
}
const reply = (res, status, message) => send(res, status, 'application/json', JSON.stringify({ message }));

http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/') {
    return send(res, 200, 'text/html', fs.readFileSync(path.join(__dirname, 'index.html')));
  }
  if (req.method !== 'POST' || req.url !== '/register') return reply(res, 404, 'Not found');

  let body = '';
  req.on('data', chunk => {
    body += chunk;
    if (body.length > 10000) req.destroy();
  });
  req.on('end', () => {
    try {
      const d = JSON.parse(body);
      const entry = {};
      for (const key of ['name', 'email', 'phone', 'college', 'event']) {
        entry[key] = String(d[key] || '').trim();
        if (!entry[key]) return reply(res, 400, 'Please fill in all fields.');
      }
      const list = fs.existsSync(DATA) ? JSON.parse(fs.readFileSync(DATA, 'utf8')) : [];
      if (list.some(r => r.email === entry.email && r.event === entry.event)) {
        return reply(res, 409, 'You are already registered for this event.');
      }
      list.push({ ...entry, time: new Date().toISOString() });
      fs.writeFileSync(DATA, JSON.stringify(list, null, 2));
      reply(res, 201, `Registration successful for ${entry.event}.`);
    } catch {
      reply(res, 400, 'Invalid registration.');
    }
  });
}).listen(PORT, () => console.log(`Open http://localhost:${PORT}`));
