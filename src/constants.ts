export interface AppItem {
  id: string;
  name: string;
  category: 'Gaming' | 'Work' | 'Utility' | 'Browsers' | 'Drivers';
  description: string;
  wingetId: string;
  icon: string;
}

export interface OptimizationStep {
  id: string;
  title: string;
  description: string;
  action: string;
  category: 'Performance' | 'Privacy' | 'Visuals';
}

export interface CleaningTool {
  id: string;
  title: string;
  description: string;
  action: string;
  category: 'Disk' | 'System' | 'Browser';
}

export const ESSENTIAL_APPS: AppItem[] = [
  {
    id: 'steam',
    name: 'Steam',
    category: 'Gaming',
    description: 'The ultimate gaming platform.',
    wingetId: 'Valve.Steam',
    icon: 'Gamepad2'
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'Gaming',
    description: 'Chat for gamers.',
    wingetId: 'Discord.Discord',
    icon: 'MessageSquare'
  },
  {
    id: 'chrome',
    name: 'Chrome',
    category: 'Browsers',
    description: 'Fast and secure browser.',
    wingetId: 'Google.Chrome',
    icon: 'Chrome'
  },
  {
    id: 'nvidia',
    name: 'NVIDIA GeForce Experience',
    category: 'Drivers',
    description: 'Update drivers and optimize settings.',
    wingetId: 'Nvidia.GeForceExperience',
    icon: 'Cpu'
  },
  {
    id: 'vlc',
    name: 'VLC Media Player',
    category: 'Utility',
    description: 'Play almost any media file.',
    wingetId: 'VideoLAN.VLC',
    icon: 'Play'
  },
  {
    id: 'spotify',
    name: 'Spotify',
    category: 'Work',
    description: 'Music for everyone.',
    wingetId: 'Spotify.Spotify',
    icon: 'Music'
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Work',
    description: 'Powerful code editor.',
    wingetId: 'Microsoft.VisualStudioCode',
    icon: 'Code2'
  }
];

export const CLEANING_TOOLS: CleaningTool[] = [
  {
    id: 'temp-files',
    title: 'تنظيف الملفات المؤقتة',
    description: 'حذف ملفات النظام المؤقتة التي لا حاجة لها.',
    action: 'Run: %temp% & temp',
    category: 'System'
  },
  {
    id: 'prefetch-cache',
    title: 'تنظيف الذاكرة المخبأة (Prefetch)',
    description: 'إزالة سجلات التشغيل القديمة لتسريع الاستجابة.',
    action: 'Run: prefetch',
    category: 'System'
  },
  {
    id: 'disk-defrag',
    title: 'إلغاء تجزئة القرص',
    description: 'ترتيب البيانات على القرص لتحسين سرعة القراءة (للـ HDD).',
    action: 'Defragment and Optimize Drives',
    category: 'Disk'
  },
  {
    id: 'startup-apps',
    title: 'تحسين بدء التشغيل',
    description: 'إيقاف البرامج غير الضرورية التي تعمل عند تشغيل الجهاز.',
    action: 'Task Manager > Startup',
    category: 'System'
  }
];

export const OPTIMIZATIONS: OptimizationStep[] = [
  {
    id: 'game-mode',
    title: 'تفعيل وضع الألعاب (Game Mode)',
    description: 'يحسن أداء النظام أثناء اللعب عبر تخصيص موارد أكبر للعبة.',
    action: 'Settings > Gaming > Game Mode',
    category: 'Performance'
  },
  {
    id: 'power-plan',
    title: 'خطة الطاقة: الأداء الأقصى',
    description: 'تفعيل خطة Ultimate Performance المخفية لأداء مستقر.',
    action: 'Control Panel > Power Options',
    category: 'Performance'
  },
  {
    id: 'graphics-settings',
    title: 'تسريع الأجهزة (Hardware GPU)',
    description: 'تقليل تأخير الإدخال (Input Lag) عبر المعالجة المباشرة.',
    action: 'Settings > Display > Graphics',
    category: 'Performance'
  },
  {
    id: 'visual-effects',
    title: 'تحسين التأثيرات المرئية',
    description: 'تقليل الحركات والظلال لتوفير موارد النظام للواجهة.',
    action: 'Performance Options > Adjust for best performance',
    category: 'Performance'
  },
  {
    id: 'sys-maint',
    title: 'صيانة النظام التقائية',
    description: 'تأكد من قيام ويندوز بالمهام الأساسية بانتظام.',
    action: 'Control Panel > Security and Maintenance',
    category: 'Performance'
  },
  {
    id: 'privacy',
    title: 'إيقاف تطبيقات الخلفية',
    description: 'منع البرامج غير المستخدمة من استهلاك الرام في الخفاء.',
    action: 'Settings > Privacy > Background Apps',
    category: 'Privacy'
  }
];
