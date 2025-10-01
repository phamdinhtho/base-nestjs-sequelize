import { IsString, IsOptional, IsArray, IsEmail } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'john.doe', description: 'identifier (username or email)' })
  @IsString()
  identifier: string;

  @ApiProperty({ example: 'password123', required: false })
  @IsOptional()
  @IsString()
  password?: string; // nếu có -> tạo authentication_method strategy local

  @ApiProperty({ example: 'customer', enum: ['customer', 'admin'], required: false })
  @IsOptional()
  @IsString()
  userType?: 'customer' | 'admin';

  @ApiProperty({ type: [String], required: false })
  @IsOptional()
  @IsArray()
  @Type(() => String)
  roleIds?: string[]; // UUID array
}
