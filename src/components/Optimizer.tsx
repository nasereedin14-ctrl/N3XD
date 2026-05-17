import { OPTIMIZATIONS } from '../constants';
import { Sparkles, Info, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

export default function Optimizer() {
  const [applied, setApplied] = useState<string[]>([]);

  const handleApply = (id: string) => {
    if (!applied.includes(id)) {
      setApplied([...applied, id]);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header>
        <h2 className="text-3xl font-bold text-white mb-2">تحسين النظام والألعاب</h2>
        <p className="text-slate-400">تعديلات قوية للحصول على أفضل عدد إطارات (FPS) وأقل تأخير.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {OPTIMIZATIONS.map((opt, i) => (
          <motion.div
            initial={{ opacity: 0, x: i % 2 === 0 ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={opt.id}
            className="glass-card p-6 flex flex-col justify-between border-slate-800/80 hover:border-slate-700 transition-colors"
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center shrink-0 border border-slate-700 shadow-inner">
                <Sparkles className="w-6 h-6 text-sky-400" />
              </div>
              <div>
                <h4 className="font-bold text-slate-100 mb-2">{opt.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{opt.description}</p>
                <div className="mt-4 flex items-center gap-2 bg-slate-950 p-2 rounded-lg border border-slate-800">
                  <Info className="w-4 h-4 text-sky-500" />
                  <span className="text-xs font-mono text-sky-200/70">{opt.action}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-6 border-t border-slate-800">
              <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest border ${
                opt.category === 'Performance' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : 'bg-sky-500/10 text-sky-400 border-sky-500/20'
              }`}>
                {opt.category}
              </span>
              
              <button 
                onClick={() => handleApply(opt.id)}
                disabled={applied.includes(opt.id)}
                className={`flex items-center gap-2 text-sm font-bold transition-all ${
                  applied.includes(opt.id) 
                  ? 'text-green-500 bg-green-500/10 px-3 py-1.5 rounded-lg border border-green-500/20' 
                  : 'text-sky-400 hover:text-sky-300'
                }`}
              >
                {applied.includes(opt.id) ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    تم التطبيق
                  </>
                ) : (
                  'تطبيق التعديل'
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500 opacity-5 rounded-full -mt-32 -mr-32 blur-3xl" />
        <h3 className="text-2xl font-bold mb-6 relative z-10">تحسينات إضافية</h3>
        <ul className="space-y-4 relative z-10">
          {[
            'تأكد من تحديث نظام الويندوز لآخر إصدار.',
            'قم بتحميل آخر تعريفات كرت الشاشة من الموقع الرسمي.',
            'استخدم كيبل Ethernet بدلاً من Wi-Fi لتقليل الـ Ping.'
          ].map((text, i) => (
            <li key={i} className="flex items-start gap-3 text-slate-300 group">
              <div className="w-6 h-6 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center shrink-0 text-sky-400 font-bold text-xs group-hover:bg-sky-500 group-hover:text-slate-950 transition-colors">
                {i + 1}
              </div>
              <p className="group-hover:text-slate-100 transition-colors">{text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
