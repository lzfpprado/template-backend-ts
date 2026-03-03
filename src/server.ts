import { loadEnv } from './config/env.js';
import { buildApp } from './app.js';

async function start() {
  const env = loadEnv();
  const app = await buildApp(env);

  try {
    await app.listen({ host: env.HOST, port: env.PORT });
    app.log.info(`🚀 Server rodando em http://${env.HOST}:${env.PORT}`);

    if (env.NODE_ENV === 'development') {
      app.log.info(`📚 Swagger disponível em http://${env.HOST}:${env.PORT}/docs`);
    }
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }

  // Graceful shutdown
  const signals: NodeJS.Signals[] = ['SIGINT', 'SIGTERM'];
  for (const signal of signals) {
    process.on(signal, async () => {
      app.log.info(`${signal} recebido. Encerrando servidor...`);
      await app.close();
      process.exit(0);
    });
  }
}

start();
