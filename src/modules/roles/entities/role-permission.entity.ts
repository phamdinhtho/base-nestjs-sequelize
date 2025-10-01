import { Table, Column, ForeignKey, DataType, Model } from 'sequelize-typescript';
import { Permission } from '../../permissions/permission.entity';
import { Role } from './role.entity';

@Table({ tableName: 'role_permissions', timestamps: false })
export class RolePermission extends Model<RolePermission> {
  @ForeignKey(() => Role)
  @Column({ type: DataType.UUID })
  roleId: string;

  @ForeignKey(() => Permission)
  @Column({ type: DataType.UUID })
  permissionId: string;
}
