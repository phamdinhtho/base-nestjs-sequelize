import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { AuthenticationMethod } from './authentication-method.entity';
import { JwtService } from '@nestjs/jwt';
import { Session } from '../sessions/session.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(AuthenticationMethod) private readonly authModel: typeof AuthenticationMethod,
    @InjectModel(Session) private readonly sessionModel: typeof Session,
    private readonly jwtService: JwtService,
  ) {}

  async validateLocal(identifier: string, password: string) {
    const am = await this.authModel.findOne({ where: { identifier, strategy: 'local' }, include: ['user'] });
    if (!am) throw new UnauthorizedException('Invalid credentials');

    const match = await bcrypt.compare(password, am.passwordHash);
    if (!match) throw new UnauthorizedException('Invalid credentials');

    return am.user;
  }

  async login(user) {
    const payload = { sub: user.id, identifier: user.identifier };
    const token = this.jwtService.sign(payload);
    // create session
    const expires = new Date();
    expires.setDate(expires.getDate() + 7); // example 7 days
    await this.sessionModel.create({
      userId: user.id,
      token,
      expires,
      authenticationStrategy: 'local',
    });
    return { access_token: token, expiresIn: expires };
  }
}
