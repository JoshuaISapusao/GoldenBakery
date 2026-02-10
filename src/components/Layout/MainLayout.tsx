import React from 'react';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
    currentPage: string;
    onNavigate: (page: string) => void;
    children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ currentPage, onNavigate, children }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100">
            <Sidebar currentPage={currentPage} onNavigate={onNavigate} />

            {/* Main Content */}
            <div className="lg:ml-64 min-h-screen">
                <main className="p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">
                    {children}
                </main>
            </div>
        </div>
    );
};
