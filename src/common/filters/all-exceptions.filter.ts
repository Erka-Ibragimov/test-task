import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<FastifyReply>();
    const request = ctx.getRequest<FastifyRequest>();

    const isHttpException = exception instanceof HttpException;
    const status = isHttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    let message: unknown = isHttpException ? exception.getResponse() : null;
    let errors: unknown[] | undefined;

    if (isHttpException) {
      const res = exception.getResponse();

      if (typeof res === 'string') {
        message = res;
      } else if (res && typeof res === 'object') {
        const resAny = res as any;

        if (Array.isArray(resAny.message)) {
          errors = resAny.message;
          message = resAny.message[0] ?? 'Validation failed';
        } else {
          message = resAny.message ?? exception.message;
          errors = resAny.errors;
        }
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    } else {
      message = 'Internal server error';
    }

    const payload: Record<string, unknown> = {
      statusCode: status,
      message,
    };
    if (errors) payload.errors = errors;

    console.error(
      `[HTTP] ${request.method} ${request.url} -> ${status}`,
      exception,
    );

    response.status(status).send(payload);
  }
}
