import { Module } from '@nestjs/common';
import { RolesService } from './role.service';
import { RolesController } from './role.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { RolePermission } from './entities/role-permission.entity';
import { UserRole } from './entities/user-role.entity';
import { Role } from './entities/role.entity';

@Module({
  imports: [SequelizeModule.forFeature([Role, RolePermission, UserRole])],
  providers: [RolesService],
  exports: [RolesService],
  controllers: [RolesController],
})
export class RolesModule {}
