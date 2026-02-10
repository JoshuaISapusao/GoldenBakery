import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { storage } from '../utils/localStorage';

interface AuthContextType {
    user: User | null;
    login: (username: string, password: string) => boolean;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

// Mock users for demo
const DEMO_USERS = [
    { id: '1', username: 'admin', password: 'admin123', name: 'Admin User', role: 'Administrator' },
    { id: '2', username: 'cashier', password: 'cashier123', name: 'Cashier User', role: 'Cashier' },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        // Check if user is already logged in
        const savedUser = storage.getAuthUser();
        if (savedUser) {
            setUser(savedUser);
        }
    }, []);

    const login = (username: string, password: string): boolean => {
        console.log('Login attempt:', { username, password });
        console.log('Available users:', DEMO_USERS);

        const foundUser = DEMO_USERS.find(
            u => u.username === username && u.password === password
        );

        console.log('Found user:', foundUser);

        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            storage.setAuthUser(userWithoutPassword);
            console.log('Login successful, user set:', userWithoutPassword);
            return true;
        }
        console.log('Login failed - no matching user found');
        return false;
    };

    const logout = () => {
        setUser(null);
        storage.clearAuthUser();
        storage.clearCart();
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};
