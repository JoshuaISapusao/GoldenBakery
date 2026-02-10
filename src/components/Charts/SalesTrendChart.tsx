import React from 'react';
import { Sale } from '../../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface SalesTrendChartProps {
    sales: Sale[];
}

export const SalesTrendChart: React.FC<SalesTrendChartProps> = ({ sales }) => {
    // Get last 30 days
    const last30Days = Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return date.toISOString().split('T')[0];
    });

    // Aggregate sales by date
    const salesByDate: { [key: string]: { revenue: number; quantity: number } } = {};
    last30Days.forEach(date => {
        salesByDate[date] = { revenue: 0, quantity: 0 };
    });

    sales.forEach(sale => {
        const date = sale.date;
        if (salesByDate[date] !== undefined) {
            salesByDate[date].revenue += sale.totalPrice;
            salesByDate[date].quantity += sale.quantity;
        }
    });

    // Convert to chart data
    const chartData = last30Days.map(date => ({
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        revenue: salesByDate[date].revenue,
        quantity: salesByDate[date].quantity,
    }));

    return (
        <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                    dataKey="date"
                    stroke="#666"
                    tick={{ fontSize: 12 }}
                    interval={4}
                />
                <YAxis yAxisId="left" stroke="#666" />
                <YAxis yAxisId="right" orientation="right" stroke="#666" />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                    }}
                />
                <Legend />
                <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="#f97316"
                    strokeWidth={2}
                    name="Revenue (₱)"
                    dot={{ fill: '#f97316' }}
                />
                <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="quantity"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Units Sold"
                    dot={{ fill: '#3b82f6' }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
};
