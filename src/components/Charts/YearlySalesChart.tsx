import React from 'react';
import { Sale } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface YearlySalesChartProps {
    sales: Sale[];
}

export const YearlySalesChart: React.FC<YearlySalesChartProps> = ({ sales }) => {
    const currentYear = new Date().getFullYear();

    // Filter sales for current year
    const yearSales = sales.filter(sale => {
        const saleDate = new Date(sale.timestamp);
        return saleDate.getFullYear() === currentYear;
    });

    // Aggregate sales by bread type
    const salesByBread: { [key: string]: number } = {};
    yearSales.forEach(sale => {
        salesByBread[sale.breadName] = (salesByBread[sale.breadName] || 0) + sale.quantity;
    });

    // Convert to chart data
    const chartData = Object.entries(salesByBread).map(([name, quantity]) => ({
        name,
        sales: quantity,
    }));

    if (chartData.length === 0) {
        return (
            <div className="flex items-center justify-center h-64 text-gray-500">
                No sales data available for {currentYear}
            </div>
        );
    }

    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                    }}
                />
                <Legend />
                <Bar dataKey="sales" fill="#f97316" name="Units Sold" radius={[8, 8, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
};
