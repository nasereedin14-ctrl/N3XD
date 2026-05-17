/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Optimizer from './components/Optimizer';
import Cleaner from './components/Cleaner';
import AppsInstaller from './components/AppsInstaller';
import { motion, AnimatePresence } from 'motion/react';

type Tab = 'dashboard' | 'optimizer' | 'cleaner' | 'apps';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'optimizer': return <Optimizer />;
      case 'cleaner': return <Cleaner />;
      case 'apps': return <AppsInstaller />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans selection:bg-sky-500 selection:text-slate-950 overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-between px-8 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-white capitalize">N3XD {activeTab}</h2>
            <span className="px-2 py-0.5 bg-slate-800 rounded text-[10px] text-slate-400 border border-slate-700">v2.4.0</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-sky-500 shadow-[0_0_8px_rgba(14,165,233,0.5)]"></div>
              <span className="text-xs text-slate-300">CPU: 12%</span>
            </div>
            <div className="hidden md:flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.5)]"></div>
              <span className="text-xs text-slate-300">RAM: 4.2GB</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-12 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-7xl mx-auto pb-20"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="h-10 bg-slate-900/80 px-8 flex items-center justify-between text-[11px] text-slate-500 border-t border-slate-800 shrink-0">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span> SSD Health: 98%</span>
            <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span> GPU Temp: 42°C</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400 font-bold uppercase tracking-widest">Designed by N3XD</span>
          </div>
        </footer>
      </div>

      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-sky-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-400/5 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}

