import { Ingredient, Sale } from '../types';

const STORAGE_KEYS = {
    INGREDIENTS: 'bakery_ingredients',
    SALES: 'bakery_sales',
    AUTH_USER: 'bakery_auth_user',
    CART: 'bakery_cart',
} as const;

export const storage = {
    // Ingredients
    getIngredients: (): Ingredient[] => {
        const data = localStorage.getItem(STORAGE_KEYS.INGREDIENTS);
        return data ? JSON.parse(data) : [];
    },

    setIngredients: (ingredients: Ingredient[]): void => {
        localStorage.setItem(STORAGE_KEYS.INGREDIENTS, JSON.stringify(ingredients));
    },

    // Sales
    getSales: (): Sale[] => {
        const data = localStorage.getItem(STORAGE_KEYS.SALES);
        return data ? JSON.parse(data) : [];
    },

    setSales: (sales: Sale[]): void => {
        localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
    },

    addSale: (sale: Sale): void => {
        const sales = storage.getSales();
        storage.setSales([sale, ...sales]);
    },

    // Auth
    getAuthUser: () => {
        const data = localStorage.getItem(STORAGE_KEYS.AUTH_USER);
        return data ? JSON.parse(data) : null;
    },

    setAuthUser: (user: any): void => {
        localStorage.setItem(STORAGE_KEYS.AUTH_USER, JSON.stringify(user));
    },

    clearAuthUser: (): void => {
        localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    },

    // Cart
    getCart: () => {
        const data = localStorage.getItem(STORAGE_KEYS.CART);
        return data ? JSON.parse(data) : [];
    },

    setCart: (cart: any[]): void => {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    },

    clearCart: (): void => {
        localStorage.removeItem(STORAGE_KEYS.CART);
    },

    // Clear all data
    clearAll: (): void => {
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    },
};
