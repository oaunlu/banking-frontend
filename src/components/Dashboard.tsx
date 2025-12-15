import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { AccountManagement } from '@/components/AccountManagement';

export const Dashboard = () => {
    const { user } = useSelector((state: RootState) => state.auth);
    const { accounts } = useSelector((state: RootState) => state.accounts);

    const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h1>Welcome, {user?.username}!</h1>
                <p>Manage your banking accounts and transactions</p>
            </div>

            <div className="dashboard-summary">
                <div className="summary-card">
                    <h3>Total Accounts</h3>
                    <p className="summary-value">{accounts.length}</p>
                </div>
                <div className="summary-card">
                    <h3>Total Balance</h3>
                    <p className="summary-value">${totalBalance.toFixed(2)}</p>
                </div>
            </div>

            <AccountManagement />
        </div>
    );
};
