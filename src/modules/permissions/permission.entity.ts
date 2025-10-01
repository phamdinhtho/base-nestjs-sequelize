import { Table, Column, DataType, BelongsToMany } from 'sequelize-typescript';
import { BaseEntity } from '../../shared/base/base.entity';
import { RolePermission } from '../roles/entities/role-permission.entity';
import { Role } from '../roles/entities/role.entity';

@Table({ tableName: 'permissions', timestamps: true })
export class Permission extends BaseEntity<Permission> {
  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  name: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  description: string;

  @BelongsToMany(() => Role, () => RolePermission)
  roles: Role[];
}
