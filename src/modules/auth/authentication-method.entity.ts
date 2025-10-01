import { Table, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { BaseEntity } from '../../shared/base/base.entity';
import { User } from '../users/user.entity';

@Table({ tableName: 'authentication_methods', timestamps: true })
export class AuthenticationMethod extends BaseEntity<AuthenticationMethod> {
  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  userId: string;

  @Column({ type: DataType.STRING, allowNull: false })
  identifier: string; // email or username for this method

  @Column({ type: DataType.STRING, allowNull: true })
  passwordHash: string;

  @Column({ type: DataType.STRING })
  strategy: string; // 'local', 'google', 'facebook', ...

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  isPrimary: boolean;

  @Column({ type: DataType.JSON, allowNull: true })
  metadata: any;

  @BelongsTo(() => User)
  user: User;
}
