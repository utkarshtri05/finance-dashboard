import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

interface Transaction {
  id: number;
  date: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
}

interface FilterState {
  search: string;
  category: string;
  type: 'all' | 'income' | 'expense';
  sortBy: 'date' | 'amount';
  sortOrder: 'asc' | 'desc';
}

type Role = 'viewer' | 'admin';

interface FinanceContextType {
  transactions: Transaction[];
  role: Role;
  filters: FilterState;
  setRole: (role: Role) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  filteredTransactions: Transaction[];
  summary: {
    balance: number;
    income: number;
    expenses: number;
  };
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

interface ProviderProps {
  children: React.ReactNode;
}

export const FinanceProvider: React.FC<ProviderProps> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [role, setRoleState] = useState<Role>('viewer');
  const [filters, setFiltersState] = useState<FilterState>({
    search: '',
    category: '',
    type: 'all',
    sortBy: 'date',
    sortOrder: 'desc',
  });

  const setRole = (newRole: Role) => setRoleState(newRole);
  const setFilters = (newFilters: Partial<FilterState>) => setFiltersState((prev: FilterState) => ({ ...prev, ...newFilters }));

  useEffect(() => {
    const mockTransactions: Transaction[] = [
      { id: 1, date: '2024-10-01', amount: 3000, category: 'Salary', type: 'income', description: 'Monthly salary' },
      { id: 2, date: '2024-10-02', amount: 150, category: 'Groceries', type: 'expense', description: 'Weekly shopping' },
      { id: 3, date: '2024-10-03', amount: 50, category: 'Transport', type: 'expense', description: 'Bus fare' },
      { id: 4, date: '2024-10-04', amount: 200, category: 'Entertainment', type: 'expense', description: 'Movie' },
      { id: 5, date: '2024-10-05', amount: 1000, category: 'Freelance', type: 'income', description: 'Project payment' },
      { id: 6, date: '2024-10-06', amount: 80, category: 'Groceries', type: 'expense', description: 'Milk and bread' },
      { id: 7, date: '2024-10-07', amount: 25, category: 'Transport', type: 'expense', description: 'Taxi' },
      { id: 8, date: '2024-10-08', amount: 75, category: 'Utilities', type: 'expense', description: 'Phone bill' },
      { id: 9, date: '2024-10-09', amount: 500, category: 'Investment', type: 'income', description: 'Dividend' },
      { id: 10, date: '2024-10-10', amount: 120, category: 'Dining', type: 'expense', description: 'Lunch out' },
      { id: 11, date: '2024-09-25', amount: 2500, category: 'Salary', type: 'income', description: 'Previous month' },
      { id: 12, date: '2024-09-28', amount: 90, category: 'Groceries', type: 'expense', description: 'Fruits' },
      { id: 13, date: '2024-10-11', amount: 60, category: 'Utilities', type: 'expense', description: 'Electricity' },
      { id: 14, date: '2024-10-12', amount: 300, category: 'Entertainment', type: 'expense', description: 'Concert' },
      { id: 15, date: '2024-10-13', amount: 200, category: 'Transport', type: 'expense', description: 'Gas' },
      { id: 16, date: '2024-09-30', amount: 2000, category: 'Freelance', type: 'income', description: 'Bonus' },
      { id: 17, date: '2024-10-14', amount: 40, category: 'Groceries', type: 'expense', description: 'Snacks' },
      { id: 18, date: '2024-10-15', amount: 100, category: 'Dining', type: 'expense', description: 'Dinner' },
      { id: 19, date: '2024-10-16', amount: 150, category: 'Shopping', type: 'expense', description: 'Clothes' },
      { id: 20, date: '2024-10-17', amount: 400, category: 'Investment', type: 'income', description: 'Interest' },
    ];
    setTransactions(mockTransactions);
  }, []);

  const filteredTransactions = useMemo(() => {
    let result = transactions.filter((t: Transaction) => {
      const matchesSearch = t.description.toLowerCase().includes(filters.search.toLowerCase()) || 
        t.category.toLowerCase().includes(filters.search.toLowerCase());
      const matchesCategory = !filters.category || t.category === filters.category;
      const matchesType = filters.type === 'all' || t.type === filters.type;
      return matchesSearch && matchesCategory && matchesType;
    });

    result.sort((a: Transaction, b: Transaction) => {
      let aVal = a[filters.sortBy] as string | number;
      let bVal = b[filters.sortBy] as string | number;
      if (typeof aVal === 'string') {
        return filters.sortOrder === 'asc' ? 
          aVal.localeCompare(bVal as string) : 
          (bVal as string).localeCompare(aVal as string);
      }
      let cmp = (aVal as number) - (bVal as number);
      return filters.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [transactions, filters]);

  const income = useMemo(() => 
    transactions.reduce((sum, t) => t.type === 'income' ? sum + t.amount : sum, 0), [transactions]);
  const expenses = useMemo(() => 
    transactions.reduce((sum, t) => t.type === 'expense' ? sum + t.amount : sum, 0), [transactions]);
  const balance = income - expenses;

  const value: FinanceContextType = {
    transactions,
    role,
    filters,
    setRole,
    setFilters,
    filteredTransactions,
    summary: { balance, income, expenses },
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
