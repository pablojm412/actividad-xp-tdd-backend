import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { Server } from 'node:http';
import { crearServidor } from './servidor';

let servidor: Server;
let baseUrl: string;

beforeAll(() => {
  return new Promise<void>((resolve) => {
    servidor = crearServidor().listen(0, () => {
      const direccion = servidor.address();
      const puerto = typeof direccion === 'object' && direccion ? direccion.port : 0;
      baseUrl = `http://localhost:${puerto}`;
      resolve();
    });
  });
});

afterAll(() => {
  return new Promise<void>((resolve) => {
    servidor.close(() => resolve());
  });
});

describe('GET /salud', () => {
  it('responde 200 con estado ok', async () => {
    const respuesta = await fetch(`${baseUrl}/salud`);
    const cuerpo = await respuesta.json();

    expect(respuesta.status).toBe(200);
    expect(cuerpo.estado).toBe('ok');
  });
});

describe('GET /saludo', () => {
  it('responde 200 y devuelve un mensaje de saludo con el nombre recibido', async () => {
    const respuesta = await fetch(`${baseUrl}/saludo?nombre=Saint`);
    const cuerpo = await respuesta.json();

    expect(respuesta.status).toBe(200);
    expect(cuerpo.mensaje).toBe('Hola, Saint!');
  });

  it('responde 400 si no se envia el parametro nombre', async () => {
    const respuesta = await fetch(`${baseUrl}/saludo`);
    const cuerpo = await respuesta.json();

    expect(respuesta.status).toBe(400);
    expect(cuerpo.error).toBeDefined();
  });
});

describe('Rutas inexistentes', () => {
  it('responde 404 con un mensaje JSON', async () => {
    const respuesta = await fetch(`${baseUrl}/no-existe`);
    const cuerpo = await respuesta.json();

    expect(respuesta.status).toBe(404);
    expect(cuerpo.error).toBeDefined();
  });
});
