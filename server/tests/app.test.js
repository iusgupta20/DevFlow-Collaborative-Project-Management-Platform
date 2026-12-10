
import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import app from '../src/app.js';

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await once(server, 'listening');

  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) reject(error);
        else resolve();
      });
    });
  }
});

describe('DevFlow API', () => {
  it('should return healthy status from the health endpoint', async () => {
    const response = await fetch(`${baseUrl}/api/health`);

    assert.equal(response.status, 200);

    const body = await response.json();

    assert.equal(body.success, true);
    assert.equal(body.data.status, 'healthy');
  });

  it('should return a valid timestamp and uptime', async () => {
    const response = await fetch(`${baseUrl}/api/health`);
    const body = await response.json();

    assert.ok(!Number.isNaN(Date.parse(body.data.timestamp)));
    assert.equal(typeof body.data.uptime, 'number');
    assert.ok(body.data.uptime >= 0);
  });

  it('should return the API welcome message', async () => {
    const response = await fetch(`${baseUrl}/`);

    assert.equal(response.status, 200);

    const body = await response.json();

    assert.equal(body.success, true);
    assert.equal(body.message, 'Welcome to DevFlow API');
  });

  it('should return 404 for an unknown route', async () => {
    const response = await fetch(`${baseUrl}/api/unknown-route`);

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.success, false);
    assert.match(body.message, /Route not found/);
  });
});
