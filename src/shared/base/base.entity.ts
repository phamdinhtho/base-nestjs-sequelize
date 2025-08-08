import { Table, Column, PrimaryKey, AutoIncrement, CreatedAt, UpdatedAt, Model } from 'sequelize-typescript';

@Table({
  timestamps: true,
})
export abstract class BaseEntity<T> extends Model<T> {
  @PrimaryKey
  @AutoIncrement
  @Column
  id: number;

  @Column({ field: 'created_by', allowNull: true })
  createdBy: number;

  @Column({ field: 'updated_by', allowNull: true })
  updatedBy: number;

  @CreatedAt
  @Column({ field: 'created_at' })
  createdAt: Date;

  @UpdatedAt
  @Column({ field: 'updated_at' })
  updatedAt: Date;
}
