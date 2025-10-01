import { ApiProperty } from '@nestjs/swagger';
import { SuccessResponseDto } from '../../../shared/payloads/success-response.dto';

export class LoginResponsePayload {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'user' })
  userName: string;

  @ApiProperty({ example: ['admin', 'user'] })
  roles: any;

  @ApiProperty({ example: 'some-access-token' })
  access_token: string;

  @ApiProperty({ example: 'Bearer' })
  token_type: string;
}

export class LoginSuccessResponseDto extends SuccessResponseDto<LoginResponsePayload> {
  @ApiProperty({ type: LoginResponsePayload })
  data: LoginResponsePayload;
}
