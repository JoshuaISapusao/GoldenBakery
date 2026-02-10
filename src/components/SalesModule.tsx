import { useState } from 'react';
import { Bread, Ingredient, Sale } from '../types';
import { ShoppingCart, AlertCircle, CheckCircle } from 'lucide-react';

interface SalesModuleProps {
  breads: Bread[];
  ingredients: Ingredient[];
  onSale: (updatedIngredients: Ingredient[], sale: Sale) => void;
}

export function SalesModule({ breads, ingredients, onSale }: SalesModuleProps) {
  const [selectedBreadId, setSelectedBreadId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSale = () => {
    setMessage(null);

    if (!selectedBreadId) {
      setMessage({ type: 'error', text: 'Please select a bread product' });
      return;
    }

    if (quantity <= 0) {
      setMessage({ type: 'error', text: 'Quantity must be greater than 0' });
      return;
    }

    const selectedBread = breads.find((b) => b.id === selectedBreadId);
    if (!selectedBread) return;

    const insufficientIngredients: string[] = [];
    const updatedIngredients = [...ingredients];

    for (const [ingredientName, amountPerPiece] of Object.entries(
      selectedBread.recipe
    )) {
      const ingredient = updatedIngredients.find(
        (ing) => ing.name === ingredientName
      );

      if (!ingredient) {
        insufficientIngredients.push(`${ingredientName} (not found)`);
        continue;
      }

      const totalRequired = amountPerPiece * quantity;

      if (ingredient.stock < totalRequired) {
        insufficientIngredients.push(
          `${ingredientName} (need ${totalRequired.toFixed(2)} ${
            ingredient.unit
          }, have ${ingredient.stock.toFixed(2)} ${ingredient.unit})`
        );
      }
    }

    if (insufficientIngredients.length > 0) {
      setMessage({
        type: 'error',
        text: `Insufficient stock: ${insufficientIngredients.join(', ')}`,
      });
      return;
    }

    for (const [ingredientName, amountPerPiece] of Object.entries(
      selectedBread.recipe
    )) {
      const ingredient = updatedIngredients.find(
        (ing) => ing.name === ingredientName
      );

      if (ingredient) {
        const totalRequired = amountPerPiece * quantity;
        ingredient.stock -= totalRequired;
      }
    }

    const sale: Sale = {
      id: Date.now().toString(),
      breadName: selectedBread.name,
      quantity,
      totalPrice: selectedBread.price * quantity,
      timestamp: Date.now(),
    };

    onSale(updatedIngredients, sale);

    setMessage({
      type: 'success',
      text: `Successfully sold ${quantity} ${selectedBread.name}(s) for ₱${sale.totalPrice.toFixed(
        2
      )}`,
    });

    setSelectedBreadId('');
    setQuantity(1);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Sales Module</h2>

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Bread Product
            </label>
            <select
              value={selectedBreadId}
              onChange={(e) => setSelectedBreadId(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">-- Choose a bread --</option>
              {breads.map((bread) => (
                <option key={bread.id} value={bread.id}>
                  {bread.name} - ₱{bread.price.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {selectedBreadId && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-sm font-semibold text-gray-700 mb-2">
                Total Price:
              </h4>
              <p className="text-2xl font-bold text-green-600">
                ₱
                {(
                  (breads.find((b) => b.id === selectedBreadId)?.price || 0) *
                  quantity
                ).toFixed(2)}
              </p>
            </div>
          )}

          <button
            onClick={handleSale}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center"
          >
            <ShoppingCart className="mr-2" size={20} />
            Process Sale
          </button>

          {message && (
            <div
              className={`p-4 rounded-lg flex items-start ${
                message.type === 'success'
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              {message.type === 'success' ? (
                <CheckCircle className="text-green-500 mr-3 flex-shrink-0" size={20} />
              ) : (
                <AlertCircle className="text-red-500 mr-3 flex-shrink-0" size={20} />
              )}
              <p
                className={`text-sm ${
                  message.type === 'success' ? 'text-green-800' : 'text-red-800'
                }`}
              >
                {message.text}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
