import { Table, Column, ForeignKey, DataType, Model } from 'sequelize-typescript';
import { User } from '../../users/user.entity';
import { Role } from './role.entity';

@Table({ tableName: 'user_roles', timestamps: false })
export class UserRole extends Model<UserRole> {
  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  userId: string;

  @ForeignKey(() => Role)
  @Column({ type: DataType.UUID })
  roleId: string;
}
