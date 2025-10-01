import { Table, Column, DataType, ForeignKey, BelongsTo } from 'sequelize-typescript';
import { BaseEntity } from '../../shared/base/base.entity';
import { User } from '../users/user.entity';

@Table({ tableName: 'customers', timestamps: true, paranoid: true })
export class Customer extends BaseEntity<Customer> {
  @ForeignKey(() => User)
  @Column({ type: DataType.UUID })
  userId: string;

  @Column({ type: DataType.STRING, allowNull: true })
  title: string;

  @Column({ type: DataType.STRING, allowNull: true })
  firstName: string;

  @Column({ type: DataType.STRING, allowNull: true })
  lastName: string;

  @Column({ type: DataType.STRING, allowNull: true })
  phoneNumber: string;

  @Column({ type: DataType.STRING, allowNull: true })
  emailAddress: string;

  @BelongsTo(() => User)
  user: User;
}
