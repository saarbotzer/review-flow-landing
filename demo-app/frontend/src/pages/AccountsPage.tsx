import React from 'react';
import { useFetch } from '../hooks/useFetch';
import { accountService, Account } from '../services/accountService';
import Card from '../components/Card';

const AccountsPage: React.FC = () => {
  const { data: accounts, loading, error } = useFetch<Account[]>(() =>
    accountService.getAccounts()
  );

  if (loading) return <div>Loading accounts...</div>;
  if (error) return <div>Error loading accounts: {error.message}</div>;

  return (
    <div className="container">
      <h1>Accounts</h1>
      <div className="accounts-grid">
        {accounts?.map((account) => (
          <Card key={account.id} title={account.name}>
            <p>{account.email}</p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AccountsPage;
