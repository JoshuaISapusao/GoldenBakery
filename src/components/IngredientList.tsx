import React, { useState } from 'react';
import { Ingredient } from '../types';
import { getStockStatus } from '../utils/analytics';
import { Package, AlertTriangle, CheckCircle, Plus, X, Edit2, Trash2 } from 'lucide-react';

interface IngredientListProps {
  ingredients: Ingredient[];
  onUpdateIngredients: (ingredients: Ingredient[]) => void;
}

export const IngredientList: React.FC<IngredientListProps> = ({ ingredients, onUpdateIngredients }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [stock, setStock] = useState('');
  const [unit, setUnit] = useState('kg');
  const [minStock, setMinStock] = useState('');
  const [cost, setCost] = useState('');

  const units = ['kg', 'g', 'L', 'ml', 'pcs'];

  const sortedIngredients = [...ingredients].sort((a, b) => {
    const statusA = getStockStatus(a.stock, a.minStock);
    const statusB = getStockStatus(b.stock, b.minStock);
    const order = { critical: 0, low: 1, good: 2 };
    return order[statusA] - order[statusB];
  });

  const resetForm = () => {
    setName('');
    setStock('');
    setUnit('kg');
    setMinStock('');
    setCost('');
    setEditingIngredient(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !stock || !minStock) {
      alert('Please fill in all fields');
      return;
    }

    const newIngredient: Ingredient = {
      id: editingIngredient?.id || Date.now().toString(),
      name: name.trim(),
      stock: parseFloat(stock),
      unit,
      minStock: parseFloat(minStock),
      cost: parseFloat(cost) || 0,
    };

    if (editingIngredient) {
      // Update existing
      onUpdateIngredients(ingredients.map(i => i.id === editingIngredient.id ? newIngredient : i));
    } else {
      // Add new
      onUpdateIngredients([...ingredients, newIngredient]);
    }

    resetForm();
    setShowAddForm(false);
  };

  const handleEdit = (ingredient: Ingredient) => {
    setEditingIngredient(ingredient);
    setName(ingredient.name);
    setStock(ingredient.stock.toString());
    setUnit(ingredient.unit);
    setMinStock(ingredient.minStock.toString());
    setCost(ingredient.cost?.toString() || '');
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this ingredient?')) {
      onUpdateIngredients(ingredients.filter(i => i.id !== id));
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Inventory Management</h1>
          <p className="text-gray-600">Monitor and manage ingredient stock levels</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowAddForm(true);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-amber-700 transition-all shadow-md hover:shadow-lg"
        >
          <Plus size={20} />
          Add Ingredient
        </button>
      </div>

      {/* Add/Edit Form Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl">
            {/* Form Header */}
            <div className="bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
              <h2 className="text-2xl font-bold text-gray-800">
                {editingIngredient ? 'Edit Ingredient' : 'Add New Ingredient'}
              </h2>
              <button
                onClick={() => {
                  resetForm();
                  setShowAddForm(false);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ingredient Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="e.g., Flour"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Stock <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    placeholder="0.00"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Unit <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  >
                    {units.map(u => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Cost per Unit (₱)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={cost}
                  onChange={(e) => setCost(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Stock <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={minStock}
                  onChange={(e) => setMinStock(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="0.00"
                  required
                />
                <p className="text-xs text-gray-500 mt-1">Alert threshold for low stock warnings</p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowAddForm(false);
                  }}
                  className="flex-1 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg font-semibold hover:from-orange-600 hover:to-amber-700 transition-all shadow-md hover:shadow-lg"
                >
                  {editingIngredient ? 'Update' : 'Add'} Ingredient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedIngredients.map((ingredient) => {
          const status = getStockStatus(ingredient.stock, ingredient.minStock);
          const percentage = Math.min((ingredient.stock / ingredient.minStock) * 100, 100);

          const statusConfig = {
            critical: {
              bg: 'bg-red-50',
              border: 'border-red-200',
              text: 'text-red-800',
              badge: 'bg-red-500',
              badgeText: 'CRITICAL',
              icon: AlertTriangle,
              iconColor: 'text-red-600',
              progressBg: 'bg-red-500',
            },
            low: {
              bg: 'bg-yellow-50',
              border: 'border-yellow-200',
              text: 'text-yellow-800',
              badge: 'bg-yellow-500',
              badgeText: 'LOW',
              icon: AlertTriangle,
              iconColor: 'text-yellow-600',
              progressBg: 'bg-yellow-500',
            },
            good: {
              bg: 'bg-white',
              border: 'border-gray-200',
              text: 'text-gray-800',
              badge: 'bg-green-500',
              badgeText: 'GOOD',
              icon: CheckCircle,
              iconColor: 'text-green-600',
              progressBg: 'bg-green-500',
            },
          };

          const config = statusConfig[status];
          const Icon = config.icon;

          return (
            <div
              key={ingredient.id}
              className={`${config.bg} border ${config.border} rounded-xl p-5 shadow-md hover:shadow-lg transition-shadow`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 flex-1">
                  <Package className={config.iconColor} size={20} />
                  <h3 className={`font-bold text-lg ${config.text}`}>{ingredient.name}</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`${config.badge} text-white text-xs font-bold px-2 py-1 rounded`}>
                    {config.badgeText}
                  </span>
                  <button
                    onClick={() => handleEdit(ingredient)}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(ingredient.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {/* Stock Info */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Current Stock:</span>
                  <span className={`font-bold ${config.text}`}>
                    {ingredient.stock.toFixed(2)} {ingredient.unit}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Cost/Unit:</span>
                  <span className="font-medium text-gray-800">
                    ₱{(ingredient.cost || 0).toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Minimum Stock:</span>
                  <span className="font-semibold text-gray-700">
                    {ingredient.minStock} {ingredient.unit}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Stock Level</span>
                  <span>{percentage.toFixed(0)}%</span>
                </div>
                <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`${config.progressBg} h-full transition-all duration-500 rounded-full`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
          <p className="text-sm text-gray-600 mb-1">Well Stocked</p>
          <p className="text-2xl font-bold text-gray-800">
            {ingredients.filter(i => getStockStatus(i.stock, i.minStock) === 'good').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-600 mb-1">Low Stock</p>
          <p className="text-2xl font-bold text-gray-800">
            {ingredients.filter(i => getStockStatus(i.stock, i.minStock) === 'low').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-red-500">
          <p className="text-sm text-gray-600 mb-1">Critical</p>
          <p className="text-2xl font-bold text-gray-800">
            {ingredients.filter(i => getStockStatus(i.stock, i.minStock) === 'critical').length}
          </p>
        </div>
      </div>
    </div>
  );
};
