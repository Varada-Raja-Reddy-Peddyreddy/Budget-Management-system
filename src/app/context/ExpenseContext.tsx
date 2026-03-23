import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
  description: string;
}

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  totalExpenses: number;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([
    {
      id: '1',
      amount: 250,
      category: 'Food',
      date: '2026-03-20',
      description: 'Grocery shopping',
    },
    {
      id: '2',
      amount: 50,
      category: 'Transport',
      date: '2026-03-21',
      description: 'Taxi fare',
    },
    {
      id: '3',
      amount: 120,
      category: 'Entertainment',
      date: '2026-03-22',
      description: 'Movie tickets',
    },
  ]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
    };
    setExpenses((prev) => [...prev, newExpense]);
  };

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, totalExpenses }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
