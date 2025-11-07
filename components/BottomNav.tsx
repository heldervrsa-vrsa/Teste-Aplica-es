import React from 'react';
import { View } from '../types';
import { ChartIcon, PlusCircleIcon, ListBulletIcon, CogIcon } from './icons/Icons';

interface BottomNavProps {
  activeView: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
  const activeClasses = isActive ? 'text-primary' : 'text-text-secondary hover:text-primary';
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${activeClasses}`}
    >
      {icon}
      <span className="text-xs">{label}</span>
    </button>
  );
};


const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-slate-200 shadow-lg flex justify-around h-16">
      <NavItem
        label="Resumo"
        icon={<ChartIcon className="w-6 h-6 mb-1" />}
        isActive={activeView === 'DASHBOARD'}
        onClick={() => setView('DASHBOARD')}
      />
      <NavItem
        label="Adicionar"
        icon={<PlusCircleIcon className="w-7 h-7 mb-1" />}
        isActive={activeView === 'ADD_EXPENSE'}
        onClick={() => setView('ADD_EXPENSE')}
      />
      <NavItem
        label="Histórico"
        icon={<ListBulletIcon className="w-6 h-6 mb-1" />}
        isActive={activeView === 'HISTORY'}
        onClick={() => setView('HISTORY')}
      />
      <NavItem
        label="Ajustes"
        icon={<CogIcon className="w-6 h-6 mb-1" />}
        isActive={activeView === 'MANAGE_CATEGORIES'}
        onClick={() => setView('MANAGE_CATEGORIES')}
      />
    </nav>
  );
};

export default BottomNav;