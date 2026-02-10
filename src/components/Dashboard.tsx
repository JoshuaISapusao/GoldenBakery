import React from 'react';
import { Ingredient, Sale } from '../types';
import { calculateAnalytics, formatCurrency, formatDate } from '../utils/analytics';
import { YearlySalesChart } from './Charts/YearlySalesChart';
import { SalesTrendChart } from './Charts/SalesTrendChart';
import { TrendingUp, DollarSign, ShoppingCart, AlertTriangle, Award } from 'lucide-react';

interface DashboardProps {
  ingredients: Ingredient[];
  sales: Sale[];
}

export const Dashboard: React.FC<DashboardProps> = ({ ingredients, sales }) => {
  const analytics = calculateAnalytics(sales, ingredients);
  const lowStockItems = ingredients.filter(i => i.stock <= i.minStock);
  const recentSales = sales.slice(0, 5);

  const summaryCards = [
    {
      title: 'Today\'s Sales',
      value: analytics.totalSalesToday,
      subtitle: `Revenue: ${formatCurrency(analytics.revenueToday)}`,
      icon: ShoppingCart,
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Monthly Sales',
      value: analytics.totalSalesMonth,
      subtitle: `Revenue: ${formatCurrency(analytics.revenueMonth)}`,
      icon: TrendingUp,
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Yearly Revenue',
      value: formatCurrency(analytics.revenueYear),
      subtitle: `${analytics.totalSalesYear} units sold`,
      icon: DollarSign,
      color: 'from-brand to-amber-500',
    },
    {
      title: 'Low Stock Items',
      value: analytics.lowStockCount,
      subtitle: 'Needs restocking',
      icon: AlertTriangle,
      color: 'from-red-500 to-red-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your bakery operations</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} shadow-sm`}>
                  <Icon className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-gray-500 text-sm font-medium mb-1 tracking-wide uppercase">{card.title}</h3>
              <p className="text-3xl font-bold text-gray-800 mb-1 tracking-tight">{card.value}</p>
              <p className="text-xs text-gray-400 font-medium">{card.subtitle}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Yearly Sales Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-brand rounded-full"></span>
            Sales by Product (This Year)
          </h2>
          <YearlySalesChart sales={sales} />
        </div>

        {/* Sales Trend Chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-brand rounded-full"></span>
            Sales Trend (Last 30 Days)
          </h2>
          <SalesTrendChart sales={sales} />
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Selling Products */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Award className="text-brand" size={24} />
            Top Products
          </h2>
          {analytics.topSellingBreads.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <p className="text-gray-400 text-sm">No sales data yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {analytics.topSellingBreads.map((bread, index) => (
                <div key={index} className="flex items-center gap-4 group cursor-default">
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm transition-transform group-hover:scale-110 ${index === 0 ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'}`}>
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800 truncate group-hover:text-brand transition-colors">{bread.name}</p>
                    <p className="text-xs text-gray-500 font-medium">
                      {bread.quantity} units • <span className="text-brand">{formatCurrency(bread.revenue)}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Recent Sales</h2>
          {recentSales.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <p className="text-gray-400 text-sm">No transactions yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {recentSales.map((sale) => (
                <div key={sale.id} className="border-b border-gray-50 pb-3 last:border-0 hover:bg-gray-50 p-2 rounded-lg transition-colors -mx-2">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-semibold text-gray-800 text-sm">{sale.breadName}</p>
                    <p className="font-bold text-brand text-sm">{formatCurrency(sale.totalPrice)}</p>
                  </div>
                  <p className="text-xs text-gray-400 font-medium">
                    Qty: {sale.quantity} • {formatDate(sale.timestamp)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <AlertTriangle className="text-red-600" size={24} />
            Low Stock Alerts
          </h2>
          {lowStockItems.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-green-600 font-semibold">All Good! ✓</p>
              <p className="text-sm text-gray-500 mt-1">All ingredients are well stocked</p>
            </div>
          ) : (
            <div className="space-y-3">
              {lowStockItems.map((item) => {
                const percentage = (item.stock / item.minStock) * 100;
                const isCritical = percentage <= 50;
                return (
                  <div key={item.id} className={`p-3 rounded-lg ${isCritical ? 'bg-red-50' : 'bg-yellow-50'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <p className={`font-semibold text-sm ${isCritical ? 'text-red-800' : 'text-yellow-800'}`}>
                        {item.name}
                      </p>
                      <span className={`text-xs font-bold ${isCritical ? 'text-red-600' : 'text-yellow-600'}`}>
                        {isCritical ? 'CRITICAL' : 'LOW'}
                      </span>
                    </div>
                    <p className={`text-xs ${isCritical ? 'text-red-700' : 'text-yellow-700'}`}>
                      Current: {item.stock.toFixed(2)} {item.unit} (Min: {item.minStock} {item.unit})
                    </p>
                    <div className="mt-2 bg-white bg-opacity-50 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full ${isCritical ? 'bg-red-500' : 'bg-yellow-500'}`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
