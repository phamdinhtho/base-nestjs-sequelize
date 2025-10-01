import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CreateRoleDto } from './dto/create-role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectModel(Role)
    private readonly roleModel: typeof Role,
  ) {}

  async getAllRoles(): Promise<Role[]> {
    return this.roleModel.findAll();
  }

  async getRoleById(id: string): Promise<Role> {
    const role = await this.roleModel.findByPk(id);
    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }
    return role;
  }

  async createRole(createRoleDto: CreateRoleDto): Promise<Role> {
    return this.roleModel.create(createRoleDto as any);
  }

  async updateRole(id: string, updateRoleDto: CreateRoleDto): Promise<Role> {
    const role = await this.getRoleById(id);
    await role.update(updateRoleDto);
    return role;
  }

  async deleteRole(id: string): Promise<void> {
    const role = await this.getRoleById(id);
    await role.destroy();
  }
}
