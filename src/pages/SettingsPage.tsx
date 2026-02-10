import React from 'react';
import { storage } from '../utils/localStorage';
import { Settings as SettingsIcon, Trash2, RefreshCw } from 'lucide-react';

export const SettingsPage: React.FC = () => {
    const handleClearAllData = () => {
        if (window.confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
            storage.clearAll();
            window.location.reload();
        }
    };

    const handleResetIngredients = () => {
        if (window.confirm('Reset ingredient stock to initial values?')) {
            const { initialIngredients } = require('../data/initialData');
            storage.setIngredients(initialIngredients);
            window.location.reload();
        }
    };

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Settings</h1>
                <p className="text-gray-600">Manage system configuration and data</p>
            </div>

            {/* Settings Sections */}
            <div className="space-y-6">
                {/* Business Information */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <SettingsIcon className="text-orange-600" />
                        Business Information
                    </h2>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Business Name</label>
                            <input
                                type="text"
                                value="Golden Bakery"
                                readOnly
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                            <input
                                type="text"
                                value="Philippine Peso (₱)"
                                readOnly
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-600"
                            />
                        </div>
                    </div>
                </div>

                {/* Data Management */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Trash2 className="text-red-600" />
                        Data Management
                    </h2>
                    <div className="space-y-4">
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <p className="text-sm text-yellow-800 mb-3">
                                <strong>Warning:</strong> These actions will affect your stored data. Please use with caution.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={handleResetIngredients}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                            >
                                <RefreshCw size={20} />
                                Reset Ingredient Stock
                            </button>
                            <button
                                onClick={handleClearAllData}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                            >
                                <Trash2 size={20} />
                                Clear All Data
                            </button>
                        </div>
                    </div>
                </div>

                {/* System Information */}
                <div className="bg-white rounded-xl shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">System Information</h2>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-gray-600">Version:</span>
                            <span className="font-semibold text-gray-800">1.0.0</span>
                        </div>
                        <div className="flex justify-between py-2 border-b border-gray-100">
                            <span className="text-gray-600">Data Storage:</span>
                            <span className="font-semibold text-gray-800">LocalStorage</span>
                        </div>
                        <div className="flex justify-between py-2">
                            <span className="text-gray-600">Last Updated:</span>
                            <span className="font-semibold text-gray-800">2026</span>
                        </div>
                    </div>
                </div>

                {/* About */}
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl shadow-md p-6 border border-orange-200">
                    <h2 className="text-xl font-bold text-gray-800 mb-3">About Golden Bakery System</h2>
                    <p className="text-gray-700 mb-4">
                        A comprehensive bakery management system designed to streamline operations, track inventory,
                        manage sales, and provide insightful analytics for your bakery business.
                    </p>
                    <p className="text-sm text-gray-600">
                        © 2026 Golden Bakery Management System. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};
