import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { transfer, clearError } from '@/store/slices/transactionSlice';
import { fetchAccounts } from '@/store/slices/accountSlice';
import type { AppDispatch, RootState } from '@/store';

export const MoneyTransfer = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { accounts } = useSelector((state: RootState) => state.accounts);
    const { isLoading, error } = useSelector((state: RootState) => state.transactions);

    const [formData, setFormData] = useState({
        fromAccountId: '',
        toAccountId: '',
        amount: '',
    });

    const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        dispatch(fetchAccounts());
    }, [dispatch]);

    const validateForm = () => {
        const errors: Record<string, string> = {};

        if (!formData.fromAccountId) errors.fromAccountId = 'Please select source account';
        if (!formData.toAccountId) errors.toAccountId = 'Please select destination account';
        if (formData.fromAccountId === formData.toAccountId) {
            errors.toAccountId = 'Source and destination must be different';
        }
        if (!formData.amount) errors.amount = 'Amount is required';
        const amount = parseFloat(formData.amount);
        if (isNaN(amount) || amount <= 0) errors.amount = 'Amount must be greater than 0';

        const sourceAccount = accounts.find((a) => a.id === formData.fromAccountId);
        if (sourceAccount && amount > sourceAccount.balance) {
            errors.amount = 'Insufficient balance';
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        if (validationErrors[name]) {
            setValidationErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const result = await dispatch(
            transfer({
                fromAccountId: formData.fromAccountId,
                toAccountId: formData.toAccountId,
                amount: parseFloat(formData.amount),
            })
        );

        if (transfer.fulfilled.match(result)) {
            setSuccessMessage('Transfer completed successfully!');
            setFormData({
                fromAccountId: '',
                toAccountId: '',
                amount: '',
            });
            setTimeout(() => setSuccessMessage(''), 5000);
        }
    };

    const handleCloseError = () => {
        dispatch(clearError());
    };

    return (
        <div className="money-transfer">
            <h2>Transfer Money</h2>

            {error && (
                <div className="error-banner">
                    <span>{error}</span>
                    <button onClick={handleCloseError}>×</button>
                </div>
            )}

            {successMessage && (
                <div className="success-banner">
                    <span>{successMessage}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="transfer-form">
                <div className="form-group">
                    <label htmlFor="fromAccountId">From Account</label>
                    <select
                        id="fromAccountId"
                        name="fromAccountId"
                        value={formData.fromAccountId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select source account</option>
                        {accounts.map((account) => (
                            <option key={account.id} value={account.id}>
                                {account.name} - {account.number} (${account.balance.toFixed(2)})
                            </option>
                        ))}
                    </select>
                    {validationErrors.fromAccountId && <span className="error">{validationErrors.fromAccountId}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="toAccountId">To Account</label>
                    <select
                        id="toAccountId"
                        name="toAccountId"
                        value={formData.toAccountId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select destination account</option>
                        {accounts.map((account) => (
                            <option key={account.id} value={account.id}>
                                {account.name} - {account.number}
                            </option>
                        ))}
                    </select>
                    {validationErrors.toAccountId && <span className="error">{validationErrors.toAccountId}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="amount">Amount</label>
                    <input
                        type="number"
                        id="amount"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="Enter amount"
                        step="0.01"
                        min="0"
                        required
                    />
                    {validationErrors.amount && <span className="error">{validationErrors.amount}</span>}
                </div>

                <button type="submit" disabled={isLoading} className="btn-primary">
                    {isLoading ? 'Processing...' : 'Transfer'}
                </button>
            </form>
        </div>
    );
};
