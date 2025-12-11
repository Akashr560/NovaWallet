
import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Transfer from './components/Transfer';
import AIAdvisor from './components/AIAdvisor';
import TransactionHistory from './components/TransactionHistory';
import SettingsPage from './components/Settings';
import Stocks from './components/Stocks';
import { ViewState, User, Transaction, PaymentSource, Language } from './types';
import { NAV_ITEMS, APP_TRANSLATIONS } from './constants';
import { api } from './services/api';
import { LogOut, Bell, LayoutDashboard, List, Send, Sparkles, Settings as SettingsIcon, TrendingUp, Moon, Sun } from 'lucide-react';

// Icon mapper
const IconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard size={20} />,
  List: <List size={20} />,
  Send: <Send size={20} />,
  Sparkles: <Sparkles size={20} />,
  Settings: <SettingsIcon size={20} />,
  TrendingUp: <TrendingUp size={20} />
};

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [user, setUser] = useState<User | null>(null);
  
  // Data State
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [paymentSources, setPaymentSources] = useState<PaymentSource[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [lang, setLang] = useState<Language>('EN');

  // Translation Helper
  const t = (key: string) => APP_TRANSLATIONS[lang][key] || key;

  // Check for active session on mount
  useEffect(() => {
    const checkSession = async () => {
        const sessionUser = await api.auth.getSession();
        if (sessionUser) {
            setUser(sessionUser);
            setIsLoggedIn(true);
        }
    };
    checkSession();
  }, []);

  // Fetch Data when Logged In
  useEffect(() => {
      if (isLoggedIn) {
          refreshData();
      }
  }, [isLoggedIn]);

  const refreshData = async () => {
      setIsLoadingData(true);
      try {
          const [txs, srcs] = await Promise.all([
              api.transactions.getAll(),
              api.wallet.getSources()
          ]);
          setTransactions(txs);
          setPaymentSources(srcs);
      } catch (e) {
          console.error("Failed to load data", e);
      } finally {
          setIsLoadingData(false);
      }
  };

  const handleLogin = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    api.auth.logout();
    setIsLoggedIn(false);
    setUser(null);
    setCurrentView('DASHBOARD');
  };

  // Payment Processor (Called by Transfer and Stocks)
  const handlePaymentProcessed = async (newTx: Transaction, sourceId: string) => {
    try {
        await api.transactions.create(newTx, sourceId);
        await refreshData(); // Sync with backend
    } catch (e) {
        console.error("Transaction failed", e);
        throw e; // Propagate error to child component
    }
  };

  const handleStockTrade = async (newTx: Transaction, type: 'BUY' | 'SELL') => {
      try {
          // Stocks usually deduct from the first wallet/source if not specified
          // In a real app, you'd select source for stocks too.
          const walletId = paymentSources[0]?.id;
          await api.transactions.create(newTx, walletId);
          await refreshData();
      } catch (e) {
          console.error("Trade failed", e);
          throw e;
      }
  };

  const handleUpdateUser = async (updatedUser: User) => {
    try {
        const savedUser = await api.user.updateProfile(updatedUser);
        setUser(savedUser);
    } catch (e) {
        console.error("Failed to update user", e);
    }
  };

  const handleUpdateLanguage = (newLang: Language) => {
    setLang(newLang);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (isLoadingData && transactions.length === 0) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-slate-400 animate-pulse">Syncing with secure server...</p>
                </div>
            </div>
        );
    }

    switch (currentView) {
      case 'DASHBOARD':
        return <Dashboard transactions={transactions} paymentSources={paymentSources} lang={lang} />;
      case 'TRANSFER':
        return <Transfer onProcessPayment={handlePaymentProcessed} paymentSources={paymentSources} userPin={user?.pin} lang={lang} />;
      case 'ADVISOR':
        return <AIAdvisor transactions={transactions} />;
      case 'TRANSACTIONS':
        return <TransactionHistory transactions={transactions} user={user!} lang={lang} />;
      case 'STOCKS':
        return <Stocks 
            onTrade={handleStockTrade} 
            availableBalance={paymentSources[0]?.balance} 
        />;
      case 'SETTINGS':
        return <SettingsPage user={user!} onUpdateUser={handleUpdateUser} lang={lang} onUpdateLanguage={handleUpdateLanguage} />;
      default:
        return <Dashboard transactions={transactions} paymentSources={paymentSources} lang={lang} />;
    }
  };

  const getNavLabel = (id: string) => {
    switch(id) {
        case 'DASHBOARD': return t('dashboard');
        case 'TRANSACTIONS': return t('transactions');
        case 'TRANSFER': return t('payments');
        case 'STOCKS': return t('stocks');
        case 'ADVISOR': return t('advisor');
        case 'SETTINGS': return t('settings');
        default: return id;
    }
  };

  return (
    <div className={`flex h-screen ${isDarkMode ? 'bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-900'} font-sans overflow-hidden transition-colors duration-300`}>
      {/* Sidebar */}
      <aside className={`w-64 border-r flex-shrink-0 flex flex-col hidden md:flex ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="p-6">
          <h1 className={`text-2xl font-bold tracking-tight flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              N
            </div>
            NovaWallet
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as ViewState)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                currentView === item.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
                  : isDarkMode ? 'text-slate-400 hover:bg-slate-800 hover:text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {IconMap[item.icon]}
              <span className="font-medium">{getNavLabel(item.id)}</span>
            </button>
          ))}
        </nav>

        <div className={`p-4 border-t ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
           <div className={`flex items-center gap-3 p-3 rounded-xl mb-4 ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
               <img src={user?.avatar} alt="User" className="w-10 h-10 rounded-full bg-slate-700" />
               <div className="flex-1 min-w-0">
                   <p className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{user?.name}</p>
                   <p className="text-xs text-slate-400 truncate">{user?.email}</p>
               </div>
           </div>
           <button 
             onClick={handleLogout}
             className="w-full flex items-center justify-center gap-2 p-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
           >
             <LogOut size={16} /> Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full min-w-0 overflow-hidden relative">
        {/* Mobile Header */}
        <header className={`h-16 border-b flex items-center justify-between px-6 backdrop-blur-md z-10 sticky top-0 ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white/50 border-slate-200'}`}>
            <div className={`md:hidden flex items-center gap-2 font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                 <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">N</div>
                 NovaWallet
            </div>
            
            <div className="hidden md:block">
                <h2 className={`text-lg font-medium capitalize ${isDarkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    {getNavLabel(currentView)}
                </h2>
            </div>

            <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`p-2 rounded-full transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white bg-slate-800' : 'text-slate-600 hover:text-slate-900 bg-slate-100'}`}
                >
                    {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <button className={`relative p-2 transition-colors ${isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}>
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-slate-900"></span>
                </button>
            </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 relative">
           {/* Mobile Nav Overlay */}
           <div className={`md:hidden grid grid-cols-5 gap-1 mb-6 p-2 rounded-xl ${isDarkMode ? 'bg-slate-800' : 'bg-white border border-slate-200'}`}>
              {NAV_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id as ViewState)}
                    className={`flex flex-col items-center justify-center p-2 rounded-lg ${
                        currentView === item.id ? 'bg-blue-600 text-white' : 'text-slate-400'
                    }`}
                  >
                      {IconMap[item.icon]}
                  </button>
              ))}
           </div>
           
           <div className="max-w-6xl mx-auto">
               {renderContent()}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
