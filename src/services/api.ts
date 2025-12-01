import axios from 'axios';
import type {
  Category,
  Transaction,
  TransactionSummary,
  CreateTransactionData,
  UpdateTransactionData,
} from '../types/index.ts';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Category API
export const categoryAPI = {
  getAll: async (): Promise<Category[]> => {
    const response = await api.get<Category[]>('/categories');
    return response.data;
  },

  getById: async (id: number): Promise<Category> => {
    const response = await api.get<Category>(`/categories/${id}`);
    return response.data;
  },

  create: async (name: string): Promise<Category> => {
    const response = await api.post<Category>('/categories', { name });
    return response.data;
  },

  update: async (id: number, name: string): Promise<Category> => {
    const response = await api.put<Category>(`/categories/${id}`, { name });
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/categories/${id}`);
  },
};

// Transaction API
export const transactionAPI = {
  getAll: async (filters?: { type?: string; categoryId?: number }): Promise<Transaction[]> => {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.categoryId) params.append('categoryId', filters.categoryId.toString());
    
    const response = await api.get<Transaction[]>(`/transactions?${params.toString()}`);
    return response.data;
  },

  getSummary: async (): Promise<TransactionSummary> => {
    const response = await api.get<TransactionSummary>('/transactions/summary');
    return response.data;
  },

  getById: async (id: number): Promise<Transaction> => {
    const response = await api.get<Transaction>(`/transactions/${id}`);
    return response.data;
  },

  create: async (data: CreateTransactionData): Promise<Transaction> => {
    const response = await api.post<Transaction>('/transactions', data);
    return response.data;
  },

  update: async (id: number, data: UpdateTransactionData): Promise<Transaction> => {
    const response = await api.put<Transaction>(`/transactions/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/transactions/${id}`);
  },
};

export default api;
