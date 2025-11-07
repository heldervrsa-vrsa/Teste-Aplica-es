export interface Category {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string; // Corresponds to Category['id']
  date: string;
}

export type View = 'DASHBOARD' | 'ADD_EXPENSE' | 'HISTORY' | 'MANAGE_CATEGORIES';