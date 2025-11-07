import React, { useMemo } from 'react';
import { Expense, Category } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface ExpenseHistoryProps {
  expenses: Expense[];
  categories: Category[];
}

const ExpenseItem: React.FC<{ expense: Expense, categoryName: string }> = ({ expense, categoryName }) => {
  const categoryColor = CATEGORY_COLORS[expense.category] || '#64748b';
  const expenseDate = new Date(expense.date);
  // Adjust for timezone offset to display correct date
  const displayDate = new Date(expenseDate.getUTCFullYear(), expenseDate.getUTCMonth(), expenseDate.getUTCDate());


  return (
    <li className="flex items-center justify-between bg-card p-4 rounded-lg shadow-sm">
      <div className="flex items-center space-x-4">
         <span className="w-2 h-10 rounded-full" style={{ backgroundColor: categoryColor }}></span>
        <div>
          <p className="font-semibold text-text-primary">{expense.description}</p>
          <p className="text-sm text-text-secondary">{categoryName}</p>
        </div>
      </div>
      <div>
        <p className="font-bold text-red-600">- € {expense.amount.toFixed(2).replace('.', ',')}</p>
        <p className="text-xs text-text-secondary text-right">{displayDate.toLocaleDateString('pt-BR')}</p>
      </div>
    </li>
  );
};

const ExpenseHistory: React.FC<ExpenseHistoryProps> = ({ expenses, categories }) => {
  const categoryMap = useMemo(() => new Map(categories.map(c => [c.id, c.name])), [categories]);

  const groupedExpenses = useMemo(() => {
    const sorted = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    // Fix: Explicitly type the accumulator in reduce to ensure correct type inference for groupedExpenses.
    // This resolves the issue where `expensesOnDate` was of type 'unknown'.
    return sorted.reduce((acc: { [key: string]: Expense[] }, expense) => {
      // Use UTC date parts to avoid timezone issues when grouping
      const expenseDate = new Date(expense.date);
      const dateKey = new Date(expenseDate.getUTCFullYear(), expenseDate.getUTCMonth(), expenseDate.getUTCDate()).toISOString().split('T')[0];
      
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(expense);
      return acc;
    }, {});
  }, [expenses]);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-text-primary">Histórico de Despesas</h2>
      {expenses.length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedExpenses).map(([dateKey, expensesOnDate]) => {
             const displayDate = new Date(dateKey);
             const formattedDate = new Intl.DateTimeFormat('pt-BR', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                timeZone: 'UTC' // Interpret the dateKey as UTC
              }).format(displayDate);

            return (
              <div key={dateKey}>
                <h3 className="text-md font-semibold text-text-secondary mb-2 sticky top-[72px] bg-background py-2 capitalize">{formattedDate}</h3>
                <ul className="space-y-3">
                  {expensesOnDate.map((expense) => (
                    <ExpenseItem 
                      key={expense.id} 
                      expense={expense} 
                      categoryName={categoryMap.get(expense.category) || expense.category} 
                    />
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-card rounded-lg">
          <p className="text-text-secondary">Nenhuma despesa registrada.</p>
          <p className="text-sm text-gray-400 mt-1">Comece adicionando um novo gasto.</p>
        </div>
      )}
    </div>
  );
};

export default ExpenseHistory;