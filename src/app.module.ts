import { Module } from '@nestjs/common';

import { DatabaseConfigModule } from './configs/database-config.module';
import { SharedModule } from './shared/shared.module';

@Module({
  imports: [SharedModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
