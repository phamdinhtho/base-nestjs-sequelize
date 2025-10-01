import { IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export class AssignRolesDto {
  @IsArray()
  @Type(() => String)
  roleIds: string[];
}
