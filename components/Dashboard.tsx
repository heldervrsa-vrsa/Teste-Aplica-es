import React, { useMemo, useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { Expense, Category } from '../types';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '../constants';

interface DashboardProps {
  expenses: Expense[];
  categories: Category[];
}

const Dashboard: React.FC<DashboardProps> = ({ expenses, categories }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handlePrevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };
  
  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getFullYear() === currentMonth.getFullYear() &&
             expenseDate.getMonth() === currentMonth.getMonth();
    });
  }, [expenses, currentMonth]);
  
  const categoryMap = useMemo(() => new Map(categories.map(c => [c.id, c.name])), [categories]);

  const categoryTotals = useMemo(() => {
    // Fix: Explicitly type the accumulator in reduce to ensure correct type inference for categoryTotals.
    // This resolves the issue where `chartData.sort` receives values of an incorrect type.
    return filteredExpenses.reduce((acc: { [key: string]: number }, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});
  }, [filteredExpenses]);

  const chartData = useMemo(() => {
    return Object.entries(categoryTotals)
      .map(([id, value]) => ({
        id: id,
        name: categoryMap.get(id) || id,
        value: value,
      }))
      .sort((a, b) => b.value - a.value);
  }, [categoryTotals, categoryMap]);

  const totalSpent = useMemo(() => {
    return chartData.reduce((sum, category) => sum + category.value, 0);
  }, [chartData]);

  const categorySummaryData = useMemo(() => {
    return categories.map(category => ({
      id: category.id,
      name: category.name,
      value: categoryTotals[category.id] || 0,
    }));
  }, [categories, categoryTotals]);

  const formatCurrency = (value: number) => {
    return `€ ${value.toFixed(2).replace('.', ',')}`;
  };

  const monthName = currentMonth.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });
  const isCurrentMonth = new Date().getMonth() === currentMonth.getMonth() && new Date().getFullYear() === currentMonth.getFullYear();

  return (
    <div className="space-y-6">
       <div className="bg-card p-4 rounded-xl shadow-md flex justify-between items-center">
          <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-slate-100 transition-colors" aria-label="Mês anterior">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <h2 className="font-semibold text-lg capitalize text-text-primary">{monthName}</h2>
          <button onClick={handleNextMonth} disabled={isCurrentMonth} className="p-2 rounded-full hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" aria-label="Próximo mês">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>

      <div className="bg-card p-6 rounded-xl shadow-md text-center">
        <h2 className="text-lg font-medium text-text-secondary">Gasto em {currentMonth.toLocaleString('pt-BR', { month: 'long' })}</h2>
        <p className="text-4xl font-bold text-primary mt-2">{formatCurrency(totalSpent)}</p>
      </div>
      
      <div className="bg-card p-4 rounded-xl shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-center text-text-primary">Resumo por Categoria</h3>
        <div className="space-y-4">
          {categorySummaryData.map(({ id, name, value }) => {
            const Icon = CATEGORY_ICONS[id];
            const percentage = totalSpent > 0 ? (value / totalSpent) * 100 : 0;
            const color = CATEGORY_COLORS[id];
            return (
              <div key={id}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center space-x-2">
                    {Icon && <Icon className="w-5 h-5" style={{ color }} />}
                    <span className="text-text-secondary font-medium">{name}</span>
                  </div>
                  <span className="font-bold text-text-primary">{formatCurrency(value)}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${percentage}%`, backgroundColor: color }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-card p-4 rounded-xl shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-center text-text-primary">Gráfico de Gastos</h3>
        {chartData.length > 0 ? (
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.id]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => formatCurrency(value)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-text-secondary py-10">
            Nenhuma despesa registrada para este mês.
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;