import React from 'react';
import { Bread } from '../../types';
import { Plus, Cookie, Croissant, Cake, Wheat, Coffee } from 'lucide-react';
import { formatCurrency } from '../../utils/analytics';

interface ProductCardProps {
    bread: Bread;
    onAddToCart: (bread: Bread) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ bread, onAddToCart }) => {
    const [isAdding, setIsAdding] = React.useState(false);

    const handleAdd = () => {
        setIsAdding(true);
        onAddToCart(bread);
        setTimeout(() => setIsAdding(false), 300);
    };

    const getIcon = () => {
        switch (bread.category?.toLowerCase()) {
            case 'pastry':
                return Croissant;
            case 'cake':
                return Cake;
            case 'cookie':
                return Cookie;
            case 'beverage':
            case 'coffee':
                return Coffee;
            case 'bread':
            default:
                return Wheat;
        }
    };

    const Icon = getIcon();

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
            {/* Image Placeholder */}
            <div className="h-48 bg-gradient-to-br from-amber-50 to-brand/20 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all" />
                <Icon className="text-brand/40 group-hover:scale-110 transition-transform duration-500" size={80} strokeWidth={1.5} />

                {/* Stock Badge */}
                <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold shadow-sm ${(bread.stock || 0) > 10
                    ? 'bg-green-100 text-green-700'
                    : (bread.stock || 0) > 0
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                    Stock: {bread.stock || 0}
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-gray-800 text-lg truncate flex-1" title={bread.name}>{bread.name}</h3>
                    {bread.category && (
                        <span className="text-[10px] uppercase font-bold tracking-wider text-brand/80 bg-brand/10 px-2 py-1 rounded-full ml-2">
                            {bread.category}
                        </span>
                    )}
                </div>

                <div className="space-y-1 mb-3">
                    <p className="text-2xl font-black text-brand">{formatCurrency(bread.price)}</p>
                    {(bread.dateMade || bread.expirationDate) && (
                        <div className="text-[10px] text-gray-500 font-medium">
                            {bread.dateMade && (
                                <p>Made: {new Date(bread.dateMade).toLocaleDateString()}</p>
                            )}
                            {bread.expirationDate && (
                                <p className={new Date(bread.expirationDate) < new Date() ? 'text-red-500 font-bold' : ''}>
                                    Exp: {new Date(bread.expirationDate).toLocaleDateString()}
                                </p>
                            )}
                        </div>
                    )}
                </div>

                <button
                    onClick={handleAdd}
                    disabled={isAdding || (bread.stock || 0) <= 0}
                    className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${(bread.stock || 0) <= 0
                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        : isAdding
                            ? 'bg-green-500 text-white shadow-lg shadow-green-200 scale-95'
                            : 'bg-brand text-white hover:brightness-110 shadow-lg shadow-brand/20 hover:shadow-brand/30'
                        }`}
                >
                    {(bread.stock || 0) <= 0 ? (
                        <span>Out of Stock</span>
                    ) : (
                        <>
                            <Plus size={20} className={isAdding ? 'animate-spin' : ''} />
                            <span>{isAdding ? 'Added' : 'Add to Cart'}</span>
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};
