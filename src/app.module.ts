import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseConfigModule } from './configs/database-config.module';
import { SharedModule } from './shared/shared.module';
import { CustomWinstonModule } from './configs/logger-config.module';
import { LoggerMiddleware } from './shared/middlewares/logger.middleware';
import { JwtStrategy } from './modules/auth/guards/jwt.strategy';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from './modules/auth/guards/roles.guard';
import { AuthModule } from './modules/auth/auth.module';
import { RolesModule } from './modules/roles/role.module';
import { UsersModule } from './modules/users/user.module';
import { PermissionsModule } from './modules/permissions/permission.module';
import { SessionsModule } from './modules/sessions/session.module';
import { CustomersModule } from './modules/customers/customer.module';
import { AdministratorsModule } from './modules/administrators/administrator.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    SharedModule,
    CustomWinstonModule,
    DatabaseConfigModule,
    AuthModule,
    PermissionsModule,
    RolesModule,
    SessionsModule,
    CustomersModule,
    AdministratorsModule,
    UsersModule,
  ],
  controllers: [],
  providers: [
    JwtStrategy,
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
  }
}
