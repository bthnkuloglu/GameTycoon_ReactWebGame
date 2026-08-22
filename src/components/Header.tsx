import React from 'react';
import { useGame } from '../context/GameContext';
import { Play, Pause, FastForward, DollarSign, Award, Users, Save, LogOut } from 'lucide-react';

const Header: React.FC = () => {
  const { state, changeGameSpeed, saveGame, exitToMainMenu } = useGame();

  if (!state) return null;

  const { companyName, money, researchPoints, fans, currentDate, gameSpeed } = state;

  const formatMoney = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(val);
  };

  const handleManualSave = () => {
    const customName = prompt('Lütfen kayıt dosyası adını belirleyin:', `${companyName} - Save`);
    if (customName && customName.trim()) {
      saveGame(customName);
    }
  };

  return (
    <header className="glass-panel p-4 flex flex-col md:flex-row justify-between items-center gap-4 border-slate-800">
      {/* Studio Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-lg text-white shadow-md shadow-indigo-500/20">
          {companyName.substring(0, 2).toUpperCase()}
        </div>
        <div className="text-left">
          <h1 className="text-base font-bold text-slate-100 tracking-wide m-0">{companyName}</h1>
          <p className="text-xs text-slate-400">Patron: {state.boss.name} ({state.boss.role.toUpperCase()})</p>
        </div>
      </div>

      {/* Main Stats */}
      <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-8">
        {/* Money */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/30 border border-emerald-500/20">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          <div className="text-left">
            <div className="text-[9px] text-emerald-500 font-semibold uppercase tracking-wider">Bütçe</div>
            <div className={`font-mono text-sm font-bold ${money < 0 ? 'text-rose-400 animate-pulse' : 'text-emerald-400'}`}>
              {formatMoney(money)}
            </div>
          </div>
        </div>

        {/* Research Points */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-950/30 border border-cyan-500/20">
          <Award className="w-4 h-4 text-cyan-400" />
          <div className="text-left">
            <div className="text-[9px] text-cyan-500 font-semibold uppercase tracking-wider">Araştırma</div>
            <div className="font-mono text-sm font-bold text-cyan-400">
              {researchPoints} RP
            </div>
          </div>
        </div>

        {/* Fans */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-950/30 border border-purple-500/20">
          <Users className="w-4 h-4 text-purple-400" />
          <div className="text-left">
            <div className="text-[9px] text-purple-500 font-semibold uppercase tracking-wider">Fanlar</div>
            <div className="font-mono text-sm font-bold text-purple-400">
              {fans.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Date */}
        <div className="flex flex-col text-center px-4 py-1.5 rounded-lg bg-slate-800/40 border border-slate-700/30">
          <div className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Tarih</div>
          <div className="font-bold text-slate-200 text-xs">
            Yıl {currentDate.year}, Ay {currentDate.month}, H. {currentDate.week}
          </div>
        </div>
      </div>

      {/* Speed & Actions */}
      <div className="flex items-center gap-3">
        {/* Speed Controls */}
        <div className="flex items-center bg-slate-950/50 p-1 rounded-lg border border-slate-800">
          <button
            onClick={() => changeGameSpeed('pause')}
            className={`p-1.5 rounded text-xs font-semibold cursor-pointer ${gameSpeed === 'pause' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            title="Durdur"
          >
            <Pause className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => changeGameSpeed('normal')}
            className={`p-1.5 rounded text-xs font-semibold cursor-pointer ${gameSpeed === 'normal' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            title="Normal Hız (1x)"
          >
            <span className="text-[10px]">1x</span>
          </button>
          <button
            onClick={() => changeGameSpeed('fast')}
            className={`p-1.5 px-2 rounded text-xs font-semibold cursor-pointer ${gameSpeed === 'fast' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'}`}
            title="Hızlı (2x)"
          >
            <span className="text-[10px]">2x</span>
          </button>
          <button
            onClick={() => {
              // Simulating very fast tick logic
              changeGameSpeed('fast'); // or 3x speed configuration if needed
            }}
            className="p-1.5 px-2 rounded text-xs font-semibold cursor-pointer text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            title="Çok Hızlı (3x)"
          >
            <span className="text-[10px]">3x</span>
          </button>
        </div>

        {/* Save button */}
        <button
          onClick={handleManualSave}
          className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors"
          title="Oyunu Kaydet"
        >
          <Save className="w-4 h-4" /> <span className="hidden sm:inline">Kaydet</span>
        </button>

        {/* Exit to Main Menu */}
        <button
          onClick={exitToMainMenu}
          className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-lg flex items-center gap-1.5 text-xs font-semibold cursor-pointer transition-colors"
          title="Ana Menüye Dön"
        >
          <LogOut className="w-4 h-4" /> <span className="hidden sm:inline">Menü</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
