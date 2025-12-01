// Type definitions for Expense Tracker

export interface Category {
  id: number;
  name: string;
  trasactions?: Transaction[];
}

export interface Transaction {
  id: number;
  title: string;
  amount: string | number;
  currency: string;
  type: 'income' | 'expense';
  categoryId: number;
  createdAt: string;
  category: Category;
}

export interface TransactionSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  transactionCount: number;
}

export interface CreateTransactionData {
  title: string;
  amount: number;
  currency?: string;
  type: 'income' | 'expense';
  categoryId: number;
}

export interface UpdateTransactionData {
  title?: string;
  amount?: number;
  currency?: string;
  type?: 'income' | 'expense';
  categoryId?: number;
}
