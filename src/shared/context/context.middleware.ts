import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as cls from 'cls-hooked';

@Injectable()
export class ContextMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const namespace = cls.getNamespace('my-nestjs-namespace') || cls.createNamespace('my-nestjs-namespace');
    namespace.run(() => {
      next();
    });
  }
}
