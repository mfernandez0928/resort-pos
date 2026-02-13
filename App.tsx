
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import OrderInterface from './components/OrderInterface';
import GuestProfile from './components/GuestProfile';
import { View } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case View.DASHBOARD:
        return <Dashboard />;
      case View.RESTAURANT:
      case View.SPA:
      case View.RETAIL:
      case View.ACTIVITIES:
        return <OrderInterface department={currentView} />;
      case View.GUESTS:
        return <GuestProfile />;
      case View.INVENTORY:
        return (
          <div className="flex items-center justify-center h-full text-gray-400 flex-col gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center animate-pulse">
               <span className="text-2xl">📦</span>
            </div>
            <p className="font-medium">Inventory Module Loading...</p>
          </div>
        );
      case View.REPORTS:
        return (
          <div className="flex items-center justify-center h-full text-gray-400 flex-col gap-4">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center animate-pulse">
               <span className="text-2xl">📊</span>
            </div>
            <p className="font-medium">Analytics Engine Synchronizing...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0A2647]">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="ml-64 min-h-screen flex flex-col">
        <Header />
        
        <div className="flex-1 relative">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
