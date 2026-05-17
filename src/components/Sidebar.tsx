import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Settings2, 
  Trash2, 
  Download, 
  ShieldCheck, 
  X, 
  Menu 
} from 'lucide-react';
import { useState } from 'react';

type Tab = 'dashboard' | 'optimizer' | 'cleaner' | 'apps';

export default function Sidebar({ activeTab, onTabChange }: { activeTab: Tab, onTabChange: (tab: Tab) => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
    { id: 'optimizer', label: 'تحسين النظام', icon: Settings2 },
    { id: 'cleaner', label: 'تنظيف الجهاز', icon: Trash2 },
    { id: 'apps', label: 'تثبيت البرامج', icon: Download },
  ] as const;

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-slate-900 rounded-lg shadow-lg border border-slate-800"
      >
        {isOpen ? <X className="w-6 h-6 text-sky-400" /> : <Menu className="w-6 h-6 text-sky-400" />}
      </button>

      <motion.aside 
        initial={false}
        animate={{ x: isOpen ? 0 : '100%', opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 right-0 z-40 w-64 bg-slate-900/50 backdrop-blur-xl border-l border-slate-800 p-6 lg:relative lg:translate-x-0"
      >
        <div className="flex items-center gap-3 mb-10 group cursor-default">
          <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.4)] group-hover:rotate-6 transition-transform">
            <span className="text-white font-black text-xl">N</span>
          </div>
          <div>
            <span className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-sky-100">
              N3XD
            </span>
          </div>
        </div>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 border ${
                  isActive 
                  ? 'bg-sky-500/10 text-sky-400 border-sky-500/20 shadow-[0_0_20px_rgba(14,165,233,0.05)]' 
                  : 'text-slate-400 hover:bg-slate-800/50 border-transparent hover:text-slate-200'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-sky-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-8 right-6 left-6">
          <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/50 relative overflow-hidden">
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Engine Status</span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
            </div>
            <p className="text-sm font-medium text-sky-400">Pro Edition Active</p>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
