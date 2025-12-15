// User and Authentication types
export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: string;
  roles: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  roles?: string;
}

export interface LoginResponse {
  accessToken: string;
  tokenType: string;
  issuedAt: string;
  expiresAt: string;
}

export interface RegisterResponse {
  message: string;
  user: User;
}

// Account types
export interface Account {
  id: string;
  name: string;
  number: string;
  balance: number;
  createdAt: string;
  updatedAt: string;
}

export interface AccountState {
  accounts: Account[];
  selectedAccount: Account | null;
  isLoading: boolean;
  error: string | null;
}

export interface CreateAccountRequest {
  name: string;
  balance?: number;
}

export interface UpdateAccountRequest {
  name?: string;
  balance?: number;
}

// Transaction types
export interface Transaction {
  id: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  transactionDate: string;
  status: string;
}

export interface TransactionState {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;
}

export interface TransferRequest {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  description?: string;
}

export interface TransferResponse {
  id: string;
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  transactionDate: string;
  status: string;
}

// Error response type
export interface ApiErrorResponse {
  status: number;
  message: string;
  error: string;
  timestamp: string;
}
