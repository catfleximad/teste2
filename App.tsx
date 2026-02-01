
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import ClientsView from './views/ClientsView';
import StockView from './views/StockView';
import DocumentsView from './views/DocumentsView';
import FinanceView from './views/FinanceView';
import AnalysisView from './views/AnalysisView';
import SettingsView from './views/SettingsView';
import CreditsView from './views/CreditsView';
import DailySalesView from './views/DailySalesView';
import OmniSearch from './components/OmniSearch';
import { DocType, AppSettings } from './types';
import { DEFAULT_SETTINGS } from './constants';
import { 
  Eye, 
  EyeOff, 
  Layers, 
  LayoutPanelLeft, 
  Wifi, 
  WifiOff, 
  RefreshCw, 
  Search as SearchIcon,
  MessageCircle,
  CheckCircle2,
  Rocket,
  ArrowRight,
  ExternalLink,
  Globe
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showVisibilityPanel, setShowVisibilityPanel] = useState(false);
  const [isOmniSearchOpen, setIsOmniSearchOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(new Date().toLocaleTimeString());
  const [showWelcome, setShowWelcome] = useState(() => !localStorage.getItem('catflex_setup_done'));
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('catflex_settings_v5');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOmniSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setShowVisibilityPanel(false);
        setIsOmniSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    const handleOnline = () => {
      setIsOnline(true);
      performSync();
    };
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const performSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSync(new Date().toLocaleTimeString());
    }, 2000);
  };

  useEffect(() => {
    localStorage.setItem('catflex_settings_v5', JSON.stringify(settings));
    
    const root = document.documentElement;
    root.style.setProperty('--primary-color', settings.primaryColor);
    root.style.setProperty('--sidebar-bg', settings.sidebarColor);
    root.style.setProperty('--body-bg', settings.backgroundColor);
    root.style.setProperty('--text-main', settings.textColor);
    root.style.setProperty('--radius-ui', settings.borderRadius);
    
    const fontMap = {
      'Inter': "'Inter', sans-serif",
      'Roboto': "'Roboto', sans-serif",
      'Serif': "Georgia, serif",
      'Mono': "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
    };
    document.body.style.fontFamily = fontMap[settings.fontFamily];
  }, [settings]);

  const toggleUI = (key: keyof typeof settings.uiVisibility) => {
    setSettings(prev => ({
      ...prev,
      uiVisibility: {
        ...prev.uiVisibility,
        [key]: !prev.uiVisibility[key]
      }
    }));
  };

  const handleSupportWhatsApp = () => {
    const text = encodeURIComponent("Bonjour équipe CatFlex, j'utilise l'ERP et j'ai besoin d'une assistance technique.");
    window.open(`https://wa.me/212600000000?text=${text}`, '_blank');
  };

  const finishSetup = () => {
    localStorage.setItem('catflex_setup_done', 'true');
    setShowWelcome(false);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard settings={settings} />;
      case 'sales': return <DailySalesView visibility={settings.uiVisibility} />;
      case 'clients': return <ClientsView visibility={settings.uiVisibility} />;
      case 'stock': return <StockView visibility={settings.uiVisibility} />;
      case 'devis': return <DocumentsView type={DocType.DEVIS} visibility={settings.uiVisibility} />;
      case 'bc': return <DocumentsView type={DocType.BC} visibility={settings.uiVisibility} />;
      case 'bl': return <DocumentsView type={DocType.BL} visibility={settings.uiVisibility} />;
      case 'factures': return <DocumentsView type={DocType.FACTURE} visibility={settings.uiVisibility} />;
      case 'finance': return <FinanceView visibility={settings.uiVisibility} />;
      case 'credits': return <CreditsView visibility={settings.uiVisibility} />;
      case 'analyse': return <AnalysisView showAi={settings.showAiAnalysis} />;
      case 'settings': return <SettingsView settings={settings} setSettings={setSettings} />;
      default: return <Dashboard settings={settings} />;
    }
  };

  return (
    <div className="flex min-h-screen transition-colors duration-500" style={{ backgroundColor: 'var(--body-bg)', color: 'var(--text-main)' }}>
      <style>{`
        :root {
          --primary-color: ${settings.primaryColor};
          --sidebar-bg: ${settings.sidebarColor};
          --body-bg: ${settings.backgroundColor};
          --text-main: ${settings.textColor};
          --radius-ui: ${settings.borderRadius};
        }
        .bg-primary { background-color: var(--primary-color); }
        .text-primary { color: var(--primary-color); }
        .border-primary { border-color: var(--primary-color); }
        .rounded-ui { border-radius: var(--radius-ui); }
        .bg-card { background-color: white; border-radius: var(--radius-ui); }
        .sidebar-item-active { background-color: var(--primary-color); color: white; }
        .glass-ui { 
          background: rgba(255, 255, 255, 0.7); 
          backdrop-filter: blur(16px); 
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid rgba(255, 255, 255, 0.4);
        }
        .shadow-soft {
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05);
        }
      `}</style>

      {/* Welcome Setup Overlay for Non-Technical Users */}
      {showWelcome && (
        <div className="fixed inset-0 z-[2000] bg-slate-900/95 backdrop-blur-xl flex items-center justify-center p-6 text-right" dir="rtl">
           <div className="bg-white w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row animate-in zoom-in-95 duration-500">
              <div className="md:w-1/2 bg-primary p-12 text-white flex flex-col justify-between">
                 <div className="space-y-6">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                       <Rocket size={40} className="text-white" />
                    </div>
                    <h2 className="text-4xl font-black leading-tight">مرحباً بك في<br/>نظام CatFlex</h2>
                    <p className="text-white/70 font-medium leading-relaxed">
                       لقد قمت ببرمجة هذا النظام ليكون شريكك في إدارة شركتك. لا تقلق، لن تحتاج لأي خبرة برمجية لتشغيله.
                    </p>
                 </div>
                 <div className="mt-8 space-y-4">
                    <div className="flex items-center space-x-3 space-x-reverse bg-white/10 p-4 rounded-2xl border border-white/10">
                       <Globe size={20} className="text-white" />
                       <span className="text-sm font-bold">جاهز للنشر العالمي بنقرة واحدة</span>
                    </div>
                 </div>
              </div>
              <div className="md:w-1/2 p-12 flex flex-col justify-center space-y-8">
                 <h3 className="text-2xl font-black text-slate-900 uppercase">كيف تبدأ؟</h3>
                 <div className="space-y-6">
                    <div className="flex items-start space-x-4 space-x-reverse">
                       <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black shrink-0">1</div>
                       <div>
                          <p className="font-bold text-slate-800">أدخل بيانات شركتك</p>
                          <p className="text-xs text-slate-400 mt-1">من خلال قائمة الإعدادات، ضع اسمك وشعارك وبياناتك الضريبية.</p>
                       </div>
                    </div>
                    <div className="flex items-start space-x-4 space-x-reverse">
                       <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black shrink-0">2</div>
                       <div>
                          <p className="font-bold text-slate-800">نشر الموقع على الإنترنت</p>
                          <p className="text-xs text-slate-400 mt-1">اضغط على زر "انشر الآن" في الإعدادات وسأوجهك لموقع Vercel ليصبح لديك رابط خاص.</p>
                       </div>
                    </div>
                    <div className="flex items-start space-x-4 space-x-reverse">
                       <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-primary font-black shrink-0">3</div>
                       <div>
                          <p className="font-bold text-slate-800">تفعيل الذكاء الاصطناعي</p>
                          <p className="text-xs text-slate-400 mt-1">ضع مفتاح Gemini الذي ستحصل عليه مجاناً لتحليل مخزونك تلقائياً.</p>
                       </div>
                    </div>
                 </div>
                 <button 
                   onClick={finishSetup}
                   className="w-full py-5 bg-primary text-white rounded-[24px] font-black text-lg shadow-xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center justify-center space-x-3 space-x-reverse"
                 >
                    <span>ابدأ استخدام النظام الآن</span>
                    <ArrowRight size={20} />
                 </button>
              </div>
           </div>
        </div>
      )}

      <OmniSearch 
        isOpen={isOmniSearchOpen} 
        onClose={() => setIsOmniSearchOpen(false)} 
        onNavigate={setCurrentView}
      />
      
      <Sidebar 
        currentView={currentView} 
        setView={setCurrentView} 
        companyName={settings.companyName}
        logoUrl={settings.logoUrl}
        sidebarColor={settings.sidebarColor}
        isCollapsed={settings.isSidebarCollapsed}
        toggleCollapse={() => setSettings(prev => ({ ...prev, isSidebarCollapsed: !prev.isSidebarCollapsed }))}
        isOnline={isOnline}
        isSyncing={isSyncing}
        onOpenSearch={() => setIsOmniSearchOpen(true)}
      />
      
      <main className={`flex-1 min-h-screen relative transition-all duration-300 ${settings.isSidebarCollapsed ? 'mr-20' : 'mr-64'}`} dir="rtl">
        
        {/* Offline Notification */}
        {!isOnline && (
          <div className="fixed top-0 left-0 right-0 z-[1000] bg-rose-600 text-white py-1.5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-center flex items-center justify-center animate-in slide-in-from-top duration-300 shadow-2xl">
            <WifiOff size={12} className="ml-2" /> 
            انقطاع الاتصال • الموقع يعمل حالياً على جهازك فقط
          </div>
        )}

        <div className="max-w-7xl mx-auto px-8 pt-10 pb-20">
          {renderView()}
        </div>

        {/* Universal WhatsApp Support Button */}
        <div className="fixed bottom-8 right-8 z-[100] group">
          <button
            onClick={handleSupportWhatsApp}
            className="w-14 h-14 bg-emerald-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-pulse-soft relative"
          >
            <MessageCircle size={24} />
            <div className="absolute top-0 right-0 w-3 h-3 bg-white rounded-full border-2 border-emerald-500"></div>
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
