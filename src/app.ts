import Fastify, { FastifyInstance } from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import sensible from '@fastify/sensible';
import swagger from '@fastify/swagger';
import swaggerUi from '@fastify/swagger-ui';
import { type Env } from './config/env.js';
import { healthRoutes } from './modules/health/health.route.js';
import { errorHandler } from './common/plugins/error-handler.js';

export async function buildApp(env: Env): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: env.LOG_LEVEL,
      transport:
        env.NODE_ENV === 'development'
          ? { target: 'pino-pretty', options: { colorize: true } }
          : undefined,
    },
  });

  // Plugins de segurança e utilidades
  await app.register(cors, { origin: env.CORS_ORIGIN });
  await app.register(helmet);
  await app.register(sensible);

  // Swagger (apenas em dev)
  if (env.NODE_ENV === 'development') {
    await app.register(swagger, {
      openapi: {
        info: {
          title: 'API Documentation',
          description: 'Documentação automática da API',
          version: '1.0.0',
        },
      },
    });
    await app.register(swaggerUi, { routePrefix: '/docs' });
  }

  // Error handler global
  app.setErrorHandler(errorHandler);

  // Rotas
  await app.register(healthRoutes, { prefix: '/api/health' });

  return app;
}
