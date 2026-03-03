import { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { ZodError } from 'zod';

export function errorHandler(
  error: FastifyError,
  request: FastifyRequest,
  reply: FastifyReply,
) {
  request.log.error(error);

  // Erros de validação Zod
  if (error instanceof ZodError) {
    return reply.status(400).send({
      statusCode: 400,
      error: 'Validation Error',
      message: 'Dados inválidos na requisição',
      details: error.flatten().fieldErrors,
    });
  }

  // Erros do Fastify (validação de schema, etc)
  if (error.validation) {
    return reply.status(400).send({
      statusCode: 400,
      error: 'Validation Error',
      message: error.message,
    });
  }

  // Erro genérico
  const statusCode = error.statusCode ?? 500;
  return reply.status(statusCode).send({
    statusCode,
    error: statusCode >= 500 ? 'Internal Server Error' : error.name,
    message: statusCode >= 500 ? 'Erro interno do servidor' : error.message,
  });
}
