import http, { IncomingMessage, ServerResponse } from 'node:http';
import { URL } from 'node:url';

export function crearServidor() {
  return http.createServer((req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? '/', `http://${req.headers.host}`);

    if (req.method === 'GET' && url.pathname === '/salud') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ estado: 'ok', fecha: new Date().toISOString() }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/saludo') {
      const nombre = url.searchParams.get('nombre');

      if (!nombre || nombre.trim() === '') {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: 'Falta el parametro "nombre"' }));
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ mensaje: `Hola, ${nombre}!` }));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: 'Recurso no encontrado' }));
  });
}

if (require.main === module) {
  const PUERTO = 3000;
  crearServidor().listen(PUERTO, () => {
    console.log(`Servidor escuchando en http://localhost:${PUERTO}`);
  });
}
