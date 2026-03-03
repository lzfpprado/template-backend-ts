# Backend Template — Fastify + TypeScript

Template padrão para novos projetos backend da empresa.

## Stack

- **Runtime:** Node.js 20+
- **Framework:** Fastify 5
- **Linguagem:** TypeScript 5
- **Validação:** Zod
- **Testes:** Vitest
- **Linting:** ESLint + Prettier
- **Docs:** Swagger (auto-gerado em dev)
- **Container:** Docker + docker-compose

## Quick Start

```bash
# 1. Clone e instale
cp .env.example .env
npm install

# 2. Rode em dev
npm run dev

# 3. Acesse
# API:     http://localhost:3000
# Swagger: http://localhost:3000/docs
```

## Scripts

| Comando              | Descrição                        |
| -------------------- | -------------------------------- |
| `npm run dev`        | Dev server com hot-reload        |
| `npm run build`      | Build para produção              |
| `npm start`          | Roda o build de produção         |
| `npm test`           | Roda os testes                   |
| `npm run test:watch` | Testes em modo watch             |
| `npm run lint`       | Verifica lint                    |
| `npm run lint:fix`   | Corrige lint automaticamente     |
| `npm run format`     | Formata código com Prettier      |
| `npm run docker:up`  | Sobe containers                  |

## Estrutura

```
src/
├── config/          # Configurações e env vars
├── common/          # Código compartilhado
│   ├── middlewares/  # Middlewares globais
│   ├── plugins/     # Plugins Fastify
│   ├── schemas/     # Schemas Zod reutilizáveis
│   └── utils/       # Funções utilitárias
├── modules/         # Módulos de domínio (feature-based)
│   └── health/      # Exemplo: módulo de health check
├── app.ts           # Configuração do Fastify
└── server.ts        # Entry point
```

## Criando um novo módulo

Cada módulo (feature) fica em `src/modules/<nome>/` com:
- `<nome>.route.ts` — Rotas
- `<nome>.service.ts` — Lógica de negócio
- `<nome>.schema.ts` — Schemas de validação (Zod)
- `<nome>.repository.ts` — Acesso a dados (se necessário)
