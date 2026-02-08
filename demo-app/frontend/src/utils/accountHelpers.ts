import { Account } from '../services/accountService';

export const getAccountDisplayName = (account: Account): string => {
  return account.name || account.email;
};

export const getAccountInitials = (account: Account): string => {
  return account.name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();
};

export const filterAccountsByEmail = (
  accounts: Account[],
  searchTerm: string
): Account[] => {
  return accounts.filter(account =>
    account.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
};

export const sortAccountsByName = (accounts: Account[]): Account[] => {
  return [...accounts].sort((a, b) => a.name.localeCompare(b.name));
};
