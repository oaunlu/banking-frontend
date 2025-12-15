import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { searchAccounts, fetchAccounts } from '@/store/slices/accountSlice';
import type { AppDispatch, RootState } from '@/store';

export const AccountSearch = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { accounts, isLoading, error } = useSelector((state: RootState) => state.accounts);
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');

    useEffect(() => {
        const query = searchParams.get('q');
        if (query) {
            dispatch(searchAccounts({ name: query }));
        } else {
            dispatch(fetchAccounts());
        }
    }, [searchParams, dispatch]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            setSearchParams({ q: searchTerm });
        } else {
            setSearchParams({});
        }
    };

    const handleClearSearch = () => {
        setSearchTerm('');
        setSearchParams({});
    };

    return (
        <div className="account-search">
            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search accounts by number or type..."
                    className="search-input"
                />
                <button type="submit" className="btn-primary" disabled={isLoading}>
                    Search
                </button>
                {searchParams.get('q') && (
                    <button type="button" onClick={handleClearSearch} className="btn-secondary">
                        Clear
                    </button>
                )}
            </form>

            {error && <div className="error-message">{error}</div>}

            {isLoading ? (
                <div className="loading">Searching...</div>
            ) : (
                <div className="search-results">
                    <p>{accounts.length} account(s) found</p>
                </div>
            )}
        </div>
    );
};
