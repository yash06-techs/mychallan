
import React from 'react';
import PrimaryNavigation from '../ui/PrimaryNavigation';
import Footer from './Footer';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-white dark:bg-gray-700 font-sans text-text-primary flex flex-col">
            <PrimaryNavigation />
            <main className="pt-20 flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
