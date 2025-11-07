import React, { useState } from 'react';
import { Category } from '../types';

interface ManageCategoriesProps {
  categories: Category[];
  onUpdateCategory: (categoryId: string, newName: string) => void;
}

const ManageCategories: React.FC<ManageCategoriesProps> = ({ categories, onUpdateCategory }) => {
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [currentName, setCurrentName] = useState('');

  const handleEdit = (category: Category) => {
    setEditingCategoryId(category.id);
    setCurrentName(category.name);
  };

  const handleSave = (categoryId: string) => {
    if (currentName.trim()) {
      onUpdateCategory(categoryId, currentName.trim());
      setEditingCategoryId(null);
      setCurrentName('');
    }
  };

  const handleCancel = () => {
    setEditingCategoryId(null);
    setCurrentName('');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-text-primary">Gerir Categorias</h2>
      <div className="bg-card p-4 rounded-xl shadow-md">
        <ul className="divide-y divide-slate-200">
          {categories.map((category) => (
            <li key={category.id} className="py-3 flex items-center justify-between">
              {editingCategoryId === category.id ? (
                <>
                  <input
                    type="text"
                    value={currentName}
                    onChange={(e) => setCurrentName(e.target.value)}
                    className="flex-grow mr-2 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                    autoFocus
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSave(category.id)}
                      className="text-sm bg-secondary text-white py-1 px-3 rounded-md hover:bg-green-600 transition-colors"
                    >
                      Salvar
                    </button>
                    <button
                      onClick={handleCancel}
                      className="text-sm bg-slate-500 text-white py-1 px-3 rounded-md hover:bg-slate-600 transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <span className="text-text-primary">{category.name}</span>
                  <button
                    onClick={() => handleEdit(category)}
                    className="text-sm bg-primary text-white py-1 px-3 rounded-md hover:bg-primary-focus transition-colors"
                  >
                    Editar
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ManageCategories;