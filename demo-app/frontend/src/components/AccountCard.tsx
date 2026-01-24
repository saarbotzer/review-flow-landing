import React from 'react';
import { Account } from '../services/accountService';
import Card from './Card';

interface AccountCardProps {
  account: Account;
  onSelect?: (account: Account) => void;
}

const AccountCard: React.FC<AccountCardProps> = ({ account, onSelect }) => {
  return (
    <Card title={account.name} className="account-card">
      <p className="account-email">{account.email}</p>
      <p className="account-id">ID: {account.id}</p>
      {onSelect && (
        <button onClick={() => onSelect(account)}>
          Select Account
        </button>
      )}
    </Card>
  );
};

export default AccountCard;
