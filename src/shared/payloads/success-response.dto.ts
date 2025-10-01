import { ApiProperty } from '@nestjs/swagger';

export class SuccessResponseDto<T> {
  @ApiProperty({ example: 'Success' })
  message: string;

  @ApiProperty({ description: 'Data payload' })
  data: T;

  @ApiProperty({ description: 'HTTP status code', example: 200 })
  status: number;

  constructor(data: T, status = 200) {
    this.message = 'Success';
    this.data = data;
    this.status = status;
  }
}
