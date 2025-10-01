import { Controller, Get, Post, Put, Delete, Param, Body, UsePipes } from '@nestjs/common';
import { RolesService } from './role.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { CreateRoleSchema, UpdateRoleSchema } from './role.validator';
import { ApiTags, ApiOkResponse } from '@nestjs/swagger';
import { SuccessResponseDto } from '../../shared/payloads/success-response.dto';
import { JoiValidationPipe } from '../../shared/pipes/joi-validation.pipe';
import { Role } from './entities/role.entity';

@ApiTags('roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  @ApiOkResponse({ type: SuccessResponseDto })
  async getAllRoles(): Promise<SuccessResponseDto<Role[]>> {
    try {
      const data = await this.rolesService.getAllRoles();
      return new SuccessResponseDto(data);
    } catch (error) {
      throw new Error('Error while fetching roles');
    }
  }

  @Get(':id')
  @ApiOkResponse({ type: SuccessResponseDto })
  async getRoleById(@Param('id') id: string): Promise<SuccessResponseDto<Role>> {
    try {
      const data = await this.rolesService.getRoleById(id);
      return new SuccessResponseDto(data);
    } catch (error) {
      throw new Error('Error while fetching role by ID');
    }
  }

  @Post()
  @ApiOkResponse({ type: SuccessResponseDto })
  @UsePipes(new JoiValidationPipe(CreateRoleSchema))
  async createRole(@Body() createRoleDto: CreateRoleDto): Promise<SuccessResponseDto<Role>> {
    try {
      const data = await this.rolesService.createRole(createRoleDto);
      return new SuccessResponseDto(data);
    } catch (error) {
      throw new Error('Error while creating role');
    }
  }

  @Put(':id')
  @ApiOkResponse({ type: SuccessResponseDto })
  @UsePipes(new JoiValidationPipe(UpdateRoleSchema))
  async updateRole(@Param('id') id: string, @Body() updateRoleDto: CreateRoleDto): Promise<SuccessResponseDto<Role>> {
    try {
      const data = await this.rolesService.updateRole(id, updateRoleDto);
      return new SuccessResponseDto(data);
    } catch (error) {
      throw new Error('Error while updating role');
    }
  }

  @Delete(':id')
  async deleteRole(@Param('id') id: string): Promise<SuccessResponseDto<string>> {
    try {
      await this.rolesService.deleteRole(id);
      return new SuccessResponseDto('Role deleted successfully');
    } catch (error) {
      throw new Error('Error while deleting role');
    }
  }
}
