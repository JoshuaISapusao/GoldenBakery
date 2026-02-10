import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Bread } from '../types';
import { storage } from '../utils/localStorage';

interface CartContextType {
    cart: CartItem[];
    addToCart: (bread: Bread) => void;
    removeFromCart: (breadId: string) => void;
    updateQuantity: (breadId: string, quantity: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);

    useEffect(() => {
        const savedCart = storage.getCart();
        if (savedCart) {
            setCart(savedCart);
        }
    }, []);

    useEffect(() => {
        storage.setCart(cart);
    }, [cart]);

    const addToCart = (bread: Bread) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.bread.id === bread.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.bread.id === bread.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { bread, quantity: 1 }];
        });
    };

    const removeFromCart = (breadId: string) => {
        setCart(prevCart => prevCart.filter(item => item.bread.id !== breadId));
    };

    const updateQuantity = (breadId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(breadId);
            return;
        }
        setCart(prevCart =>
            prevCart.map(item =>
                item.bread.id === breadId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setCart([]);
        storage.clearCart();
    };

    const getTotal = () => {
        return cart.reduce((sum, item) => sum + item.bread.price * item.quantity, 0);
    };

    const getItemCount = () => {
        return cart.reduce((sum, item) => sum + item.quantity, 0);
    };

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getTotal,
                getItemCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
