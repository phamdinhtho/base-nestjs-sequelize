import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { AuthenticationMethod } from '../auth/authentication-method.entity';
import { Sequelize } from 'sequelize-typescript';
import { CreateUserDto } from './dto/create-user.dto';
import { Session } from '../sessions/session.entity';
import { Role } from '../roles/entities/role.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(Role) private readonly roleModel: typeof Role,
    @InjectModel(AuthenticationMethod) private readonly authModel: typeof AuthenticationMethod,
    private sequelize: Sequelize,
  ) {}

  async createUser(dto: CreateUserDto): Promise<User> {
    const t = await this.sequelize.transaction();
    try {
      const { roleIds = [], password, identifier, userType } = dto;

      // kiểm tra role tồn tại (nếu có)
      let roles = [];
      if (roleIds?.length) {
        roles = await this.roleModel.findAll({ where: { id: roleIds }, transaction: t });
        if (roles.length !== roleIds.length) {
          throw new BadRequestException('Some roles not found');
        }
      }

      // tạo user
      const user = await this.userModel.create(
        {
          identifier,
          userType: userType ?? 'customer',
        },
        { transaction: t },
      );

      // nếu password được cung cấp -> tạo authentication method local
      if (password) {
        const hashed = await bcrypt.hash(password, 12);
        await this.authModel.create(
          {
            userId: user.id,
            identifier,
            passwordHash: hashed,
            strategy: 'local',
            isPrimary: true,
          },
          { transaction: t },
        );
      }

      // gán role (nếu có)
      if (roles.length) {
        await (user as any).$set(
          'roles',
          roles.map((r) => r.id),
          { transaction: t },
        );
      }

      await t.commit();

      // trả về user với associations
      return this.findOneById(user.id);
    } catch (err) {
      await t.rollback();
      throw err;
    }
  }

  async findAll(): Promise<User[]> {
    return this.userModel.findAll({
      include: [{ model: Role }, { model: AuthenticationMethod }],
    });
  }

  async findOneById(id: string): Promise<User> {
    const user = await this.userModel.findByPk(id, {
      include: [{ model: Role }, { model: AuthenticationMethod }, { model: Session }],
    });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async update(id: string, payload: Partial<CreateUserDto>) {
    const user = await this.userModel.findByPk(id);
    if (!user) throw new NotFoundException('User not found');
    await user.update(payload);
    return this.findOneById(id);
  }

  async remove(id: string) {
    const user = await this.userModel.findByPk(id);
    if (!user) throw new NotFoundException('User not found');
    await user.destroy(); // with paranoid: true -> soft delete
    return;
  }

  async assignRoles(id: string, roleIds: string[]) {
    const user = await this.userModel.findByPk(id);
    if (!user) throw new NotFoundException('User not found');
    const roles = await this.roleModel.findAll({ where: { id: roleIds } });
    if (roles.length !== roleIds.length) throw new BadRequestException('Some roles not found');
    await (user as any).$set('roles', roleIds);
    return this.findOneById(id);
  }
}
