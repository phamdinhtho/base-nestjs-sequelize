import { Inject, Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Stream } from 'stream';
import * as winston from 'winston';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(@Inject(WINSTON_MODULE_PROVIDER) private readonly logger: winston.Logger) {}
  use(req: Request, res: Response, next: NextFunction) {
    const startTime = Date.now();
    const { method, originalUrl, ip } = req;
    const userAgent = req.get('user-agent') || '';

    this.logRequest(method, originalUrl, ip, userAgent);

    const chunks: any[] = [];
    const oldWrite = res.write;
    const oldEnd = res.end;
    const stream = new Stream.PassThrough();

    res.write = function (chunk: any) {
      chunks.push(chunk);
      stream.emit('data', chunk);
      return oldWrite.apply(res, arguments);
    };

    res.end = function (chunk: any) {
      if (chunk) {
        chunks.push(chunk);
        stream.emit('data', chunk);
      }
      stream.emit('end');
      return oldEnd.apply(res, arguments);
    };

    res.on('finish', () => {
      const { statusCode } = res;
      const responseTime = Date.now() - startTime;
      const logData: any = {
        level: 'info',
        message: `Response - Method: ${method}, URL: ${originalUrl}, Status: ${statusCode}, IP: ${ip}, User-Agent: ${userAgent}, Response Time: ${responseTime}ms`,
      };
      if (statusCode !== 200) {
        const responseData = Buffer.concat(chunks).toString('utf8');
        logData.message += `, Response Data: ${responseData}`;
      }

      this.logger.log(logData);
    });

    res.on('error', (err) => {
      const { statusCode } = res;
      this.logger.log({
        level: 'error',
        message: `Error - Method: ${method}, URL: ${originalUrl}, IP: ${ip}, User-Agent: ${userAgent}, Status: ${statusCode}, Error: ${err.message}`,
      });
    });
    next();
  }

  private logRequest(method: string, originalUrl: string, ip: string, userAgent: string) {
    this.logger.log({
      level: 'info',
      message: `Request - Method: ${method}, URL: ${originalUrl}, IP: ${ip}, User-Agent: ${userAgent}`,
    });
  }
}
