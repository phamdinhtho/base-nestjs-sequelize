import { Module } from '@nestjs/common';
import { User } from './user.entity';
import { UsersController } from './user.controller';
import { UsersService } from './user.service';
import { RolesModule } from '../roles/role.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { Role } from '../roles/entities/role.entity';
import { UserRole } from '../roles/entities/user-role.entity';
import { Permission } from '../permissions/permission.entity';
import { Customer } from '../customers/customer.entity';
import { Administrator } from '../administrators/administrator.entity';
import { AuthenticationMethod } from '../auth/authentication-method.entity';
import { Session } from '../sessions/session.entity';

@Module({
  imports: [
    RolesModule,
    SequelizeModule.forFeature([
      User,
      Role,
      UserRole,
      Permission,
      Customer,
      Administrator,
      AuthenticationMethod,
      Session,
    ]),
  ],
  providers: [UsersService],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
