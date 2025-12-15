import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { TransactionState, TransferRequest } from '@/types';
import { transactionAPI } from '@/api/endpoints';

const initialState: TransactionState = {
  transactions: [],
  isLoading: false,
  error: null,
};

export const fetchTransactionHistory = createAsyncThunk(
  'transactions/fetchHistory',
  async (accountId: string, { rejectWithValue }) => {
    try {
      const response = await transactionAPI.getTransactionHistory(accountId);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Failed to fetch transaction history');
    }
  }
);

export const transfer = createAsyncThunk(
  'transactions/transfer',
  async (transferData: TransferRequest, { rejectWithValue }) => {
    try {
      const response = await transactionAPI.transfer(transferData);
      return response;
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      return rejectWithValue(err.response?.data?.message || 'Transfer failed');
    }
  }
);

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch Transaction History
    builder
      .addCase(fetchTransactionHistory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTransactionHistory.fulfilled, (state, action) => {
        state.isLoading = false;
        state.transactions = action.payload;
      })
      .addCase(fetchTransactionHistory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Transfer
    builder
      .addCase(transfer.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(transfer.fulfilled, (state, action) => {
        state.isLoading = false;
        state.transactions.unshift(action.payload);
      })
      .addCase(transfer.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError } = transactionSlice.actions;
export default transactionSlice.reducer;
