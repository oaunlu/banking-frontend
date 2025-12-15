import apiClient from '@/api/apiClient';
import type {
  LoginRequest,
  RegisterRequest,
  LoginResponse,
  RegisterResponse,
  Account,
  CreateAccountRequest,
  UpdateAccountRequest,
  Transaction,
  TransferRequest,
  TransferResponse,
} from '@/types';

// Auth API endpoints
export const authAPI = {
  register: async (userData: RegisterRequest): Promise<RegisterResponse> => {
    const { data } = await apiClient.post('/users/register', userData);
    return data;
  },

  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const { data } = await apiClient.post('/users/login', credentials);
    return data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/users/logout');
  },
};

// Account API endpoints
export const accountAPI = {
  createAccount: async (accountData: CreateAccountRequest): Promise<Account> => {
    const { data } = await apiClient.post('/accounts', accountData);
    return data;
  },

  getAccounts: async (): Promise<Account[]> => {
    const { data } = await apiClient.get('/accounts');
    return data;
  },

  getAccount: async (accountId: string): Promise<Account> => {
    const { data } = await apiClient.get(`/accounts/${accountId}`);
    return data;
  },

  updateAccount: async (accountId: string, updates: UpdateAccountRequest): Promise<Account> => {
    const { data } = await apiClient.put(`/accounts/${accountId}`, updates);
    return data;
  },

  deleteAccount: async (accountId: string): Promise<void> => {
    await apiClient.delete(`/accounts/${accountId}`);
  },

  searchAccounts: async (filters: Record<string, string>): Promise<Account[]> => {
    const { data } = await apiClient.get('/accounts', {
      params: filters,
    });
    return data;
  },
};

// Transaction API endpoints
export const transactionAPI = {
  transfer: async (transferData: TransferRequest): Promise<TransferResponse> => {
    const { data } = await apiClient.post('/transactions/transfer', transferData);
    return data;
  },

  getTransactionHistory: async (accountId: string): Promise<Transaction[]> => {
    const { data } = await apiClient.get(`/transactions/account/${accountId}`);
    return data;
  },
};

// Health check endpoint
export const healthAPI = {
  check: async (): Promise<{ status: string }> => {
    const { data } = await apiClient.get('/health');
    return data;
  },
};
