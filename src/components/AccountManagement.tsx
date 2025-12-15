import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAccounts, createAccount, deleteAccount, clearError } from '@/store/slices/accountSlice';
import { AccountSearch } from '@/components/AccountSearch';
import type { AppDispatch, RootState } from '@/store';

export const AccountManagement = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { accounts, isLoading, error } = useSelector((state: RootState) => state.accounts);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
    });

    useEffect(() => {
        dispatch(fetchAccounts());
    }, [dispatch]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCreateAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            alert('Please enter an account name');
            return;
        }
        const result = await dispatch(createAccount(formData));
        if (createAccount.fulfilled.match(result)) {
            setShowForm(false);
            setFormData({ name: '' });
        }
    };

    const handleDeleteAccount = (accountId: string) => {
        if (window.confirm('Are you sure you want to delete this account?')) {
            dispatch(deleteAccount(accountId));
        }
    };

    const handleCloseError = () => {
        dispatch(clearError());
    };

    return (
        <div className="account-management">
            <h2>My Accounts</h2>

            <AccountSearch />

            {error && (
                <div className="error-banner">
                    <span>{error}</span>
                    <button onClick={handleCloseError}>×</button>
                </div>
            )}

            <button className="btn-secondary" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Cancel' : 'Create New Account'}
            </button>

            {showForm && (
                <form onSubmit={handleCreateAccount} className="create-account-form">
                    <div className="form-group">
                        <label htmlFor="name">Account Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g., My Checking Account"
                            required
                        />
                    </div>
                    <button type="submit" disabled={isLoading} className="btn-primary">
                        {isLoading ? 'Creating...' : 'Create Account'}
                    </button>
                </form>
            )}

            {isLoading && accounts.length === 0 ? (
                <div className="loading">Loading accounts...</div>
            ) : accounts.length === 0 ? (
                <p className="empty-state">No accounts found. Create one to get started.</p>
            ) : (
                <div className="accounts-grid">
                    {accounts.map((account) => (
                        <div key={account.id} className="account-card">
                            <div className="account-header">
                                <h3>{account.name}</h3>
                                <span className="account-number">{account.number}</span>
                            </div>
                            <div className="account-balance">
                                <span className="label">Balance</span>
                                <span className="amount">
                                    ${account.balance.toFixed(2)}
                                </span>
                            </div>
                            <div className="account-actions">
                                <button className="btn-small btn-primary">View Details</button>
                                <button
                                    className="btn-small btn-danger"
                                    onClick={() => handleDeleteAccount(account.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
