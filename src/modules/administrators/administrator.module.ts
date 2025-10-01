import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Administrator } from './administrator.entity';

@Module({
  imports: [SequelizeModule.forFeature([Administrator])],
  providers: [],
  exports: [],
  controllers: [],
})
export class AdministratorsModule {}
