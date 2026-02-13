
import React from 'react';
import { MENU_ITEMS } from '../constants';
import { View } from '../types';
import { LogOut, Sun } from 'lucide-react';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <aside className="w-64 luxury-gradient h-screen fixed left-0 top-0 text-white flex flex-col z-50">
      <div className="p-8 flex items-center gap-3 border-b border-white/10">
        <div className="bg-white/20 p-2 rounded-lg">
          <Sun className="text-yellow-400" fill="currentColor" size={24} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">LUMINA</h1>
          <p className="text-[10px] uppercase tracking-[0.2em] opacity-60">Resort & Spa</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        {MENU_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              currentView === item.id 
                ? 'bg-white text-[#0A2647] shadow-lg shadow-black/20 font-semibold' 
                : 'hover:bg-white/10 text-white/70 hover:text-white'
            }`}
          >
            <span className={`${currentView === item.id ? 'text-[#0A2647]' : 'text-white/40 group-hover:text-white'}`}>
              {item.icon}
            </span>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-white/10">
        <button className="flex items-center gap-4 px-4 py-3 w-full rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-colors">
          <LogOut size={20} />
          <span className="text-sm">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
