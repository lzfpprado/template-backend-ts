import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { type FastifyInstance } from 'fastify';
import { buildApp } from '../src/app.js';
import { type Env } from '../src/config/env.js';

const testEnv: Env = {
  NODE_ENV: 'test',
  HOST: '0.0.0.0',
  PORT: 0,
  LOG_LEVEL: 'fatal',
  CORS_ORIGIN: '*',
};

describe('Health Route', () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    app = await buildApp(testEnv);
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/health deve retornar status ok', async () => {
    const response = await app.inject({
      method: 'GET',
      url: '/api/health',
    });

    expect(response.statusCode).toBe(200);

    const body = response.json();
    expect(body.status).toBe('ok');
    expect(body.timestamp).toBeDefined();
    expect(body.uptime).toBeGreaterThan(0);
  });
});
