import React, { useState } from 'react';
import { Sale } from '../types';
import { formatCurrency, formatDate } from '../utils/analytics';
import { FileText, Filter } from 'lucide-react';

interface ReportsPageProps {
    sales: Sale[];
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ sales }) => {
    const [filter, setFilter] = useState<'all' | 'today' | 'week' | 'month' | 'year'>('all');

    const getFilteredSales = () => {
        const now = new Date();
        const today = now.toISOString().split('T')[0];

        switch (filter) {
            case 'today':
                return sales.filter(s => s.date === today);
            case 'week': {
                const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                return sales.filter(s => new Date(s.timestamp) >= weekAgo);
            }
            case 'month': {
                const currentMonth = now.getMonth();
                const currentYear = now.getFullYear();
                return sales.filter(s => {
                    const saleDate = new Date(s.timestamp);
                    return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
                });
            }
            case 'year': {
                const currentYear = now.getFullYear();
                return sales.filter(s => new Date(s.timestamp).getFullYear() === currentYear);
            }
            default:
                return sales;
        }
    };

    const filteredSales = getFilteredSales();
    const totalRevenue = filteredSales.reduce((sum, s) => sum + s.totalPrice, 0);
    const totalQuantity = filteredSales.reduce((sum, s) => sum + s.quantity, 0);

    // Sales by bread
    const salesByBread: { [key: string]: { quantity: number; revenue: number } } = {};
    filteredSales.forEach(sale => {
        if (!salesByBread[sale.breadName]) {
            salesByBread[sale.breadName] = { quantity: 0, revenue: 0 };
        }
        salesByBread[sale.breadName].quantity += sale.quantity;
        salesByBread[sale.breadName].revenue += sale.totalPrice;
    });

    return (
        <div>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Sales Reports</h1>
                <p className="text-gray-600">Detailed sales analytics and transaction history</p>
            </div>

            {/* Filter Buttons */}
            <div className="bg-white rounded-xl shadow-md p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                    <Filter size={20} className="text-gray-600" />
                    <span className="font-semibold text-gray-800">Filter by:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {[
                        { id: 'all', label: 'All Time' },
                        { id: 'today', label: 'Today' },
                        { id: 'week', label: 'Last 7 Days' },
                        { id: 'month', label: 'This Month' },
                        { id: 'year', label: 'This Year' },
                    ].map((btn) => (
                        <button
                            key={btn.id}
                            onClick={() => setFilter(btn.id as any)}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === btn.id
                                ? 'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-md'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl shadow-md p-6">
                    <p className="text-sm text-gray-600 mb-1">Total Transactions</p>
                    <p className="text-3xl font-bold text-gray-800">{filteredSales.length}</p>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6">
                    <p className="text-sm text-gray-600 mb-1">Total Units Sold</p>
                    <p className="text-3xl font-bold text-gray-800">{totalQuantity}</p>
                </div>
                <div className="bg-white rounded-xl shadow-md p-6">
                    <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                    <p className="text-3xl font-bold text-orange-600">{formatCurrency(totalRevenue)}</p>
                </div>
            </div>

            {/* Sales by Product */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Sales by Product</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-200">
                                <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-700">Quantity</th>
                                <th className="text-right py-3 px-4 font-semibold text-gray-700">Revenue</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Object.entries(salesByBread)
                                .sort((a, b) => b[1].revenue - a[1].revenue)
                                .map(([name, data]) => (
                                    <tr key={name} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium text-gray-800">{name}</td>
                                        <td className="py-3 px-4 text-right text-gray-700">{data.quantity}</td>
                                        <td className="py-3 px-4 text-right font-semibold text-orange-600">
                                            {formatCurrency(data.revenue)}
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Transaction History */}
            <div className="bg-white rounded-xl shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <FileText className="text-orange-600" />
                    Transaction History
                </h2>
                {filteredSales.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No transactions found for this period</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date & Time</th>
                                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Product</th>
                                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Quantity</th>
                                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredSales.map((sale) => (
                                    <tr key={sale.id} className="border-b border-gray-100 hover:bg-gray-50">
                                        <td className="py-3 px-4 text-sm text-gray-600">{formatDate(sale.timestamp)}</td>
                                        <td className="py-3 px-4 font-medium text-gray-800">{sale.breadName}</td>
                                        <td className="py-3 px-4 text-right text-gray-700">{sale.quantity}</td>
                                        <td className="py-3 px-4 text-right font-semibold text-orange-600">
                                            {formatCurrency(sale.totalPrice)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};
