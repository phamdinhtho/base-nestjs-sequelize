import { Table, Column, PrimaryKey, Default, CreatedAt, UpdatedAt, Model, DataType } from 'sequelize-typescript';

@Table({
  timestamps: true,
})
export abstract class BaseEntity<T> extends Model<T> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({ type: DataType.UUID })
  id: string;

  @Column({ field: 'createdBy', allowNull: true, type: DataType.STRING })
  createdBy: string;

  @Column({ field: 'updatedBy', allowNull: true, type: DataType.STRING })
  updatedBy: string;

  @CreatedAt
  @Column({ field: 'createdAt', type: DataType.DATE })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updatedAt', type: DataType.DATE })
  updatedAt: Date;
}
