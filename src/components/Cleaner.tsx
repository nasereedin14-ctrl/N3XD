import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ShieldAlert, CheckCircle2, Loader2, Sparkles, Terminal, Info } from 'lucide-react';
import { CLEANING_TOOLS } from '../constants';

export default function Cleaner() {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'ready' | 'cleaning' | 'done'>('idle');
  const [progress, setProgress] = useState(0);

  const startScan = () => {
    setStatus('scanning');
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setStatus('ready');
      }
    }, 30);
  };

  const startClean = () => {
    setStatus('cleaning');
    setTimeout(() => {
      setStatus('done');
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in zoom-in-95 duration-500">
      <header className="text-center space-y-4">
        <div className="inline-flex w-16 h-16 bg-slate-900 border border-slate-800 rounded-3xl items-center justify-center text-sky-400 mb-2 shadow-[0_0_20px_rgba(14,165,233,0.1)]">
          <Trash2 className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-bold text-white">أدوات تنظيف النظام الذكية</h2>
        <p className="text-slate-400 px-6">مجموعة متكاملة لإبقاء جهازك نظيفاً ومنظماً وبأفضل حالة.</p>
      </header>

      <div className="glass-card p-10 text-center relative overflow-hidden bg-slate-900/40 border-slate-800">
        <AnimatePresence mode="wait">
          {status === 'idle' && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="py-8 relative">
                <Trash2 className="w-20 h-20 text-slate-800 mx-auto" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 w-32 h-32 border-2 border-dashed border-sky-500/20 rounded-full mx-auto -top-0"
                />
              </div>
              <button onClick={startScan} className="btn-primary px-12 py-4 text-lg w-full md:w-auto mx-auto translate-y-0 hover:-translate-y-1">
                فحص النظام بالكامل
              </button>
            </motion.div>
          )}

          {status === 'scanning' && (
            <motion.div 
              key="scanning"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="relative w-32 h-32 mx-auto">
                <Loader2 className="w-full h-full text-sky-500 animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center font-bold text-sky-400 text-xl">
                  {progress}%
                </div>
              </div>
              <div className="space-y-2">
                <p className="font-bold text-slate-100 italic">جاري فحص المجلدات المؤقتة وسجلات النظام...</p>
                <div className="h-2 w-64 mx-auto bg-slate-950 border border-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.6)]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          )}

          {status === 'ready' && (
            <motion.div 
              key="ready"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="flex flex-col items-center gap-2">
                <ShieldAlert className="w-16 h-16 text-orange-400 animate-pulse" />
                <h3 className="text-3xl font-bold text-white">4.2GB بحاجة للتنظيف!</h3>
                <p className="text-slate-400 text-lg">يمكننا تحسين أداء القرص الآن.</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-right group hover:border-sky-500/30 transition-colors">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1 tracking-widest">Temporary Junk</p>
                  <p className="font-bold text-slate-200 text-xl">2.1 GB</p>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-right group hover:border-sky-500/30 transition-colors">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1 tracking-widest">System Cache</p>
                  <p className="font-bold text-slate-200 text-xl">1.4 GB</p>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-right group hover:border-sky-500/30 transition-colors">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1 tracking-widest">Old Log Files</p>
                  <p className="font-bold text-slate-200 text-xl">0.7 GB</p>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-right group hover:border-sky-500/30 transition-colors">
                  <p className="text-[10px] text-slate-500 font-bold uppercase mb-1 tracking-widest">Startup Optimized</p>
                  <p className="font-bold text-sky-400 text-xl">Ready</p>
                </div>
              </div>

              <button onClick={startClean} className="btn-primary w-full max-w-md mx-auto bg-orange-500 hover:bg-orange-400 text-slate-950 py-5 text-xl shadow-[0_0_40px_rgba(249,115,22,0.3)]">
                تنظيف شامل وفوري
              </button>
            </motion.div>
          )}

          {status === 'cleaning' && (
            <motion.div 
              key="cleaning"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="space-y-8 py-4"
            >
              <div className="relative">
                <Sparkles className="w-20 h-20 text-sky-400 mx-auto animate-pulse" />
                <motion.div 
                   animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                   transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                   className="absolute inset-0 border-4 border-slate-800 border-t-sky-500 rounded-full"
                />
              </div>
              <div className="space-y-2">
                <p className="font-bold text-sky-400 text-2xl tracking-tight">جاري تنظيف الملفات...</p>
                <p className="text-slate-500 font-mono text-sm">Deleting temp records... [OK]</p>
              </div>
            </motion.div>
          )}

          {status === 'done' && (
            <motion.div 
              key="done"
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              className="space-y-8"
            >
              <div className="w-24 h-24 bg-green-500 text-slate-950 rounded-full flex items-center justify-center mx-auto shadow-[0_0_40px_rgba(34,197,94,0.4)]">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="space-y-3">
                <h3 className="text-3xl font-black text-white">تمت العملية بنجاح!</h3>
                <p className="text-slate-400 text-lg leading-relaxed">تم توفير <b>4.2GB</b> من مساحة القرص. <br/> ستشعر باستجابة أسرع للنظام الآن.</p>
              </div>
              <button onClick={() => setStatus('idle')} className="btn-secondary px-8 py-3 mx-auto">
                إنهاء والعودة
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
        {CLEANING_TOOLS.map((tool, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={tool.id} 
            className="p-6 bg-slate-900/60 border border-slate-800 rounded-3xl group hover:border-slate-600 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center shrink-0 border border-slate-700 group-hover:bg-sky-500/10 transition-colors">
                <Terminal className="w-6 h-6 text-sky-400" />
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-bold text-slate-100 text-lg leading-none">{tool.title}</p>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-950 text-slate-500 border border-slate-800 uppercase tracking-widest">
                      {tool.category}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{tool.description}</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-xl border border-slate-800 group-hover:border-sky-500/20 transition-colors">
                  <Info className="w-4 h-4 text-sky-600" />
                  <code className="text-[11px] font-mono text-sky-300 italic">{tool.action}</code>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
