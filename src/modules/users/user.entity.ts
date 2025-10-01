import { Table, Column, DataType, HasOne, HasMany, BelongsToMany } from 'sequelize-typescript';
import { BaseEntity } from '../../shared/base/base.entity';
import { Customer } from '../customers/customer.entity';
import { Administrator } from '../administrators/administrator.entity';
import { UserRole } from '../roles/entities/user-role.entity';
import { AuthenticationMethod } from '../auth/authentication-method.entity';
import { Session } from '../sessions/session.entity';
import { Role } from '../roles/entities/role.entity';

@Table({ tableName: 'users', timestamps: true, paranoid: true })
export class User extends BaseEntity<User> {
  @Column({ type: DataType.STRING, allowNull: false, unique: true })
  identifier: string; // email or username as main identifier

  @Column({ type: DataType.BOOLEAN, defaultValue: false })
  verified: boolean;

  @Column({ type: DataType.DATE, allowNull: true })
  lastLogin: Date;

  @Column({ type: DataType.ENUM('customer', 'admin'), defaultValue: 'customer' })
  userType: 'customer' | 'admin';

  @HasOne(() => Customer)
  customer: Customer;

  @HasOne(() => Administrator)
  administrator: Administrator;

  @HasMany(() => AuthenticationMethod)
  authenticationMethods: AuthenticationMethod[];

  @HasMany(() => Session)
  sessions: Session[];

  @BelongsToMany(() => Role, () => UserRole)
  roles: Role[];
}
