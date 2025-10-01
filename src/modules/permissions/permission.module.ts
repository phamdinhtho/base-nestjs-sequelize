import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Permission } from './permission.entity';

@Module({
  imports: [SequelizeModule.forFeature([Permission])],
  providers: [],
  exports: [],
  controllers: [],
})
export class PermissionsModule {}
