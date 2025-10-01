import { ApiProperty } from '@nestjs/swagger';

export interface ISysError {
  errorParams?: {
    field?: string | object | [string, string];
  };
  code?: string;
  path?: string;
}

export class ErrorResponseDto {
  @ApiProperty({ example: 'Message error detail' })
  message: string;

  @ApiProperty({ example: 400 })
  statusCode: number;

  @ApiProperty({ description: 'System error detail', required: false })
  sysError?: ISysError;

  constructor(message: string, statusCode = 400, sysError?: ISysError) {
    this.message = message;
    this.statusCode = statusCode;
    this.sysError = sysError;
  }
}
