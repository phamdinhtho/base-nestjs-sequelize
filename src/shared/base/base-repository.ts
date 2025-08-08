import { Injectable } from '@nestjs/common';
import { Model, ModelCtor } from 'sequelize-typescript';
import { ContextService } from '../context/context.service';
import { BaseEntity } from './base.entity';

@Injectable()
export abstract class BaseRepository<T extends BaseEntity<T>> {
  protected readonly model: ModelCtor<T>;

  constructor(
    model: ModelCtor<T>,
    protected readonly contextService: ContextService,
  ) {
    this.model = model;
  }

  async create(data: Partial<T>): Promise<T> {
    const userId = this.contextService.getCurrentUser()?.id ?? null;

    return this.model.create(
      {
        ...data,
        createdBy: userId,
        updatedBy: userId,
      } as any,
      { transaction: this.contextService.getCurrentTransaction() },
    );
  }

  async findById(id: number): Promise<T | null> {
    return this.model.findByPk(id, {
      transaction: this.contextService.getCurrentTransaction(),
    });
  }

  async findAll(): Promise<T[]> {
    return this.model.findAll({
      transaction: this.contextService.getCurrentTransaction(),
    });
  }

  async update(id: number, data: Partial<T>): Promise<T | null> {
    const userId = this.contextService.getCurrentUser()?.id ?? null;
    const instance = await this.findById(id);
    if (!instance) return null;

    return instance.update({ ...data, updatedBy: userId } as any, {
      transaction: this.contextService.getCurrentTransaction(),
    });
  }

  async delete(id: number): Promise<boolean> {
    const instance = await this.findById(id);
    if (!instance) return false;

    await instance.destroy({
      transaction: this.contextService.getCurrentTransaction(),
    });
    return true;
  }
}
