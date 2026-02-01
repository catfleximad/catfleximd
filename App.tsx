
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
  Headphones,
  CheckCircle2
} from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [showVisibilityPanel, setShowVisibilityPanel] = useState(false);
  const [isOmniSearchOpen, setIsOmniSearchOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSync, setLastSync] = useState(new Date().toLocaleTimeString());
  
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
      
      <main className={`flex-1 min-h-screen relative transition-all duration-300 ${settings.isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        
        {/* Offline Notification */}
        {!isOnline && (
          <div className="fixed top-0 left-0 right-0 z-[1000] bg-rose-600 text-white py-1.5 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-center flex items-center justify-center animate-in slide-in-from-top duration-300 shadow-2xl">
            <WifiOff size={12} className="mr-2" /> 
            Connexion Perdue • Utilisation Locale Activée
          </div>
        )}

        {/* Sync Status Floating Badge */}
        <div className="fixed top-6 right-6 z-[1000] pointer-events-none">
           <div className={`glass-ui px-4 py-2.5 rounded-2xl flex items-center space-x-3 shadow-soft border border-white/50 transition-all duration-500 ${isSyncing ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}>
              <div className="p-1.5 bg-primary/10 rounded-full text-primary animate-spin">
                 <RefreshCw size={14} />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter leading-none">Cloud Sync</span>
                <span className="text-[8px] text-slate-400 font-bold uppercase mt-1">En cours...</span>
              </div>
           </div>
           
           {!isSyncing && isOnline && (
             <div className="glass-ui px-4 py-2.5 rounded-2xl flex items-center space-x-3 shadow-soft border border-white/50 animate-in fade-in zoom-in duration-500">
                <div className="p-1.5 bg-emerald-50 rounded-full text-emerald-500">
                   <CheckCircle2 size={14} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-black text-slate-800 uppercase tracking-tighter leading-none">Synchronisé</span>
                  <span className="text-[8px] text-slate-400 font-bold uppercase mt-1">Dernier: {lastSync}</span>
                </div>
             </div>
           )}
        </div>

        <div className="max-w-7xl mx-auto px-8 pt-10 pb-20">
          {renderView()}
        </div>

        {/* Universal WhatsApp Support Button */}
        <div className="fixed bottom-8 left-8 z-[100] group">
          <button
            onClick={handleSupportWhatsApp}
            className="w-14 h-14 bg-emerald-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all animate-pulse-soft relative"
          >
            <MessageCircle size={24} />
            <div className="absolute top-0 right-0 w-3 h-3 bg-white rounded-full border-2 border-emerald-500"></div>
          </button>
          <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all pointer-events-none translate-x-2 group-hover:translate-x-0">
             <div className="glass-ui px-4 py-2 rounded-xl shadow-xl whitespace-nowrap">
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Assistance</p>
                <p className="text-xs font-bold text-slate-800">Support CatFlex 24/7</p>
             </div>
          </div>
        </div>

        {/* Control Panel FABs */}
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end space-y-4">
          <button
            onClick={() => setIsOmniSearchOpen(true)}
            className="w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group relative overflow-hidden"
          >
            <SearchIcon size={24} />
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>

          {showVisibilityPanel && (
            <div className="glass-ui p-5 rounded-[24px] shadow-2xl w-64 animate-in slide-in-from-bottom-4 duration-300">
              <div className="flex justify-between items-center mb-5 text-slate-900">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] flex items-center text-slate-400">
                  <LayoutPanelLeft size={14} className="mr-2" /> Interface UI
                </h4>
              </div>
              <div className="space-y-1.5">
                {[
                  { id: 'headers', label: 'En-têtes', icon: Eye },
                  { id: 'stats', label: 'Indicateurs', icon: Eye },
                  { id: 'search', label: 'Filtrage', icon: Eye },
                  { id: 'actions', label: 'Actions', icon: Eye },
                  { id: 'history', label: 'Chronologie', icon: Eye }
                ].map((item) => {
                  const isActive = (settings.uiVisibility as any)[item.id];
                  const Icon = isActive ? Eye : EyeOff;
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleUI(item.id as any)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all ${
                        isActive ? 'bg-primary/5 text-primary border border-primary/10' : 'bg-slate-50 text-slate-300 border border-transparent'
                      }`}
                    >
                      <span className="text-[11px] font-bold uppercase tracking-tight">{item.label}</span>
                      <Icon size={16} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          
          <button
            onClick={() => setShowVisibilityPanel(!showVisibilityPanel)}
            className="w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-primary/30"
          >
            <Layers size={24} />
          </button>
        </div>
      </main>
    </div>
  );
};

export default App;
