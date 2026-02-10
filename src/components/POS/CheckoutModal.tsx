import React from 'react';
import { CartItem, Ingredient } from '../../types';
import { X, CheckCircle, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../../utils/analytics';

interface CheckoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    cart: CartItem[];
    ingredients: Ingredient[];
    onConfirm: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
    isOpen,
    onClose,
    cart,
    ingredients,
    onConfirm,
}) => {
    if (!isOpen) return null;

    // Calculate required ingredients
    const requiredIngredients: { [key: string]: number } = {};
    cart.forEach((item) => {
        Object.entries(item.bread.recipe).forEach(([ingredientName, amount]) => {
            requiredIngredients[ingredientName] =
                (requiredIngredients[ingredientName] || 0) + amount * item.quantity;
        });
    });

    // Check availability
    const insufficientIngredients: string[] = [];
    Object.entries(requiredIngredients).forEach(([name, required]) => {
        const ingredient = ingredients.find((i) => i.name === name);
        if (!ingredient || ingredient.stock < required) {
            insufficientIngredients.push(name);
        }
    });

    const canCheckout = insufficientIngredients.length === 0;
    const total = cart.reduce((sum, item) => sum + item.bread.price * item.quantity, 0);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">Checkout Confirmation</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X size={24} className="text-gray-600" />
                    </button>
                </div>

                <div className="p-6">
                    {/* Order Summary */}
                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-800 mb-3">Order Summary</h3>
                        <div className="space-y-2">
                            {cart.map((item) => (
                                <div key={item.bread.id} className="flex justify-between text-sm">
                                    <span className="text-gray-600">
                                        {item.bread.name} x {item.quantity}
                                    </span>
                                    <span className="font-semibold text-gray-800">
                                        {formatCurrency(item.bread.price * item.quantity)}
                                    </span>
                                </div>
                            ))}
                            <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between font-bold text-lg">
                                <span>Total:</span>
                                <span className="text-orange-600">{formatCurrency(total)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Ingredient Requirements */}
                    <div className="mb-6">
                        <h3 className="font-semibold text-gray-800 mb-3">Ingredients to be Used</h3>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                            {Object.entries(requiredIngredients).map(([name, required]) => {
                                const ingredient = ingredients.find((i) => i.name === name);
                                const available = ingredient?.stock || 0;
                                const isInsufficient = available < required;

                                return (
                                    <div
                                        key={name}
                                        className={`flex justify-between text-sm p-2 rounded-lg ${isInsufficient ? 'bg-red-50' : 'bg-gray-50'
                                            }`}
                                    >
                                        <span className={isInsufficient ? 'text-red-700 font-medium' : 'text-gray-600'}>
                                            {name}
                                        </span>
                                        <span className={isInsufficient ? 'text-red-700 font-semibold' : 'text-gray-800'}>
                                            {required.toFixed(2)} {ingredient?.unit || ''}
                                            <span className="text-xs ml-1">
                                                (Available: {available.toFixed(2)})
                                            </span>
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Status Message */}
                    {!canCheckout && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
                            <div>
                                <p className="font-semibold text-red-800 mb-1">Insufficient Ingredients</p>
                                <p className="text-sm text-red-700">
                                    The following ingredients are insufficient: {insufficientIngredients.join(', ')}
                                </p>
                            </div>
                        </div>
                    )}

                    {canCheckout && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                            <div>
                                <p className="font-semibold text-green-800">Ready to Checkout</p>
                                <p className="text-sm text-green-700">All ingredients are available for this order.</p>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={onConfirm}
                            disabled={!canCheckout}
                            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${canCheckout
                                    ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white hover:from-orange-600 hover:to-amber-700 shadow-md hover:shadow-lg'
                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                }`}
                        >
                            Confirm Sale
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
