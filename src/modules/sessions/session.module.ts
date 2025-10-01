import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Session } from './session.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [SequelizeModule.forFeature([Session, User])],
  providers: [],
  exports: [],
  controllers: [],
})
export class SessionsModule {}
