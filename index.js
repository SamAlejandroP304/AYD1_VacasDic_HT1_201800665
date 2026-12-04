const http = require('http');

const PORT = 3000;

const data = {
  nombre: 'Samuel Alejandro Pajoc Raymundo',
  cancion_favorita: 'Television Rules the Nation - Daft Punk'
};

const server = http.createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/api/info') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});