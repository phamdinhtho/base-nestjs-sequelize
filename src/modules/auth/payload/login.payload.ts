import { ApiProperty } from '@nestjs/swagger';

export class LoginPayload {
  @ApiProperty({ example: 'user' })
  userName: string;

  @ApiProperty({ example: 'admin' })
  password: string;
}
