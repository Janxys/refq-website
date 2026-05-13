import React, { useState, useEffect, useRef } from 'react';
import { 
  Moon, Sun, Brain, Heart, BookOpen, Zap, Activity, 
  MessageCircle, ChevronDown, Menu, X, Send, Bot, User,
  Clock, BarChart3, Smile, TrendingUp, Globe, ArrowRight,
  Sparkles, Shield, Star, Coffee, Headphones, Lightbulb
} from 'lucide-react';

// ==================== TRANSLATIONS ====================
const translations = {
  en: {
    hero: {
      title: 'REFQ',
      subtitle: 'Your AI Student Psychology Assistant',
      description: 'Improve your sleep, focus, mental health, and academic performance with personalized AI coaching designed specifically for students.',
      startChat: 'Start Chat',
      learnMore: 'Learn More'
    },
    chat: {
      title: 'Talk to REFQ',
      placeholder: 'How are you feeling today?',
      send: 'Send',
      typing: 'REFQ is thinking...'
    },
    features: {
      title: 'How REFQ Helps You',
      sleep: 'Sleep Improvement',
      stress: 'Stress Management',
      focus: 'Study Focus',
      motivation: 'Motivation',
      anxiety: 'Anxiety Support',
      habits: 'Healthy Habits'
    },
    insights: {
      title: 'Science Behind Student Success',
      sleepGrades: 'How Sleep Affects Grades',
      stressMemory: 'Stress & Memory',
      mentalHealth: 'Mental Health Matters',
      routines: 'Power of Routines'
    },
    dashboard: {
      title: 'Your Personal Dashboard',
      mood: 'Mood Tracker',
      sleepTracker: 'Sleep Tracker',
      quote: 'Daily Motivation',
      timer: 'Study Timer',
      progress: 'Progress'
    },
    footer: {
      madeFor: 'Made with care for students worldwide',
      contact: 'Contact Us'
    }
  },
  ar: {
    hero: {
      title: 'رفق',
      subtitle: 'مساعدك الذكي لعلم نفس الطلاب',
      description: 'حسّن نومك وتركيزك وصحتك النفسية وأداءك الدراسي مع مدرب ذكاء اصطناعي مخصص للطلاب.',
      startChat: 'ابدأ المحادثة',
      learnMore: 'اعرف المزيد'
    },
    chat: {
      title: 'تحدث مع رفق',
      placeholder: 'كيف تشعر اليوم؟',
      send: 'إرسال',
      typing: 'رفق يفكر...'
    },
    features: {
      title: 'كيف يساعدك رفق',
      sleep: 'تحسين النوم',
      stress: 'إدارة التوتر',
      focus: 'التركيز الدراسي',
      motivation: 'التحفيز',
      anxiety: 'دعم القلق',
      habits: 'عادات صحية'
    },
    insights: {
      title: 'العلم وراء نجاح الطلاب',
      sleepGrades: 'كيف يؤثر النوم على الدرجات',
      stressMemory: 'التوتر والذاكرة',
      mentalHealth: 'الصحة النفسية مهمة',
      routines: 'قوة الروتين'
    },
    dashboard: {
      title: 'لوحة التحكم الشخصية',
      mood: 'تتبع المزاج',
      sleepTracker: 'تتبع النوم',
      quote: 'تحفيز يومي',
      timer: 'مؤقت الدراسة',
      progress: 'التقدم'
    },
    footer: {
      madeFor: 'مصنوع بعناية للطلاب حول العالم',
      contact: 'تواصل معنا'
    }
  }
};

// ==================== AI RESPONSES ====================
const aiResponses = {
  en: [
    {
      keywords: ['sleep', 'late', 'tired', 'insomnia', 'nap'],
      response: "Poor sleep can reduce memory, concentration, and motivation. Students who sleep less often struggle with focus during class and exams. Try sleeping earlier by reducing screen time before bed, avoiding caffeine at night, and creating a fixed sleep schedule."
    },
    {
      keywords: ['stress', 'anxious', 'worried', 'nervous', 'panic'],
      response: "Stress triggers cortisol, which can shrink your hippocampus — the brain region for memory. Try the 4-7-8 breathing technique: inhale for 4 seconds, hold for 7, exhale for 8. Even 5 minutes of mindfulness can lower cortisol levels significantly."
    },
    {
      keywords: ['focus', 'concentrate', 'distracted', 'attention', 'study'],
      response: "The Pomodoro Technique works wonders: study for 25 minutes, then take a 5-minute break. Your brain processes information better in focused bursts. Also, put your phone in another room — studies show even having it nearby reduces cognitive capacity."
    },
    {
      keywords: ['motivation', 'lazy', 'procrastinate', 'burnout', 'unmotivated'],
      response: "Motivation often follows action, not the other way around. Start with just 2 minutes of the task. Break large goals into tiny steps. Celebrate small wins — dopamine from small achievements fuels bigger ones. Remember: progress, not perfection."
    },
    {
      keywords: ['grade', 'exam', 'test', 'fail', 'score', 'gpa'],
      response: "Academic performance is deeply connected to sleep, nutrition, and emotional regulation. Students with consistent sleep schedules score 15% higher on average. Focus on understanding concepts rather than memorizing — spaced repetition beats cramming every time."
    },
    {
      keywords: ['habit', 'routine', 'schedule', 'discipline', 'consistent'],
      response: "Habits form through repetition and environmental cues. Stack new habits onto existing ones — e.g., review flashcards right after breakfast. Your brain loves patterns. After 21 days, a behavior becomes automatic. Start small and be patient with yourself."
    }
  ],
  ar: [
    {
      keywords: ['نوم', 'متأخر', 'تعب', 'أرق', 'قيلولة'],
      response: "النوم السيئ يقلل الذاكرة والتركيز والتحفيز. الطلاب الذين ينامون أقل يعانون من صعوبة في التركيز أثناء الحصص والامتحانات. حاول النوم مبكراً بتقليل وقت الشاشة قبل النوم، وتجنب الكافيين ليلاً، وإنشاء جدول نوم ثابت."
    },
    {
      keywords: ['توتر', 'قلق', 'عصبي', 'هلع'],
      response: "التوتر يحفز الكورتيزول، الذي يمكن أن يقلص الحصين — منطقة الدماغ المسؤولة عن الذاكرة. جرب تقنية التنفس 4-7-8: استنشق لمدة 4 ثوانٍ، احبس لـ 7، ازفر لـ 8. حتى 5 دقائق من التأمل يمكن أن تخفض مستويات الكورتيزول بشكل كبير."
    },
    {
      keywords: ['تركيز', 'تشتت', 'انتباه', 'دراسة', 'مذاكرة'],
      response: "تقنية بومودورو تعمل بشكل رائع: ادرس 25 دقيقة، ثم خذ استراحة 5 دقائق. دماغك يعالج المعلومات بشكل أفضل في فترات تركيز مكثفة. ضع هاتفك في غرفة أخرى — الدراسات تظهر أن مجرد وجوده بالقرب يقلل القدرة الإدراكية."
    },
    {
      keywords: ['تحفيز', 'كسل', 'مماطلة', 'إرهاق', 'إحباط'],
      response: "التحفيز غالباً ما يتبع الفعل، وليس العكس. ابدأ بـ دقيقتين فقط من المهمة. قسّم الأهداف الكبيرة إلى خطوات صغيرة. احتفل بالإنجازات الصغيرة — الدوبامين من الإنجازات الصغيرة يغذي الإنجازات الأكبر. تذكر: التقدم وليس الكمال."
    },
    {
      keywords: ['درجة', 'امتحان', 'اختبار', 'رسوب', 'معدل'],
      response: "الأداء الأكاديمي مرتبط بعمق بالنوم والتغذية وتنظيم العواطف. الطلاب ذوو جداول النوم المنتظمة يحصلون على درجات أعلى بنسبة 15% في المتوسط. ركّز على فهم المفاهيم بدلاً من الحفظ — التكرار المتباعد يتفوق على الحشو دائماً."
    },
    {
      keywords: ['عادة', 'روتين', 'جدول', 'انضباط', 'انتظام'],
      response: "تتشكل العادات من خلال التكرار والإشارات البيئية. أضف عادات جديدة إلى العادات الموجودة — مثلاً، راجع البطاقات التعليمية مباشرة بعد الإفطار. دماغك يحب الأنماط. بعد 21 يوماً، يصبح السلوك تلقائياً. ابدأ صغيراً وكن صبوراً مع نفسك."
    }
  ]
};

// ==================== COMPONENTS ====================

// Animated Background Particles
const ParticleBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
        ctx.fill();
      });

      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.6 }}
    />
  );
};

// Glass Card Component
const GlassCard = ({ children, className = '', hover = true }) => (
  <div 
    className={`
      backdrop-blur-xl bg-white/5 border border-white/10 
      rounded-2xl p-6 shadow-2xl
      ${hover ? 'hover:bg-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-indigo-500/10 hover:-translate-y-1' : ''}
      ${className}
    `}
  >
    {children}
  </div>
);

// Feature Card
const FeatureCard = ({ icon: Icon, title, description, color }) => (
  <GlassCard className="group">
    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
      <Icon className="w-7 h-7 text-white" />
    </div>
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </GlassCard>
);

// Insight Card
const InsightCard = ({ icon: Icon, title, content, stat, statLabel }) => (
  <GlassCard className="relative overflow-hidden">
    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/10 to-cyan-500/10 rounded-full blur-3xl -mr-16 -mt-16" />
    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-indigo-500/20 flex items-center justify-center">
          <Icon className="w-5 h-5 text-indigo-400" />
        </div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <p className="text-slate-400 mb-4 leading-relaxed">{content}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-cyan-400">{stat}</span>
        <span className="text-sm text-slate-500">{statLabel}</span>
      </div>
    </div>
  </GlassCard>
);

// Chat Message
const ChatMessage = ({ message, isAI, isTyping }) => (
  <div className={`flex gap-3 ${isAI ? '' : 'flex-row-reverse'}`}>
    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
      isAI 
        ? 'bg-gradient-to-br from-indigo-500 to-purple-500' 
        : 'bg-gradient-to-br from-cyan-500 to-blue-500'
    }`}>
      {isAI ? <Bot className="w-5 h-5 text-white" /> : <User className="w-5 h-5 text-white" />}
    </div>
    <div className={`max-w-[80%] rounded-2xl px-5 py-3 ${
      isAI 
        ? 'bg-white/10 border border-white/10 text-slate-200' 
        : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
    }`}>
      {isTyping ? (
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      ) : (
        <p className="leading-relaxed">{message}</p>
      )}
    </div>
  </div>
);

// Study Timer Component
const StudyTimer = () => {
  const [time, setTime] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work');

  useEffect(() => {
    let interval;
    if (isActive && time > 0) {
      interval = setInterval(() => setTime(t => t - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, time]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const reset = () => {
    setIsActive(false);
    setTime(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const toggleMode = () => {
    const newMode = mode === 'work' ? 'break' : 'work';
    setMode(newMode);
    setTime(newMode === 'work' ? 25 * 60 : 5 * 60);
    setIsActive(false);
  };

  const progress = mode === 'work' 
    ? ((25 * 60 - time) / (25 * 60)) * 100 
    : ((5 * 60 - time) / (5 * 60)) * 100;

  return (
    <div className="text-center">
      <div className="relative w-40 h-40 mx-auto mb-4">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="6" />
          <circle 
            cx="50" cy="50" r="45" fill="none" 
            stroke={mode === 'work' ? '#6366f1' : '#06b6d4'} 
            strokeWidth="6" 
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-bold text-white">{formatTime(time)}</span>
        </div>
      </div>
      <div className="flex justify-center gap-2 mb-3">
        <button 
          onClick={() => setIsActive(!isActive)}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
        >
          {isActive ? 'Pause' : 'Start'}
        </button>
        <button 
          onClick={reset}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
        >
          Reset
        </button>
      </div>
      <button 
        onClick={toggleMode}
        className="text-xs text-slate-400 hover:text-cyan-400 transition-colors"
      >
        Switch to {mode === 'work' ? 'Break' : 'Work'} Mode
      </button>
    </div>
  );
};

// Mood Tracker
const MoodTracker = () => {
  const [mood, setMood] = useState(null);
  const moods = [
    { emoji: '😊', label: 'Great', color: 'from-green-400 to-emerald-500' },
    { emoji: '🙂', label: 'Good', color: 'from-blue-400 to-cyan-500' },
    { emoji: '😐', label: 'Okay', color: 'from-yellow-400 to-orange-500' },
    { emoji: '😔', label: 'Low', color: 'from-orange-400 to-red-500' },
    { emoji: '😰', label: 'Stressed', color: 'from-red-400 to-rose-500' }
  ];

  return (
    <div>
      <p className="text-slate-400 text-sm mb-4 text-center">How are you feeling right now?</p>
      <div className="flex justify-center gap-3">
        {moods.map((m, i) => (
          <button
            key={i}
            onClick={() => setMood(i)}
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-all duration-300 ${
              mood === i 
                ? `bg-gradient-to-br ${m.color} scale-110 shadow-lg` 
                : 'bg-white/5 hover:bg-white/10 hover:scale-105'
            }`}
          >
            {m.emoji}
          </button>
        ))}
      </div>
      {mood !== null && (
        <p className="text-center mt-3 text-sm text-cyan-400 animate-pulse">
          Feeling {moods[mood].label} — REFQ is here for you 💙
        </p>
      )}
    </div>
  );
};

// Sleep Tracker Chart
const SleepTracker = () => {
  const data = [
    { day: 'Mon', hours: 6.5 },
    { day: 'Tue', hours: 7 },
    { day: 'Wed', hours: 5.5 },
    { day: 'Thu', hours: 8 },
    { day: 'Fri', hours: 7.5 },
    { day: 'Sat', hours: 9 },
    { day: 'Sun', hours: 7 }
  ];

  const maxHours = 10;

  return (
    <div>
      <div className="flex items-end justify-between h-32 gap-2 mb-2">
        {data.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full relative">
              <div 
                className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600/50 to-indigo-400/50 transition-all duration-500 hover:from-indigo-500 hover:to-cyan-400"
                style={{ height: `${(d.hours / maxHours) * 100}px` }}
              />
            </div>
            <span className="text-xs text-slate-500">{d.day}</span>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-xs text-slate-500">
        <span>Avg: 7.2 hrs</span>
        <span className="text-cyan-400">Goal: 8 hrs</span>
      </div>
    </div>
  );
};

// Progress Chart
const ProgressChart = () => {
  const categories = [
    { label: 'Sleep', value: 75, color: 'bg-indigo-500' },
    { label: 'Focus', value: 60, color: 'bg-cyan-500' },
    { label: 'Mood', value: 80, color: 'bg-purple-500' },
    { label: 'Study', value: 65, color: 'bg-emerald-500' }
  ];

  return (
    <div className="space-y-4">
      {categories.map((cat, i) => (
        <div key={i}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-400">{cat.label}</span>
            <span className="text-white font-medium">{cat.value}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div 
              className={`h-full rounded-full ${cat.color} transition-all duration-1000`}
              style={{ width: `${cat.value}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

// ==================== MAIN APP ====================
export default function REFQApp() {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const chatEndRef = useRef(null);
  const t = translations[lang];
  const isRTL = lang === 'ar';

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isTyping]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'chat', 'features', 'insights', 'dashboard'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getAIResponse = (message) => {
    const lowerMsg = message.toLowerCase();
    const responses = aiResponses[lang];

    for (const item of responses) {
      if (item.keywords.some(k => lowerMsg.includes(k))) {
        return item.response;
      }
    }

    return lang === 'en' 
      ? "I'm here to support you. Could you tell me more about what's on your mind? Whether it's sleep, stress, studying, or motivation — I'm listening. 💙"
      : "أنا هنا لدعمك. هل يمكنك إخباري المزيد عما يدور في ذهنك؟ سواء كان النوم أو التوتر أو الدراسة أو التحفيز — أنا أستمع. 💙";
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMsg = inputMessage.trim();
    setChatMessages(prev => [...prev, { text: userMsg, isAI: false }]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getAIResponse(userMsg);
      setIsTyping(false);
      setChatMessages(prev => [...prev, { text: response, isAI: true }]);
    }, 1500 + Math.random() * 1000);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'hero', label: lang === 'en' ? 'Home' : 'الرئيسية' },
    { id: 'chat', label: lang === 'en' ? 'Chat' : 'المحادثة' },
    { id: 'features', label: lang === 'en' ? 'Features' : 'المميزات' },
    { id: 'insights', label: lang === 'en' ? 'Insights' : 'رؤى' },
    { id: 'dashboard', label: lang === 'en' ? 'Dashboard' : 'لوحة التحكم' }
  ];

  const quotes = [
    { en: "Small steps every day lead to big achievements.", ar: "خطوات صغيرة كل يوم تؤدي إلى إنجازات كبيرة." },
    { en: "Your mental health is just as important as your grades.", ar: "صحتك النفسية مهمة بنفس قدر درجاتك." },
    { en: "Rest is not laziness — it's preparation.", ar: "الراحة ليست كسلاً — إنها استعداد." },
    { en: "You are capable of more than you know.", ar: "أنت قادر على أكثر مما تعلم." }
  ];
  const [quoteIndex] = useState(Math.floor(Math.random() * quotes.length));

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-slate-950' : 'bg-slate-100'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <ParticleBackground />

      {/* NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl ${darkMode ? 'bg-slate-950/80 border-b border-white/5' : 'bg-white/80 border-b border-slate-200'} transition-colors`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>REFQ</span>
            </div>

            <div className="hidden md:flex items-center gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : `${darkMode ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'}`}
              >
                <Globe className="w-5 h-5" />
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${darkMode ? 'hover:bg-white/10 text-slate-400 hover:text-white' : 'hover:bg-slate-200 text-slate-600 hover:text-slate-900'}`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-white/10 text-slate-400"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className={`md:hidden border-t ${darkMode ? 'border-white/5 bg-slate-950/95' : 'border-slate-200 bg-white/95'} backdrop-blur-xl`}>
            <div className="px-4 py-3 space-y-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`block w-full text-left px-4 py-2 rounded-lg text-sm font-medium ${
                    activeSection === item.id
                      ? 'bg-indigo-500/20 text-indigo-400'
                      : `${darkMode ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'}`
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[128px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-slate-300">{lang === 'en' ? 'AI-Powered Student Support' : 'دعم طلابي مدعوم بالذكاء الاصطناعي'}</span>
          </div>

          <h1 className="text-7xl md:text-9xl font-black mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {t.hero.title}
            </span>
          </h1>

          <h2 className={`text-2xl md:text-4xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {t.hero.subtitle}
          </h2>

          <p className={`text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            {t.hero.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => scrollTo('chat')}
              className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              {t.hero.startChat}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => scrollTo('features')}
              className={`px-8 py-4 rounded-2xl font-semibold text-lg border transition-all duration-300 hover:scale-105 flex items-center gap-2 ${
                darkMode ? 'border-white/20 text-white hover:bg-white/10' : 'border-slate-300 text-slate-700 hover:bg-slate-200/50'
              }`}
            >
              <ChevronDown className="w-5 h-5" />
              {t.hero.learnMore}
            </button>
          </div>

          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { value: '10K+', label: lang === 'en' ? 'Students Helped' : 'طالب تم مساعدته' },
              { value: '24/7', label: lang === 'en' ? 'AI Support' : 'دعم ذكاء اصطناعي' },
              { value: '2', label: lang === 'en' ? 'Languages' : 'لغات' },
              { value: '98%', label: lang === 'en' ? 'Satisfaction' : 'رضا' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-slate-500" />
        </div>
      </section>

      {/* CHAT SECTION */}
      <section id="chat" className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.chat.title}
            </h2>
            <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {lang === 'en' ? 'Ask anything about sleep, stress, studying, or motivation' : 'اسأل أي شيء عن النوم أو التوتر أو الدراسة أو التحفيز'}
            </p>
          </div>

          <GlassCard className="h-[600px] flex flex-col" hover={false}>
            <div className="flex items-center gap-3 pb-4 border-b border-white/10 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">REFQ</h3>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-slate-400">{lang === 'en' ? 'Online' : 'متصل'}</span>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="text-xs px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-400">AI</span>
                <span className="text-xs px-2 py-1 rounded-full bg-cyan-500/20 text-cyan-400">
                  {lang === 'en' ? 'English' : 'العربية'}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {chatMessages.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="w-10 h-10 text-indigo-400" />
                  </div>
                  <p className="text-slate-400 mb-2">
                    {lang === 'en' ? 'Start a conversation with REFQ' : 'ابدأ محادثة مع رفق'}
                  </p>
                  <p className="text-sm text-slate-600">
                    {lang === 'en' 
                      ? 'Try: "I sleep late every day and my grades are getting worse"' 
                      : 'جرب: "أنام متأخراً كل يوم ودرجاتي تزداد سوءاً"'}
                  </p>
                </div>
              )}

              {chatMessages.map((msg, i) => (
                <ChatMessage key={i} message={msg.text} isAI={msg.isAI} />
              ))}

              {isTyping && <ChatMessage message="" isAI={true} isTyping={true} />}

              <div ref={chatEndRef} />
            </div>

            <div className="pt-4 border-t border-white/10 mt-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={t.chat.placeholder}
                  className="flex-1 px-5 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  className="px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.features.title}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={Moon}
              title={t.features.sleep}
              description={lang === 'en' 
                ? 'Personalized sleep schedules and bedtime routines to improve memory consolidation and academic performance.'
                : 'جداول نوم مخصصة وروتينات وقت النوم لتحسين تثبيت الذاكرة والأداء الأكاديمي.'}
              color="from-indigo-500 to-blue-600"
            />
            <FeatureCard
              icon={Heart}
              title={t.features.stress}
              description={lang === 'en'
                ? 'Evidence-based stress management techniques including breathing exercises and mindfulness practices.'
                : 'تقنيات إدارة التوتر المبنية على الأدلة بما في ذلك تمارين التنفس وممارسات اليقظة الذهنية.'}
              color="from-rose-500 to-pink-600"
            />
            <FeatureCard
              icon={Brain}
              title={t.features.focus}
              description={lang === 'en'
                ? 'Focus-enhancing strategies using the Pomodoro technique, distraction elimination, and cognitive optimization.'
                : 'استراتيجيات تعزيز التركيز باستخدام تقنية بومودورو وإزالة التشتيت والتحسين الإدراكي.'}
              color="from-purple-500 to-indigo-600"
            />
            <FeatureCard
              icon={Zap}
              title={t.features.motivation}
              description={lang === 'en'
                ? 'Goal-setting frameworks, progress tracking, and motivational psychology to keep you moving forward.'
                : 'أطر تحديد الأهداف وتتبع التقدم وعلم النفس التحفيزي لإبقائك متحركاً للأمام.'}
              color="from-amber-500 to-orange-600"
            />
            <FeatureCard
              icon={Shield}
              title={t.features.anxiety}
              description={lang === 'en'
                ? 'Compassionate support for exam anxiety, social stress, and academic pressure with coping strategies.'
                : 'دعم متعاطف لقلق الامتحان والتوتر الاجتماعي والضغط الأكاديمي مع استراتيجيات التكيف.'}
              color="from-emerald-500 to-teal-600"
            />
            <FeatureCard
              icon={Activity}
              title={t.features.habits}
              description={lang === 'en'
                ? 'Build lasting healthy habits with behavioral science, habit stacking, and routine optimization.'
                : 'ابنِ عادات صحية دائمة مع علم السلوك وتكديس العادات وتحسين الروتين.'}
              color="from-cyan-500 to-blue-600"
            />
          </div>
        </div>
      </section>

      {/* INSIGHTS SECTION */}
      <section id="insights" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.insights.title}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InsightCard
              icon={Moon}
              title={t.insights.sleepGrades}
              content={lang === 'en'
                ? 'Sleep deprivation reduces hippocampal function by up to 40%, directly impacting memory formation and recall. Students who maintain 7-9 hours of sleep show significantly higher GPA scores.'
                : 'يقلل الحرمان من النوم وظيفة الحصين بنسبة تصل إلى 40%، مما يؤثر مباشرة على تكوين الذاكرة واستذكارها. الطلاب الذين يحافظون على 7-9 ساعات نوم يظهرون درجات معدل تراكمي أعلى بكثير.'}
              stat="15%"
              statLabel={lang === 'en' ? 'higher GPA with proper sleep' : 'معدل تراكمي أعلى بنوم صحيح'}
            />
            <InsightCard
              icon={Brain}
              title={t.insights.stressMemory}
              content={lang === 'en'
                ? 'Chronic stress elevates cortisol levels, which can shrink the prefrontal cortex and hippocampus. This impairs working memory, decision-making, and creative problem-solving abilities.'
                : 'يرفع التوتر المزمن مستويات الكورتيزول، مما يمكن أن يقلص الفص الجبهي والحصين. هذا يضعف الذاكرة العاملة واتخاذ القرارات والقدرات الإبداعية على حل المشكلات.'}
              stat="25%"
              statLabel={lang === 'en' ? 'memory improvement with stress reduction' : 'تحسن في الذاكرة مع تقليل التوتر'}
            />
            <InsightCard
              icon={Heart}
              title={t.insights.mentalHealth}
              content={lang === 'en'
                ? 'Students with good mental health are 3x more likely to graduate on time. Emotional regulation skills predict academic success better than raw intelligence in longitudinal studies.'
                : 'الطلاب ذوو الصحة النفسية الجيدة أكثر عرضة 3 مرات للتخرج في الوقت المحدد. مهارات تنظيم العواطف تتنبأ بالنجاح الأكاديمي بشكل أفضل من الذكاء الخام في الدراسات الطولية.'}
              stat="3x"
              statLabel={lang === 'en' ? 'graduation rate improvement' : 'تحسن في معدل التخرج'}
            />
            <InsightCard
              icon={Clock}
              title={t.insights.routines}
              content={lang === 'en'
                ? 'Consistent daily routines reduce decision fatigue and free up cognitive resources for learning. Students with structured routines report 30% less anxiety and better time management.'
                : 'تقلل الروتينات اليومية المتسقة من إرهاق القرار وتحرر موارد إدراكية للتعلم. الطلاب ذوو الروتينات المنظمة يبلغون عن قلق أقل بنسبة 30% وإدارة وقت أفضل.'}
              stat="30%"
              statLabel={lang === 'en' ? 'less anxiety with routines' : 'قلق أقل مع الروتينات'}
            />
          </div>
        </div>
      </section>

      {/* DASHBOARD SECTION */}
      <section id="dashboard" className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              {t.dashboard.title}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <GlassCard>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
                  <Smile className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{t.dashboard.mood}</h3>
              </div>
              <MoodTracker />
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-400 to-blue-600 flex items-center justify-center">
                  <Moon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{t.dashboard.sleepTracker}</h3>
              </div>
              <SleepTracker />
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{t.dashboard.timer}</h3>
              </div>
              <StudyTimer />
            </GlassCard>

            <GlassCard className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{t.dashboard.quote}</h3>
              </div>
              <div className="text-center py-6">
                <p className="text-xl md:text-2xl font-medium text-white italic leading-relaxed">
                  &ldquo;{quotes[quoteIndex][lang]}&rdquo;
                </p>
                <div className="mt-4 flex justify-center">
                  <Star className="w-5 h-5 text-yellow-400" />
                </div>
              </div>
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{t.dashboard.progress}</h3>
              </div>
              <ProgressChart />
            </GlassCard>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={`relative py-16 px-4 border-t ${darkMode ? 'border-white/5 bg-slate-950' : 'border-slate-200 bg-slate-100'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <span className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>REFQ</span>
              </div>
              <p className={`text-lg leading-relaxed mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {lang === 'en' 
                  ? 'Your AI-powered companion for student mental health, productivity, and academic success. We believe every student deserves support.'
                  : 'رفيقك المدعوم بالذكاء الاصطناعي لصحة الطلاب النفسية والإنتاجية والنجاح الأكاديمي. نؤمن بأن كل طالب يستحق الدعم.'}
              </p>
              <div className="flex gap-3">
                {['Twitter', 'Instagram', 'LinkedIn'].map(social => (
                  <button 
                    key={social}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                      darkMode ? 'bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Globe className="w-5 h-5" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                {lang === 'en' ? 'Quick Links' : 'روابط سريعة'}
              </h4>
              <ul className="space-y-3">
                {navItems.slice(1).map(item => (
                  <li key={item.id}>
                    <button 
                      onClick={() => scrollTo(item.id)}
                      className={`transition-colors ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                {t.footer.contact}
              </h4>
              <ul className="space-y-3">
                <li className={`flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  <MessageCircle className="w-4 h-4" />
                  <span>support@refq.ai</span>
                </li>
                <li className={`flex items-center gap-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  <Globe className="w-4 h-4" />
                  <span>www.refq.ai</span>
                </li>
              </ul>
            </div>
          </div>

          <div className={`pt-8 border-t ${darkMode ? 'border-white/5' : 'border-slate-200'} flex flex-col md:flex-row items-center justify-between gap-4`}>
            <p className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
              © 2026 REFQ. {t.footer.madeFor}
            </p>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <span className={`text-sm ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                {lang === 'en' ? 'Powered by AI, driven by care' : 'مدعوم بالذكاء الاصطناعي، يقوده الاهتمام'}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
