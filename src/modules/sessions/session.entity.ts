import { Table, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { BaseEntity } from '../../shared/base/base.entity';
import { User } from '../users/user.entity';

@Table({ tableName: 'sessions', timestamps: true })
export class Session extends BaseEntity<Session> {
  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  userId: string;

  @Column({ type: DataType.STRING })
  token: string;

  @Column({ type: DataType.DATE })
  expires: Date;

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  invalidated: boolean;

  @Column({ type: DataType.STRING, allowNull: true })
  authenticationStrategy: string;

  @BelongsTo(() => User)
  user: User;
}
