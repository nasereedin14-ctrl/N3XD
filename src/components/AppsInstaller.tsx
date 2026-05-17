import { useState } from 'react';
import { ESSENTIAL_APPS } from '../constants';
import { Check, Copy, Download, Search, Gamepad2, MessageSquare, Chrome, Cpu, Play, Music, Code2 } from 'lucide-react';
import { motion } from 'motion/react';

const iconMap: Record<string, any> = {
  Gamepad2,
  MessageSquare,
  Chrome,
  Cpu,
  Play,
  Music,
  Code2
};

export default function AppsInstaller() {
  const [selectedApps, setSelectedApps] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleApp = (id: string) => {
    setSelectedApps(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const filteredApps = ESSENTIAL_APPS.filter(app => 
    app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const wingetCommand = selectedApps.length > 0 
    ? `winget install ${selectedApps.map(id => ESSENTIAL_APPS.find(a => a.id === id)?.wingetId).join(' ')}`
    : '';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(wingetCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">تثبيت البرامج الأساسية</h2>
          <p className="text-slate-400">اختر البرامج التي تريدها واحصل على أمر التثبيت التلقائي.</p>
        </div>
        <div className="relative">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="ابحث عن برنامج..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl pr-10 pl-4 py-2 w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredApps.map((app) => {
          const Icon = iconMap[app.icon] || Download;
          const isSelected = selectedApps.includes(app.id);

          return (
            <button
              key={app.id}
              onClick={() => toggleApp(app.id)}
              className={`glass-card p-5 text-right transition-all duration-300 relative overflow-hidden group border-slate-800/80 ${
                isSelected ? 'ring-2 ring-sky-500 bg-sky-500/5' : 'hover:border-slate-600 hover:bg-slate-800/40'
              }`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all ${
                isSelected ? 'bg-sky-500 text-slate-950 shadow-[0_0_15px_rgba(14,165,233,0.3)]' : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
              }`}>
                <Icon className="w-6 h-6" />
              </div>
              
              <h4 className="font-bold text-slate-100 mb-1">{app.name}</h4>
              <p className="text-xs text-slate-500 line-clamp-1">{app.description}</p>
              
              <div className="mt-4 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                  {app.category}
                </span>
                {isSelected && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-5 h-5 bg-sky-500 rounded-full flex items-center justify-center text-slate-950"
                  >
                    <Check className="w-3 h-3" />
                  </motion.div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {selectedApps.length > 0 && (
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-14 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-4xl z-50 pointer-events-none"
        >
          <div className="bg-slate-900/90 backdrop-blur-2xl text-white rounded-2xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-center gap-6 border border-slate-800 pointer-events-auto">
            <div className="flex-1 space-y-2 w-full">
              <p className="text-xs font-bold text-sky-400 uppercase tracking-widest">أمر التثبيت (Terminal/PowerShell)</p>
              <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs overflow-x-auto whitespace-nowrap scrollbar-hide border border-slate-800 text-sky-200">
                {wingetCommand}
              </div>
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <button 
                onClick={copyToClipboard}
                className="flex-1 md:flex-none btn-primary h-12 px-8"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'تم النسخ' : 'نسخ الأمر'}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
