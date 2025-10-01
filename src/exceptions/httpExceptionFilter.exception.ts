import { Catch, ExceptionFilter, ArgumentsHost, HttpStatus, HttpException } from '@nestjs/common';
import { Request, Response } from 'express';
import { ErrorResponseDto, ISysError } from '../shared/payloads/error-response.dto';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string = 'Internal server error';
    let sysError: ISysError | undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object' && res !== null) {
        const errObj = res as any;
        message = errObj.message || exception.message || message;

        sysError = {
          errorParams: {
            field: errObj.error || null,
          },
          code: `${status}`,
          path: request.url,
        };
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    }

    const errorResponse = new ErrorResponseDto(message, status, sysError);

    response.status(status).json(errorResponse);
  }
}
