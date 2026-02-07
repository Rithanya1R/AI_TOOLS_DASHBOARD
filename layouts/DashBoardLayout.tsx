'use client';

import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import { Category } from '@/types';

interface DashboardLayoutProps {
  children: React.ReactNode;
  selectedCategory: Category | 'All';
  onSelectCategory: (category: Category | 'All') => void;
}

export default function DashboardLayout({
  children,
  selectedCategory,
  onSelectCategory,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex">
        <Sidebar 
          selectedCategory={selectedCategory} 
          onSelectCategory={onSelectCategory}
        />
        <main className="flex-1 p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}