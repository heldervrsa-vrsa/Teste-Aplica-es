import React, { useState, useEffect, useCallback } from 'react';
import { Expense, View, Category } from './types';
import Dashboard from './components/Dashboard';
import AddExpenseForm from './components/AddExpenseForm';
import ExpenseHistory from './components/ExpenseHistory';
import BottomNav from './components/BottomNav';
import ManageCategories from './components/ManageCategories';
import { DEFAULT_CATEGORIES } from './constants';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [view, setView] = useState<View>('DASHBOARD');

  useEffect(() => {
    try {
      const storedExpenses = localStorage.getItem('expenses');
      if (storedExpenses) {
        setExpenses(JSON.parse(storedExpenses));
      }

      const storedCategories = localStorage.getItem('categories');
      if (storedCategories) {
        setCategories(JSON.parse(storedCategories));
      } else {
        setCategories(DEFAULT_CATEGORIES);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
      setCategories(DEFAULT_CATEGORIES);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('expenses', JSON.stringify(expenses));
    } catch (error) {
      console.error("Failed to save expenses to localStorage", error);
    }
  }, [expenses]);

  useEffect(() => {
    try {
      if (categories.length > 0) {
        localStorage.setItem('categories', JSON.stringify(categories));
      }
    } catch (error) {
      console.error("Failed to save categories to localStorage", error);
    }
  }, [categories]);

  const addExpense = useCallback((expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: new Date().toISOString() + Math.random(),
    };
    setExpenses(prevExpenses => [newExpense, ...prevExpenses]);
    setView('HISTORY');
  }, []);

  const updateCategoryName = useCallback((categoryId: string, newName: string) => {
    setCategories(prevCategories =>
      prevCategories.map(cat =>
        cat.id === categoryId ? { ...cat, name: newName } : cat
      )
    );
  }, []);

  const renderView = () => {
    switch (view) {
      case 'DASHBOARD':
        return <Dashboard expenses={expenses} categories={categories} />;
      case 'ADD_EXPENSE':
        return <AddExpenseForm onAddExpense={addExpense} categories={categories} />;
      case 'HISTORY':
        return <ExpenseHistory expenses={expenses} categories={categories} />;
      case 'MANAGE_CATEGORIES':
        return <ManageCategories categories={categories} onUpdateCategory={updateCategoryName} />;
      default:
        return <Dashboard expenses={expenses} categories={categories} />;
    }
  };

  return (
    <div className="bg-background min-h-screen font-sans text-text-primary flex flex-col">
      <header className="bg-primary text-white shadow-md sticky top-0 z-10 p-4">
        <h1 className="text-2xl font-bold text-center">Controle de Gastos</h1>
      </header>
      
      <main className="flex-grow p-4 pb-24">
        {renderView()}
      </main>

      <BottomNav activeView={view} setView={setView} />
    </div>
  );
};

export default App;