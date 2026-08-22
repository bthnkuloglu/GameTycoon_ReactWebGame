import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { INITIAL_OFFICES, OFFICE_UPGRADE_ITEMS } from '../data/initialData';
import { Home, Users, ArrowUpRight, DollarSign, X, Cpu } from 'lucide-react';

const OfficePanel: React.FC = () => {
  const { state, upgradeOffice, fireEmployee, purchaseOfficeUpgrade } = useGame();
  
  if (!state) return null;
  const { currentOffice, employees, purchasedUpgrades, money } = state;

  const [showTeamModal, setShowTeamModal] = useState(false);
  const [showOfficeModal, setShowOfficeModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  return (
    <div className="space-y-6">
      {/* Current Office Details */}
      <div className="glass-panel p-6 border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3.5 bg-indigo-950/50 border border-indigo-500/30 rounded-xl text-indigo-400">
              <Home className="w-8 h-8" />
            </div>
            <div className="text-left">
              <h2 className="text-lg font-bold text-slate-100 m-0">{currentOffice.name}</h2>
              <p className="text-xs text-slate-400 mt-1 max-w-lg leading-relaxed">{currentOffice.description}</p>
            </div>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-900 text-center flex-1 md:flex-none md:w-28">
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Aylık Kira</div>
              <div className="font-mono text-base font-extrabold text-rose-400 mt-1">${currentOffice.rent.toLocaleString()}</div>
            </div>
            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-900 text-center flex-1 md:flex-none md:w-28">
              <div className="text-[10px] text-slate-400 font-semibold uppercase">Kapasite</div>
              <div className="font-mono text-base font-extrabold text-indigo-400 mt-1">
                {employees.length} / {currentOffice.capacity}
              </div>
            </div>
          </div>
        </div>

        {/* Active Modifiers info */}
        <div className="mt-4 pt-4 border-t border-slate-800/60 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-slate-950/30 p-2.5 rounded border border-slate-900 text-left text-xs">
            <span className="text-slate-400 block font-medium">Geliştirme Hızı</span>
            <span className={`font-mono font-bold block mt-0.5 ${currentOffice.modifiers.speedBonus ? 'text-emerald-400' : 'text-slate-500'}`}>
              {currentOffice.modifiers.speedBonus ? `+${currentOffice.modifiers.speedBonus * 100}%` : 'Etki Yok'}
            </span>
          </div>
          <div className="bg-slate-950/30 p-2.5 rounded border border-slate-900 text-left text-xs">
            <span className="text-slate-400 block font-medium">Genel Kalite</span>
            <span className={`font-mono font-bold block mt-0.5 ${currentOffice.modifiers.qualityBonus ? 'text-emerald-400' : 'text-slate-500'}`}>
              {currentOffice.modifiers.qualityBonus ? `+${currentOffice.modifiers.qualityBonus * 100}%` : 'Etki Yok'}
            </span>
          </div>
          <div className="bg-slate-950/30 p-2.5 rounded border border-slate-900 text-left text-xs">
            <span className="text-slate-400 block font-medium">Araştırma Hızı</span>
            <span className={`font-mono font-bold block mt-0.5 ${(currentOffice.modifiers.researchBonus || 0) < 0 ? 'text-rose-400' : (currentOffice.modifiers.researchBonus || 0) > 0 ? 'text-emerald-400' : 'text-slate-500'}`}>
              {currentOffice.modifiers.researchBonus 
                ? `${currentOffice.modifiers.researchBonus > 0 ? '+' : ''}${currentOffice.modifiers.researchBonus * 100}%` 
                : 'Etki Yok'}
            </span>
          </div>
        </div>
      </div>

      {/* Button Triggers for Modals */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setShowTeamModal(true)}
          className="glass-panel p-5 border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/60 transition-all duration-300 flex items-center justify-between group cursor-pointer text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 rounded-xl group-hover:scale-105 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-xs">Ekip Üyeleri</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Çalışanları listele & yönet.</p>
            </div>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-950 rounded text-slate-400 font-mono">
            {employees.length} K
          </span>
        </button>

        <button
          onClick={() => setShowOfficeModal(true)}
          className="glass-panel p-5 border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/60 transition-all duration-300 flex items-center justify-between group cursor-pointer text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 rounded-xl group-hover:scale-105 transition-transform">
              <ArrowUpRight className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-xs">Ofis Değiştir</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Daha büyük binalara geç.</p>
            </div>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-950 rounded text-indigo-400">
            Yükselt
          </span>
        </button>

        <button
          onClick={() => setShowUpgradeModal(true)}
          className="glass-panel p-5 border-slate-800 hover:border-slate-700/80 hover:bg-slate-900/60 transition-all duration-300 flex items-center justify-between group cursor-pointer text-left"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-950/40 border border-indigo-500/20 text-indigo-400 rounded-xl group-hover:scale-105 transition-transform">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-xs">Donanım Satın Al</h3>
              <p className="text-[10px] text-slate-400 mt-0.5">Ofis ekipmanlarını geliştir.</p>
            </div>
          </div>
          <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-950 rounded text-indigo-400 font-mono">
            {purchasedUpgrades.length} / {OFFICE_UPGRADE_ITEMS.length}
          </span>
        </button>
      </div>

      {/* --- MODAL 1: TEAM MEMBERS LIST --- */}
      {showTeamModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="glass-panel max-w-lg w-full bg-slate-900 border-slate-800 shadow-2xl relative">
            <button
              onClick={() => setShowTeamModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
                <Users className="w-5 h-5 text-indigo-400" /> Aktif Ekip Üyeleri
              </h3>

              {employees.length === 0 ? (
                <div className="text-slate-500 text-xs py-8 text-center select-none">
                  Stüdyoda çalışan personel yok. Başvuru havuzundan işe alabilirsiniz.
                </div>
              ) : (
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {employees.map(emp => (
                    <div key={emp.id} className="flex justify-between items-center bg-slate-950/40 p-3 rounded-lg border border-slate-850 text-xs">
                      <div className="text-left">
                        <div className="font-bold text-slate-200">{emp.name}</div>
                        <div className="text-[10px] text-indigo-400 uppercase font-semibold mt-0.5 tracking-wider">{emp.role}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right font-mono">
                          <span className="text-[9px] text-slate-500 block uppercase font-semibold">Maaş</span>
                          <span className="text-slate-300 font-bold">${emp.salary}/ay</span>
                        </div>
                        <button
                          onClick={() => {
                            fireEmployee(emp.id);
                          }}
                          className="text-[11px] font-semibold px-2.5 py-1.5 bg-rose-950/30 hover:bg-rose-900/30 text-rose-400 border border-rose-900/30 rounded-lg cursor-pointer"
                        >
                          Kov
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 2: UPGRADE OFIS TASINMA --- */}
      {showOfficeModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="glass-panel max-w-xl w-full bg-slate-900 border-slate-800 shadow-2xl relative">
            <button
              onClick={() => setShowOfficeModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
                <ArrowUpRight className="w-5 h-5 text-indigo-400" /> Ofis Taşınma Kataloğu
              </h3>

              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {INITIAL_OFFICES.map(office => {
                  const isCurrent = office.id === currentOffice.id;
                  return (
                    <div 
                      key={office.id} 
                      className={`p-3.5 rounded-xl border text-xs flex justify-between items-center transition-all ${
                        isCurrent 
                          ? 'bg-indigo-950/20 border-indigo-500/40' 
                          : 'bg-slate-950/20 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      <div className="space-y-1 text-left">
                        <div className="font-bold text-slate-200 flex items-center gap-1.5">
                          {office.name}
                          {isCurrent && <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-indigo-600 text-white">Mevcut</span>}
                        </div>
                        <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed">{office.description}</p>
                      </div>
                      
                      <div className="text-right flex flex-col gap-2 items-end flex-shrink-0">
                        <div className="font-mono font-bold text-rose-400 flex items-center gap-0.5">
                          <DollarSign className="w-3.5 h-3.5" />{office.rent.toLocaleString()}/ay
                        </div>
                        {!isCurrent && (
                          <button
                            onClick={() => {
                              upgradeOffice(office.id);
                              setShowOfficeModal(false);
                            }}
                            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-[11px] cursor-pointer"
                          >
                            Taşın
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 3: OFFICE HARDWARE UPGRADES SHOP --- */}
      {showUpgradeModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="glass-panel max-w-xl w-full bg-slate-900 border-slate-800 shadow-2xl relative">
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3">
                <Cpu className="w-5 h-5 text-indigo-400" /> Ofis Donanım & Donatım Geliştirmeleri
              </h3>

              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {OFFICE_UPGRADE_ITEMS.map(upg => {
                  const isPurchased = purchasedUpgrades.includes(upg.id);
                  const canAfford = money >= upg.cost;

                  return (
                    <div 
                      key={upg.id} 
                      className={`p-3.5 rounded-xl border text-xs flex justify-between items-center transition-all ${
                        isPurchased 
                          ? 'bg-emerald-950/10 border-emerald-500/20' 
                          : 'bg-slate-950/20 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      <div className="space-y-1 text-left">
                        <div className="font-bold text-slate-200 flex items-center gap-1.5">
                          {upg.name}
                          {isPurchased && <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white">Sahipsiniz</span>}
                        </div>
                        <p className="text-[11px] text-slate-400 max-w-xs leading-relaxed">{upg.description}</p>
                        <span className="inline-block text-[9px] font-bold text-indigo-400 bg-indigo-950/30 px-2 py-0.5 rounded border border-indigo-500/10">
                          Etki: {upg.modifier}
                        </span>
                      </div>
                      
                      <div className="text-right flex flex-col gap-2 items-end flex-shrink-0">
                        {!isPurchased ? (
                          <>
                            <div className="font-mono font-bold text-emerald-400 flex items-center gap-0.5">
                              <DollarSign className="w-3.5 h-3.5" />{upg.cost.toLocaleString()}
                            </div>
                            <button
                              onClick={() => {
                                purchaseOfficeUpgrade(upg.id);
                              }}
                              disabled={!canAfford}
                              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg font-bold text-[11px] cursor-pointer disabled:cursor-not-allowed"
                            >
                              Satın Al
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-emerald-500 font-bold">Aktif</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfficePanel;
