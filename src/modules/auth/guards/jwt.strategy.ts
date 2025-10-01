import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from '../auth.service';
import { ConfigService } from '@nestjs/config';
import { LoginPayload } from '../payload/login.payload';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly authService: AuthService,
    private readonly configService: ConfigService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  // async validate(payload: LoginPayload) {
  //   // ở đây payload chính là decoded JWT
  //   const user = await this.authService.validateUser(payload);

  //   if (!user) {
  //     throw new UnauthorizedException('Invalid token or user not found');
  //   }

  //   // giá trị trả về ở đây sẽ gắn vào request.user
  //   return user;
  // }
}
