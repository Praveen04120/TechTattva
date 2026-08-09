import React, { useState } from 'react';
import { 
  LayoutDashboard, Calendar, Handshake, Camera, Briefcase, 
  Mail, Edit3, Shield, ExternalLink, RefreshCw
} from 'lucide-react';
import { StorageService } from '../data/storage';
import logoImg from '../assets/logo.png';

interface AdminLayoutProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  onExitAdmin: () => void;
  unreadMessagesCount: number;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  currentTab,
  setCurrentTab,
  onExitAdmin,
  unreadMessagesCount,
  children
}) => {
  const [resetSuccess, setResetSuccess] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'events', label: 'Events Management', icon: Calendar },
    { id: 'partners', label: 'Partners Management', icon: Handshake },
    { id: 'gallery', label: 'Gallery Management', icon: Camera },
    { id: 'opportunities', label: 'Opportunities', icon: Briefcase },
    { id: 'messages', label: 'Contact Messages', icon: Mail, badge: unreadMessagesCount },
    { id: 'content', label: 'Website Content', icon: Edit3 },
  ];

  const handleResetData = () => {
    if (window.confirm('Reset all website content, events, partners, and gallery back to default seed data?')) {
      StorageService.resetAll();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Top Admin Header */}
      <header className="bg-[#0B1B3A] text-white border-b border-slate-800 px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="TechTattva Admin Logo"
            className="w-8 h-8 object-contain rounded-lg shadow-sm"
          />
          <div>
            <span className="font-extrabold font-heading text-lg tracking-tight text-white flex items-center gap-1.5">
              Tech<span className="text-cyan-400">Tattva</span>
              <span className="px-2 py-0.5 text-[10px] uppercase font-bold rounded-md bg-purple-600 text-white ml-2">
                Admin Portal
              </span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleResetData}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
            title="Reset storage to initial seed mock data"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${resetSuccess ? 'text-emerald-400 animate-spin' : ''}`} />
            <span>{resetSuccess ? 'Data Reset!' : 'Reset Seed Data'}</span>
          </button>

          <button
            onClick={onExitAdmin}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white transition-colors shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Public Site</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-slate-900 text-slate-300 border-r border-slate-800 p-4 shrink-0">
          <div className="mb-4 px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700/60">
            <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Logged in as</span>
            <span className="text-xs font-bold text-white flex items-center gap-1 mt-0.5">
              <Shield className="w-3.5 h-3.5 text-purple-400" />
              Community Administrator
            </span>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md font-bold'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-red-500 text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Admin Content Body */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};
