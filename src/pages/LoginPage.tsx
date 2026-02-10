import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogIn } from 'lucide-react';

export const LoginPage: React.FC = () => {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        setTimeout(() => {
            const success = login(username, password);
            if (!success) setError('Invalid username or password');
            setLoading(false);
        }, 500);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#ecb243]/20 via-orange-50 to-[#ecb243]/10 flex items-center justify-center p-4">
            <div className="w-full max-w-sm md:max-w-md">
                {/* Logo */}
                <div className="flex flex-col items-center">
                    <img
                        src="/images/logo.png"
                        alt="Golden Bakery Logo"
                        className="w-58 h-58 object-contain"
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            e.currentTarget.parentElement!.innerHTML =
                                '<span class="text-2xl font-bold text-brand">GB</span>';
                        }}
                    />
                </div>
                {/* Glassmorphic Card */}
                <div className="bg-white/60 backdrop-blur-md rounded-3xl shadow-xl p-8 border border-white/50">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                        Welcome Back
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                                Username
                            </label>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Enter your username"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand/50 transition bg-white/50"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand/50 transition bg-white/50"
                            />
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-gradient-to-r from-brand to-amber-500 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition disabled:opacity-50 shadow-lg shadow-brand/20"
                        >
                            {loading ? 'Logging in...' : <>
                                <LogIn size={20} /> Login
                            </>}
                        </button>
                    </form>

                    {/* Demo Credentials */}
                    <div className="mt-6 pt-4 border-t border-gray-200">
                        <p className="text-xs text-gray-500 text-center mb-2">
                            Demo Accounts (Click to auto-fill)
                        </p>
                        <div className="space-y-2 text-xs">
                            <button
                                type="button"
                                onClick={() => { setUsername('admin'); setPassword('admin123'); }}
                                className="w-full bg-white/50 hover:bg-white p-3 rounded-xl text-left border border-gray-200 transition group"
                            >
                                <p className="font-semibold text-gray-700 group-hover:text-brand transition-colors">Admin</p>
                                <p className="text-gray-600">Username: <span className="font-mono">admin</span></p>
                                <p className="text-gray-600">Password: <span className="font-mono">admin123</span></p>
                            </button>
                            <button
                                type="button"
                                onClick={() => { setUsername('cashier'); setPassword('cashier123'); }}
                                className="w-full bg-white/50 hover:bg-white p-3 rounded-xl text-left border border-gray-200 transition group"
                            >
                                <p className="font-semibold text-gray-700 group-hover:text-brand transition-colors">Cashier</p>
                                <p className="text-gray-600">Username: <span className="font-mono">cashier</span></p>
                                <p className="text-gray-600">Password: <span className="font-mono">cashier123</span></p>
                            </button>
                        </div>
                    </div>
                </div>

                <p className="text-center text-gray-600 text-sm mt-6">
                    © 2026 Golden Bakery. All rights reserved.
                </p>
            </div>
        </div>
    );
};
