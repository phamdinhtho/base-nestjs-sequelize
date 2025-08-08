import { ApiProperty } from '@nestjs/swagger';

export class SuccessResponseDto<T> {
  @ApiProperty({ default: 'Success' })
  message: string;

  @ApiProperty({ description: 'Data payload' })
  data: T;

  @ApiProperty({ description: 'HTTP status code', default: '200' })
  status: string;

  constructor(data: T, status?: string) {
    this.message = 'Success';
    this.data = data;
    this.status = status || '200';
  }
}
