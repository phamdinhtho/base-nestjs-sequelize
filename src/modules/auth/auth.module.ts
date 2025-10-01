import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtConfigService } from '../../configs/jwt.config';
import { JwtStrategy } from './guards/jwt.strategy';
import { UsersModule } from '../users/user.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthenticationMethod } from './authentication-method.entity';
import { Session } from '../sessions/session.entity';

@Module({
  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useClass: JwtConfigService,
      inject: [ConfigService],
    }),
    UsersModule,
    SequelizeModule.forFeature([AuthenticationMethod, Session]),
  ],
  providers: [AuthService, JwtStrategy],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
