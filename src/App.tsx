import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import { Sidebar } from './components/Sidebar';
import { useAuth } from './contexts/AuthContext';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Harvest } from './pages/Harvest';
import { Inventory } from './pages/Inventory';
import { Tasks } from './pages/Tasks';
import { Costs } from './pages/Costs';
import { Weather } from './pages/Weather';
import { Chat } from './pages/Chat';
import { Wifi, WifiOff } from 'lucide-react';
import './lib/i18n';

export default function App() {
  const { user, profile, loading } = useAuth();
  const { t } = useTranslation();
  const [activePage, setActivePage] = useState('dashboard');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center flex-col gap-4">
        <div className="w-12 h-12 border-4 border-black border-t-transparent animate-spin"></div>
        <div className="text-xs font-bold uppercase tracking-widest text-zinc-400 italic serif">Initializing Estate Systems...</div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'harvest': return <Harvest />;
      case 'inventory': return <Inventory />;
      case 'tasks': return <Tasks />;
      case 'costs': return <Costs />;
      case 'weather': return <Weather />;
      case 'chat': return <Chat />;
      default: return (
        <div className="flex items-center justify-center min-h-[60vh] flex-col gap-4 opacity-30 grayscale">
          <div className="text-4xl font-black uppercase tracking-tighter italic serif text-zinc-200">Coming Soon</div>
          <div className="w-64 h-px bg-zinc-200" />
          <div className="text-xs font-mono text-zinc-400 uppercase">Module Under Construction</div>
        </div>
      );
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F5F0] overflow-hidden">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-zinc-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
             <h1 className="text-xs font-bold uppercase tracking-widest text-zinc-400">{activePage}</h1>
             <div className="w-px h-4 bg-zinc-200" />
             <div className="text-xs font-mono text-zinc-400">SESSION ID: {user.uid.substring(0, 8)}</div>
          </div>
          
          <div className="flex items-center gap-6">
            {!isOnline ? (
              <div className="flex items-center gap-2 text-rose-500 animate-pulse">
                <WifiOff size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">{t('offline_msg')}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-emerald-500">
                <Wifi size={16} />
              </div>
            )}
            
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs font-bold uppercase tracking-tight">{profile?.name}</div>
                <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">{profile?.role}</div>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="h-10 bg-white border-t border-zinc-200 px-8 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-zinc-400">
           <div>&copy; 2026 ESTATE TECH GLOBAL</div>
           <div className="flex gap-4">
              <span>SYSTEM STATUS: OPERATIONAL</span>
              <span>GEO-TAGGING: ACTIVE</span>
           </div>
        </footer>
      </main>
    </div>
  );
}
