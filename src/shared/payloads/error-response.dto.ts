import { ApiProperty } from '@nestjs/swagger';

export interface ISysError {
  errorParams?: {
    field?: string | object | [string, string];
  };
  code?: string;
  path?: string;
}

export class ErrorResponseDto {
  @ApiProperty({ default: 'Message error detail' })
  message: string;

  @ApiProperty()
  sysError?: ISysError;

  constructor(message: string, sysError?: ISysError) {
    this.message = message;
    this.sysError = sysError;
  }
}
