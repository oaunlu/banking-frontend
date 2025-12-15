import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchTransactionHistory } from '@/store/slices/transactionSlice';
import { fetchAccount } from '@/store/slices/accountSlice';
import type { AppDispatch, RootState } from '@/store';

export const TransactionHistory = () => {
  const { accountId } = useParams<{ accountId: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const { transactions, isLoading, error } = useSelector((state: RootState) => state.transactions);
  const { selectedAccount } = useSelector((state: RootState) => state.accounts);

  useEffect(() => {
    if (accountId) {
      dispatch(fetchAccount(accountId));
      dispatch(fetchTransactionHistory(accountId));
    }
  }, [dispatch, accountId]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="transaction-history">
      <h2>Transaction History</h2>

      {selectedAccount && (
        <div className="account-info">
          <h3>{selectedAccount.name}</h3>
          <p>Account Number: {selectedAccount.number}</p>
          <p>
            Balance: ${selectedAccount.balance.toFixed(2)}
          </p>
        </div>
      )}

      {error && <div className="error-banner">{error}</div>}

      {isLoading && transactions.length === 0 ? (
        <div className="loading">Loading transactions...</div>
      ) : transactions.length === 0 ? (
        <p className="empty-state">No transactions found.</p>
      ) : (
        <>
          <div className="transactions-table-container">
            <table className="transactions-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>From Account</th>
                  <th>To Account</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>{formatDate(transaction.transactionDate)}</td>
                    <td>{transaction.fromAccountId}</td>
                    <td>{transaction.toAccountId}</td>
                    <td className="amount">
                      ${transaction.amount.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};
