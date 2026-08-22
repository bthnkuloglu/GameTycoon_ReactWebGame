import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import OfficePanel from './components/OfficePanel';
import EmployeePanel from './components/EmployeePanel';
import ResearchPanel from './components/ResearchPanel';
import DevelopmentPanel from './components/DevelopmentPanel';
import GameHistoryPanel from './components/GameHistoryPanel';
import GameReleaseModal from './components/GameReleaseModal';
import RivalPanel from './components/RivalPanel';
import { Terminal, Bell, HelpCircle, DollarSign, Award } from 'lucide-react';

type TabType = 'office' | 'employee' | 'research' | 'development' | 'rivals' | 'history';

const GameAppInner: React.FC = () => {
  const { state, newReleaseToShow, dismissReleaseModal, skipWeek, skipYear, dismissEventModal } = useGame();
  const [activeTab, setActiveTab] = useState<TabType>('office');

  // If no save file is loaded, show the main Landing/Menu Page
  if (!state) {
    return <LandingPage />;
  }

  // Get color configurations based on log type
  const getLogColors = (type: 'info' | 'success' | 'warning' | 'error') => {
    switch (type) {
      case 'success':
        return 'bg-emerald-950/20 border-emerald-500/20 text-emerald-400';
      case 'warning':
        return 'bg-amber-950/20 border-amber-500/20 text-amber-400';
      case 'error':
        return 'bg-rose-950/20 border-rose-500/20 text-rose-400';
      default:
        return 'bg-sky-950/20 border-sky-500/20 text-sky-400';
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 flex flex-col gap-6 max-w-7xl mx-auto">
      {/* 1. Header */}
      <Header />

      {/* 2. Fast-Forward Jumps */}
      <div className="glass-panel p-4 border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400 font-semibold uppercase text-left">
          <HelpCircle className="w-4 h-4 text-indigo-400" /> Hızlı Zaman Atlama Kontrolleri
        </div>
        <div className="flex gap-2">
          <button
            onClick={skipWeek}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/50 rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            Haftayı Atla
          </button>
          <button
            onClick={skipYear}
            className="px-4 py-2 bg-slate-850 hover:bg-indigo-950 hover:text-indigo-300 hover:border-indigo-900 border border-slate-700/50 rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            Yılı Atla (Hızlı Tıkla)
          </button>
        </div>
      </div>

      {/* Bankrupt banner */}
      {state.money < -20000 && (
        <div className="glass-panel p-6 border-rose-500/50 bg-rose-950/20 text-center space-y-2">
          <h2 className="text-lg font-bold text-rose-400">İflas Eşiğindesiniz!</h2>
          <p className="text-xs text-slate-300 max-w-md mx-auto">
            Bütçeniz çok fazla eksiye düştü. Aylık kira ve maaşları ödemek için acilen oyun çıkarıp para kazanmalısınız!
          </p>
        </div>
      )}

      {/* 3. Dashboard layouts */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        
        {/* Left main tabs */}
        <main className="xl:col-span-3 space-y-6">
          <nav className="flex flex-wrap gap-2 bg-slate-900/40 p-1.5 rounded-xl border border-slate-800/80">
            {[
              { id: 'office', label: 'Ofis & Ekip' },
              { id: 'employee', label: 'İşe Alım' },
              { id: 'research', label: 'Araştırma (RP)' },
              { id: 'development', label: 'Oyun Geliştirme' },
              { id: 'rivals', label: 'Rakipler' },
              { id: 'history', label: 'Oyun Geçmişi' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/15' 
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="transition-all duration-300">
            {activeTab === 'office' && <OfficePanel />}
            {activeTab === 'employee' && <EmployeePanel />}
            {activeTab === 'research' && <ResearchPanel />}
            {activeTab === 'development' && <DevelopmentPanel />}
            {activeTab === 'rivals' && <RivalPanel />}
            {activeTab === 'history' && <GameHistoryPanel />}
          </div>
        </main>

        {/* Right side adBanner panel */}
        <aside className="glass-panel p-5 border-slate-800 space-y-6 xl:sticky xl:top-6 flex flex-col h-[580px]">
          <h3 className="text-xs font-bold text-slate-300 flex items-center gap-2 border-b border-slate-850 pb-2 uppercase tracking-wider text-left">
            <Terminal className="w-4 h-4 text-indigo-400" /> Stüdyo Haberleri (Haber Akışı)
          </h3>

          <div className="space-y-3 overflow-y-auto flex-1 pr-1 text-left">
            {state.log.map((logMsg) => (
              <div 
                key={logMsg.id} 
                className={`text-[11px] p-2.5 rounded-lg border leading-relaxed ${getLogColors(logMsg.type)}`}
              >
                <div className="flex justify-between items-center opacity-60 text-[9px] mb-1 font-semibold">
                  <span>HABER</span>
                  <span>{logMsg.date}</span>
                </div>
                {logMsg.text}
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Modal 1: Auto release scores pop-up */}
      {newReleaseToShow && (
        <GameReleaseModal 
          game={newReleaseToShow} 
          onClose={dismissReleaseModal} 
        />
      )}

      {/* Modal 2: Surprise Events Modal Popup */}
      {state.activeEvent && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="glass-panel max-w-md w-full bg-slate-900 border-slate-800 shadow-2xl p-6 space-y-6 text-center relative overflow-hidden">
            
            <div className="absolute -top-12 -left-12 w-28 h-28 bg-amber-500/10 rounded-full blur-2xl" />
            
            <div className="space-y-2">
              <span className="inline-block text-[10px] font-bold text-amber-400 bg-amber-950/30 px-2 py-0.5 rounded border border-amber-500/20 uppercase tracking-widest">
                Sürpriz Olay
              </span>
              <h2 className="text-lg font-bold text-slate-100">{state.activeEvent.title}</h2>
              <p className="text-xs text-slate-400 leading-relaxed pt-2">{state.activeEvent.text}</p>
            </div>

            {/* Effects Box */}
            <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-900 grid grid-cols-2 gap-4 text-xs font-semibold">
              <div className="text-center">
                <span className="text-slate-500 block uppercase text-[9px]">Para Etkisi</span>
                <span className={`font-mono text-sm font-bold block mt-1 ${state.activeEvent.moneyEffect >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {state.activeEvent.moneyEffect >= 0 ? '+' : ''}{state.activeEvent.moneyEffect}$
                </span>
              </div>
              
              <div className="text-center">
                <span className="text-slate-500 block uppercase text-[9px]">Araştırma Puanı</span>
                <span className={`font-mono text-sm font-bold block mt-1 ${state.activeEvent.rpEffect >= 0 ? 'text-cyan-400' : 'text-rose-400'}`}>
                  {state.activeEvent.rpEffect >= 0 ? '+' : ''}{state.activeEvent.rpEffect} RP
                </span>
              </div>
            </div>

            <button
              onClick={dismissEventModal}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-bold transition-all uppercase tracking-wider cursor-pointer"
            >
              {state.activeEvent.optionLabel || 'Devam Et'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <GameProvider>
      <GameAppInner />
    </GameProvider>
  );
};

export default App;
