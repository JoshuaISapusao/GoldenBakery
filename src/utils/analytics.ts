import { Sale, AnalyticsData, Ingredient } from '../types';

export const calculateAnalytics = (sales: Sale[], ingredients: Ingredient[]): AnalyticsData => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Filter sales by time period
    const salesToday = sales.filter(s => s.date === today);
    const salesThisMonth = sales.filter(s => {
        const saleDate = new Date(s.timestamp);
        return saleDate.getMonth() === currentMonth && saleDate.getFullYear() === currentYear;
    });
    const salesThisYear = sales.filter(s => {
        const saleDate = new Date(s.timestamp);
        return saleDate.getFullYear() === currentYear;
    });

    // Calculate totals
    const totalSalesToday = salesToday.reduce((sum, s) => sum + s.quantity, 0);
    const totalSalesMonth = salesThisMonth.reduce((sum, s) => sum + s.quantity, 0);
    const totalSalesYear = salesThisYear.reduce((sum, s) => sum + s.quantity, 0);

    const revenueToday = salesToday.reduce((sum, s) => sum + s.totalPrice, 0);
    const revenueMonth = salesThisMonth.reduce((sum, s) => sum + s.totalPrice, 0);
    const revenueYear = salesThisYear.reduce((sum, s) => sum + s.totalPrice, 0);

    // Low stock count
    const lowStockCount = ingredients.filter(i => i.stock <= i.minStock).length;

    // Top selling breads
    const breadSales: { [key: string]: { quantity: number; revenue: number } } = {};
    sales.forEach(sale => {
        if (!breadSales[sale.breadName]) {
            breadSales[sale.breadName] = { quantity: 0, revenue: 0 };
        }
        breadSales[sale.breadName].quantity += sale.quantity;
        breadSales[sale.breadName].revenue += sale.totalPrice;
    });

    const topSellingBreads = Object.entries(breadSales)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 5);

    return {
        totalSalesToday,
        totalSalesMonth,
        totalSalesYear,
        revenueToday,
        revenueMonth,
        revenueYear,
        transactionCount: sales.length,
        lowStockCount,
        topSellingBreads,
    };
};

export const formatCurrency = (amount: number): string => {
    return `₱${amount.toFixed(2)}`;
};

export const formatDate = (timestamp: number): string => {
    return new Date(timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

export const getStockStatus = (current: number, min: number): 'critical' | 'low' | 'good' => {
    const percentage = (current / min) * 100;
    if (percentage <= 50) return 'critical';
    if (percentage <= 100) return 'low';
    return 'good';
};
