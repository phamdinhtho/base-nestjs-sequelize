import { Catch, ExceptionFilter, ArgumentsHost, HttpStatus, HttpException } from '@nestjs/common';
import { Response } from 'express';
import { ErrorResponseDto, ISysError } from '../shared/payloads/error-response.dto';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();
    let status = exception.getStatus() || HttpStatus.INTERNAL_SERVER_ERROR;
    let errorMessage = exception?.message || 'Internal server error';

    const sysError: ISysError = {
      errorParams: {
        field: exception.response?.error || null,
      },
      code: `${status}`,
      path: request.url,
    };

    const errorResponse = new ErrorResponseDto(errorMessage, sysError);

    response.status(status).json(errorResponse);
  }
}
