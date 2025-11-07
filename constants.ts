import React from 'react';
import { Category } from './types';
import { 
  FoodIcon, 
  TransportIcon, 
  HomeIcon, 
  LeisureIcon, 
  HealthIcon, 
  EducationIcon, 
  ShoppingIcon, 
  OtherIcon 
} from './components/icons/Icons';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'Alimentacao', name: 'Alimentação' },
  { id: 'Transporte', name: 'Transporte' },
  { id: 'Moradia', name: 'Moradia' },
  { id: 'Lazer', name: 'Lazer' },
  { id: 'Saude', name: 'Saúde' },
  { id: 'Educacao', name: 'Educação' },
  { id: 'Compras', name: 'Compras' },
  { id: 'Outros', name: 'Outros' },
];

export const CATEGORY_COLORS: { [key: string]: string } = {
  'Alimentacao': '#ef4444',
  'Transporte': '#f97316',
  'Moradia': '#eab308',
  'Lazer': '#84cc16',
  'Saude': '#22c55e',
  'Educacao': '#14b8a6',
  'Compras': '#3b82f6',
  'Outros': '#8b5cf6',
};

export const CATEGORY_ICONS: { [key: string]: React.FC<{ className?: string }> } = {
  'Alimentacao': FoodIcon,
  'Transporte': TransportIcon,
  'Moradia': HomeIcon,
  'Lazer': LeisureIcon,
  'Saude': HealthIcon,
  'Educacao': EducationIcon,
  'Compras': ShoppingIcon,
  'Outros': OtherIcon,
};
