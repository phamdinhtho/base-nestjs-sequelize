import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';

import { DatabaseConfigModule } from './configs/database-config.module';
import { SharedModule } from './shared/shared.module';
import { CustomWinstonModule } from './configs/logger-config.module';
import { LoggerMiddleware } from './shared/middlewares/logger.middleware';

@Module({
  imports: [SharedModule, CustomWinstonModule],
  controllers: [],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
