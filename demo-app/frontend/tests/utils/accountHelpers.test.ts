import {
  getAccountDisplayName,
  getAccountInitials,
  filterAccountsByEmail,
  sortAccountsByName,
} from '../../src/utils/accountHelpers';
import { Account } from '../../src/services/accountService';

const mockAccounts: Account[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
  { id: '3', name: 'Bob Johnson', email: 'bob@test.com' },
];

describe('Account Helpers', () => {
  describe('getAccountDisplayName', () => {
    it('should return account name', () => {
      expect(getAccountDisplayName(mockAccounts[0])).toBe('John Doe');
    });
  });

  describe('getAccountInitials', () => {
    it('should return initials from name', () => {
      expect(getAccountInitials(mockAccounts[0])).toBe('JD');
      expect(getAccountInitials(mockAccounts[1])).toBe('JS');
    });
  });

  describe('filterAccountsByEmail', () => {
    it('should filter accounts by email search term', () => {
      const filtered = filterAccountsByEmail(mockAccounts, 'example');
      expect(filtered).toHaveLength(2);
      expect(filtered[0].email).toContain('example');
    });

    it('should be case insensitive', () => {
      const filtered = filterAccountsByEmail(mockAccounts, 'JOHN');
      expect(filtered).toHaveLength(1);
    });
  });

  describe('sortAccountsByName', () => {
    it('should sort accounts alphabetically by name', () => {
      const sorted = sortAccountsByName(mockAccounts);
      expect(sorted[0].name).toBe('Bob Johnson');
      expect(sorted[1].name).toBe('Jane Smith');
      expect(sorted[2].name).toBe('John Doe');
    });
  });
});
