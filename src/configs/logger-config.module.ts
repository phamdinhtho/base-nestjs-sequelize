import { Module } from '@nestjs/common';
import { WinstonModule } from 'nest-winston';
import * as winston from 'winston';
import * as path from 'path';
import * as fs from 'fs';

const log = path.join(__dirname, '..', '..', 'logs');
if (!fs.existsSync(log)) {
  fs.mkdirSync(log);
}

const loggerConfig = {
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.ms(),
        winston.format.colorize(),
        winston.format.simple(),
      ),
      level: 'debug',
    }),
    new winston.transports.File({
      filename: path.join(__dirname, '..', '..', 'logs', 'error.log'),
      level: 'error',
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
    }),
    new winston.transports.File({
      filename: path.join(__dirname, '..', '..', 'logs', 'access.log'),
      format: winston.format.combine(winston.format.timestamp(), winston.format.json()),
    }),
  ],
};

@Module({
  imports: [WinstonModule.forRoot(loggerConfig)],
  exports: [WinstonModule],
})
export class CustomWinstonModule {}
