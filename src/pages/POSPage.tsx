import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Bread, Ingredient, Sale } from '../types';
import { ProductCard } from '../components/POS/ProductCard';
import { Cart } from '../components/POS/Cart';
import { CheckoutModal } from '../components/POS/CheckoutModal';
import { storage } from '../utils/localStorage';

interface POSPageProps {
    breads: Bread[];
    ingredients: Ingredient[];
    onSale: (updatedIngredients: Ingredient[], sale: Sale, updatedProducts: Bread[]) => void;
}

export const POSPage: React.FC<POSPageProps> = ({ breads, ingredients, onSale }) => {
    const { cart, addToCart, updateQuantity, removeFromCart, clearCart, getTotal } = useCart();
    const [showCheckout, setShowCheckout] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const [deductedIngredients, setDeductedIngredients] = useState<{ [key: string]: number } | null>(null);

    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Bread', 'Pastry', 'Cookie', 'Cake'];

    const filteredBreads = selectedCategory === 'All'
        ? breads
        : breads.filter(bread => bread.category === selectedCategory);

    const handleCheckout = () => {
        setShowCheckout(true);
    };

    const handleConfirmSale = () => {
        // Calculate required ingredients
        const requiredIngredients: { [key: string]: number } = {};
        cart.forEach((item) => {
            Object.entries(item.bread.recipe).forEach(([ingredientName, amount]) => {
                requiredIngredients[ingredientName] =
                    (requiredIngredients[ingredientName] || 0) + amount * item.quantity;
            });
        });

        // Deduct ingredients
        const updatedIngredients = ingredients.map((ingredient) => {
            const required = requiredIngredients[ingredient.name] || 0;
            return {
                ...ingredient,
                stock: ingredient.stock - required,
            };
        });

        // Deduct Product Stock
        const updatedProducts = breads.map(product => {
            const cartItem = cart.find(item => item.bread.id === product.id);
            if (cartItem) {
                return {
                    ...product,
                    stock: Math.max(0, (product.stock || 0) - cartItem.quantity)
                };
            }
            return product;
        });

        // Create sales records for each item
        cart.forEach((item) => {
            const sale: Sale = {
                id: Date.now().toString() + Math.random(),
                breadId: item.bread.id,
                breadName: item.bread.name,
                quantity: item.quantity,
                totalPrice: item.bread.price * item.quantity,
                timestamp: Date.now(),
                date: new Date().toISOString().split('T')[0],
                ingredientsUsed: Object.fromEntries(
                    Object.entries(item.bread.recipe).map(([name, amount]) => [
                        name,
                        amount * item.quantity,
                    ])
                ),
            };
            storage.addSale(sale);
        });

        // Update ingredients in storage
        storage.setIngredients(updatedIngredients);
        // Note: Products storage update handled in App.tsx via onSale callback

        // Notify parent component
        const totalSale: Sale = {
            id: Date.now().toString(),
            breadId: 'multiple',
            breadName: cart.map(item => `${item.bread.name} (${item.quantity})`).join(', '),
            quantity: cart.reduce((sum, item) => sum + item.quantity, 0),
            totalPrice: getTotal(),
            timestamp: Date.now(),
            date: new Date().toISOString().split('T')[0],
            ingredientsUsed: requiredIngredients,
        };
        onSale(updatedIngredients, totalSale, updatedProducts);

        // Clear cart and close modal
        clearCart();
        setShowCheckout(false);
        setDeductedIngredients(requiredIngredients);
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setDeductedIngredients(null);
        }, 5000);
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Point of Sale</h1>
                <p className="text-gray-600">Select products and manage sales transactions</p>
            </div>

            {/* Success Message */}
            {showSuccess && (
                <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300 shadow-sm">
                    <div className="bg-green-500 text-white rounded-full p-1 mt-0.5">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="font-bold text-green-800 text-lg">Sale Completed!</h4>
                        <p className="text-green-700 text-sm mb-2">Inventory has been automatically updated.</p>

                        {deductedIngredients && Object.keys(deductedIngredients).length > 0 && (
                            <div className="bg-white/60 rounded-lg p-2 text-xs text-green-900 border border-green-100">
                                <p className="font-semibold mb-1 uppercase tracking-wider opacity-70">Deducted Ingredients:</p>
                                <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                                    {Object.entries(deductedIngredients).map(([name, amount]) => {
                                        const unit = ingredients.find(i => i.name === name)?.unit || '';
                                        return (
                                            <li key={name} className="flex justify-between">
                                                <span>{name}</span>
                                                <span className="font-mono font-bold">-{amount.toFixed(3)} {unit}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Products Grid */}
                <div className="lg:col-span-2">
                    {/* Category Tabs */}
                    <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-gray-200">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${selectedCategory === cat
                                    ? 'bg-brand text-white shadow-lg shadow-brand/30 scale-105'
                                    : 'bg-white text-gray-500 hover:bg-gray-50 border border-gray-100'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                        {filteredBreads.map((bread) => (
                            <ProductCard key={bread.id} bread={bread} onAddToCart={addToCart} />
                        ))}
                    </div>
                </div>

                {/* Cart */}
                <div className="lg:col-span-1">
                    <Cart
                        cart={cart}
                        onUpdateQuantity={updateQuantity}
                        onRemoveItem={removeFromCart}
                        onCheckout={handleCheckout}
                        onClearCart={clearCart}
                        total={getTotal()}
                    />
                </div>
            </div>

            {/* Checkout Modal */}
            <CheckoutModal
                isOpen={showCheckout}
                onClose={() => setShowCheckout(false)}
                cart={cart}
                ingredients={ingredients}
                onConfirm={handleConfirmSale}
            />
        </div>
    );
};
