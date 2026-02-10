import React from 'react';
import { CartItem } from '../../types';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../../utils/analytics';

interface CartProps {
    cart: CartItem[];
    onUpdateQuantity: (breadId: string, quantity: number) => void;
    onRemoveItem: (breadId: string) => void;
    onCheckout: () => void;
    onClearCart: () => void;
    total: number;
}

export const Cart: React.FC<CartProps> = ({
    cart,
    onUpdateQuantity,
    onRemoveItem,
    onCheckout,
    onClearCart,
    total,
}) => {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 p-6 sticky top-6 border border-gray-100 h-[calc(100vh-2rem)] flex flex-col">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <div className="p-2 bg-brand/10 rounded-lg">
                        <ShoppingBag className="text-brand" />
                    </div>
                    Current Order
                </h2>
                {cart.length > 0 && (
                    <button
                        onClick={onClearCart}
                        className="text-sm text-red-500 hover:text-red-700 font-medium px-3 py-1 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        Clear All
                    </button>
                )}
            </div>

            {cart.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                        <ShoppingBag className="text-gray-300" size={40} />
                    </div>
                    <p className="text-gray-500 font-medium text-lg">Your cart is empty</p>
                    <p className="text-sm text-gray-400 mt-2">Add items to start an order</p>
                </div>
            ) : (
                <>
                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto space-y-3 -mx-2 px-2">
                        {cart.map((item) => (
                            <div
                                key={item.bread.id}
                                className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100 group"
                            >
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-bold text-gray-800 truncate text-sm">{item.bread.name}</h3>
                                    <p className="text-brand font-bold">
                                        {formatCurrency(item.bread.price)}
                                    </p>
                                </div>

                                {/* Quantity Controls */}
                                <div className="flex items-center gap-1 bg-gray-50 rounded-lg p-1 border border-gray-100">
                                    <button
                                        onClick={() => onUpdateQuantity(item.bread.id, item.quantity - 1)}
                                        className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all text-gray-500 hover:text-gray-800"
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span className="w-6 text-center font-bold text-gray-800 text-sm">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => onUpdateQuantity(item.bread.id, item.quantity + 1)}
                                        className="p-1.5 hover:bg-white hover:shadow-sm rounded-md transition-all text-gray-500 hover:text-gray-800"
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>

                                {/* Remove Button */}
                                <button
                                    onClick={() => onRemoveItem(item.bread.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="mt-auto pt-6 border-t border-gray-100 bg-white">
                        <div className="space-y-2 mb-6">
                            <div className="flex justify-between text-gray-500 text-sm">
                                <span>Subtotal</span>
                                <span>{formatCurrency(total)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500 text-sm">
                                <span>Items</span>
                                <span>{itemCount}</span>
                            </div>
                            <div className="flex justify-between text-2xl font-bold text-gray-800 pt-2">
                                <span>Total</span>
                                <span className="text-brand">{formatCurrency(total)}</span>
                            </div>
                        </div>

                        {/* Checkout Button */}
                        <button
                            onClick={onCheckout}
                            className="w-full py-4 bg-gradient-to-r from-brand to-amber-500 text-white rounded-xl font-bold text-lg hover:brightness-110 transition-all shadow-lg shadow-brand/30 active:scale-[0.98]"
                        >
                            Checkout
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};
