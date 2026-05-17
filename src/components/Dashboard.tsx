import { motion } from 'motion/react';
import { Shield, Zap, Cpu, HardDrive, ArrowRight } from 'lucide-react';

export default function Dashboard() {
  const stats = [
    { label: 'حالة النظام', value: 'مثالي', icon: Shield, color: 'text-green-500', bg: 'bg-green-500/10' },
    { label: 'سرعة الإقلاع', value: '12.4s', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { label: 'استهلاك CPU', value: '14%', icon: Cpu, color: 'text-sky-500', bg: 'bg-sky-500/10' },
    { label: 'مساحة القرص', value: 'Free 240GB', icon: HardDrive, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2 leading-tight">تطبيق <span className="text-sky-400">N3XD</span> الشامل</h2>
          <p className="text-slate-400 text-lg">تحكم كامل بجهازك، أداء أسرع، وتنظيف عميق بضغطة زر.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className="glass-card p-6 flex flex-col gap-4 border-slate-800/50 bg-slate-900/30"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center shadow-lg`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider mb-1">{stat.label}</p>
              <p className="text-xl font-bold text-white">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass-card p-8 bg-linear-to-br from-slate-900 to-slate-950 border-slate-800 rounded-3xl flex flex-col justify-between min-h-[320px]">
          <div>
            <h3 className="text-4xl font-bold text-white mb-4">جاهز لتحسين الأداء؟</h3>
            <p className="text-slate-400 max-w-md text-lg leading-relaxed">
              قم بتشغيل تعديلات N3XD التلقائية لتعطيل القياس عن بعد وتقليل تأخر الإدخال ومسح كاش النظام.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 items-center mt-8">
            <button className="btn-primary px-10 py-5 text-lg">
              بدء التحسين الآن
            </button>
            <div className="text-sm text-slate-500">
              آخر فحص: <span className="text-slate-300">منذ 3 أيام</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 glass-card p-8 bg-slate-900 border-slate-800 rounded-3xl">
          <h4 className="text-sm font-bold text-sky-400 uppercase tracking-widest mb-6">أوضاع الألعاب</h4>
          <div className="space-y-4">
            {[
              { label: 'Ultimate Power Plan', active: true },
              { label: 'Lower Latency Tweak', active: true },
              { label: 'Disable Game DVR', active: false },
            ].map((mode) => (
              <div key={mode.label} className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-sm font-medium">{mode.label}</span>
                <div className={`w-10 h-5 rounded-full relative transition-colors ${mode.active ? 'bg-sky-500' : 'bg-slate-800'}`}>
                  <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${mode.active ? 'right-1' : 'left-1 bg-slate-500'}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
