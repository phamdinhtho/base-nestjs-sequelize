import { Injectable } from '@nestjs/common';
import * as cls from 'cls-hooked';
import { Transaction } from 'sequelize';

@Injectable()
export class ContextService {
  private readonly namespace = cls.getNamespace('my-nestjs-namespace') || cls.createNamespace('my-nestjs-namespace');

  // Current user
  getCurrentUser(): any | null {
    return this.namespace.get('user') || null;
  }

  setCurrentUser(user: any) {
    this.namespace.set('user', user);
  }

  // Language
  getLanguage(): string {
    return this.namespace.get('language') || 'en';
  }

  setLanguage(language: string) {
    this.namespace.set('language', language);
  }

  // Transaction
  getCurrentTransaction(): Transaction | undefined {
    return this.namespace.get('transaction');
  }

  setCurrentTransaction(transaction: Transaction) {
    this.namespace.set('transaction', transaction);
  }
}
