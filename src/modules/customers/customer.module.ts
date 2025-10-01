import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Customer } from './customer.entity';

@Module({
  imports: [SequelizeModule.forFeature([Customer])],
  providers: [],
  exports: [],
  controllers: [],
})
export class CustomersModule {}
