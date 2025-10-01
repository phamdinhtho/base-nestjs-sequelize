import { Table, Column, DataType, BelongsToMany } from 'sequelize-typescript';
import { BaseEntity } from '../../../shared/base/base.entity';
import { User } from '../../users/user.entity';
import { Permission } from '../../permissions/permission.entity';
import { UserRole } from './user-role.entity';

@Table({ tableName: 'roles', timestamps: true })
export class Role extends BaseEntity<Role> {
  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  name: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  description: string;

  @BelongsToMany(() => User, () => UserRole)
  users: User[];

  @BelongsToMany(() => Permission, 'role_permissions', 'roleId', 'permissionId')
  permissions: Permission[];
}
