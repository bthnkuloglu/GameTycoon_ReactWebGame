import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { BossDetails, EmployeeRole, BossTraits } from '../types';
import { User, ShieldAlert, Sparkles, Plus, Minus, Play, Trash2, ArrowLeft } from 'lucide-react';

const LandingPage: React.FC = () => {
  const { saveSlots, loadGame, deleteGame, startNewGame } = useGame();
  const [showCreator, setShowCreator] = useState(false);

  // Creator Form States
  const [companyName, setCompanyName] = useState('');
  const [bossName, setBossName] = useState('');
  const [selectedRole, setSelectedRole] = useState<EmployeeRole>('developer');

  // Stats Allocation State (1-10)
  const [coding, setCoding] = useState(1);
  const [debugging, setDebugging] = useState(1);
  const [drawing, setDrawing] = useState(1);
  const [uiDesign, setUiDesign] = useState(1);
  const [composition, setComposition] = useState(1);
  const [sfx, setSfx] = useState(1);
  const [modeling, setModeling] = useState(1);
  const [texturing, setTexturing] = useState(1);

  // Boss Special Traits (1-10)
  const [researcher, setResearcher] = useState(1);
  const [crisisManagement, setCrisisManagement] = useState(1);
  const [bargaining, setBargaining] = useState(1);
  const [leadership, setLeadership] = useState(1);

  const totalPoints = 40;

  // Calculate pre-allocated points based on selected role
  // Pre-allocation costs 10 points
  const rolePointsCost = 10;
  
  const getUsedPoints = () => {
    let pts = rolePointsCost; // 10 base points for role primary/secondary
    
    // Add points distributed manually
    // Manually added means value above 1
    pts += (researcher - 1) + (crisisManagement - 1) + (bargaining - 1) + (leadership - 1);

    if (selectedRole === 'developer') {
      pts += (drawing - 1) + (uiDesign - 1) + (composition - 1) + (sfx - 1) + (modeling - 1) + (texturing - 1);
      // coding & debugging manual adds (base starts at 6 and 4 respectively for role)
      pts += Math.max(0, coding - 6) + Math.max(0, debugging - 4);
    } else if (selectedRole === 'artist') {
      pts += (coding - 1) + (debugging - 1) + (composition - 1) + (sfx - 1) + (modeling - 1) + (texturing - 1);
      pts += Math.max(0, drawing - 6) + Math.max(0, uiDesign - 4);
    } else if (selectedRole === 'sound') {
      pts += (coding - 1) + (debugging - 1) + (drawing - 1) + (uiDesign - 1) + (modeling - 1) + (texturing - 1);
      pts += Math.max(0, composition - 6) + Math.max(0, sfx - 4);
    } else {
      pts += (coding - 1) + (debugging - 1) + (drawing - 1) + (uiDesign - 1) + (composition - 1) + (sfx - 1);
      pts += Math.max(0, modeling - 6) + Math.max(0, texturing - 4);
    }

    return pts;
  };

  const remainingPoints = totalPoints - getUsedPoints();

  // Reset all stats to default when role changes
  const handleRoleChange = (role: EmployeeRole) => {
    setSelectedRole(role);
    setCoding(role === 'developer' ? 6 : 1);
    setDebugging(role === 'developer' ? 4 : 1);
    setDrawing(role === 'artist' ? 6 : 1);
    setUiDesign(role === 'artist' ? 4 : 1);
    setComposition(role === 'sound' ? 6 : 1);
    setSfx(role === 'sound' ? 4 : 1);
    setModeling(role === '3d' ? 6 : 1);
    setTexturing(role === '3d' ? 4 : 1);
    setResearcher(1);
    setCrisisManagement(1);
    setBargaining(1);
    setLeadership(1);
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (remainingPoints < 0 || !companyName.trim() || !bossName.trim()) return;

    // Build stats dictionary
    const stats: Record<string, number> = {};
    if (selectedRole === 'developer') {
      stats.codingSpeed = coding;
      stats.debugging = debugging;
    } else if (selectedRole === 'artist') {
      stats.drawingSpeed = drawing;
      stats.uiDesign = uiDesign;
    } else if (selectedRole === 'sound') {
      stats.compositionSpeed = composition;
      stats.sfxDesign = sfx;
    } else {
      stats.modelingSpeed = modeling;
      stats.texturing = texturing;
    }

    const boss: BossDetails = {
      name: bossName,
      role: selectedRole,
      stats,
      traits: {
        researcher,
        crisisManagement,
        bargaining,
        leadership
      }
    };

    startNewGame(companyName, boss);
  };

  // Safe adjust function
  const adjustValue = (val: number, setVal: React.Dispatch<React.SetStateAction<number>>, inc: boolean, isBase: boolean = false, baseMin: number = 1) => {
    if (inc) {
      if (remainingPoints > 0 && val < 10) setVal(val + 1);
    } else {
      const min = isBase ? baseMin : 1;
      if (val > min) setVal(val - 1);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {!showCreator ? (
        /* --- MAIN MENU AND SAVES LIST --- */
        <div className="glass-panel max-w-2xl w-full p-8 space-y-8 border-slate-800 text-center relative overflow-hidden">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-indigo-500/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl" />

          {/* Brand Intro */}
          <div className="space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-black text-2xl text-white shadow-xl shadow-indigo-600/10 mx-auto">
              GT
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-wide m-0">GameTycoon</h1>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Kendi stüdyonuzu yönetin, efsanevi oyunlar geliştirin ve oyun dünyasının yeni devi olun!
            </p>
          </div>

          <button
            onClick={() => {
              setShowCreator(true);
              handleRoleChange('developer'); // init stats
            }}
            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 transition-all text-sm uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-white" /> Yeni Oyuna Başla
          </button>

          {/* Saves List */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest text-left border-b border-slate-800/80 pb-2">
              Kayıtlı Oyunlar ({saveSlots.slice(0, 10).length} / 10)
            </h3>

            {saveSlots.length === 0 ? (
              <div className="text-slate-500 text-xs py-8 bg-slate-950/20 border border-slate-900 rounded-xl select-none">
                Henüz kayıtlı oyununuz bulunmamaktadır.
              </div>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {saveSlots.slice(0, 10).map(slot => (
                  <div 
                    key={slot.id} 
                    className="flex justify-between items-center bg-slate-950/30 hover:bg-slate-950/50 p-4 rounded-xl border border-slate-850 hover:border-slate-800 transition-all text-left text-sm"
                  >
                    <div className="space-y-1">
                      <div className="font-bold text-slate-200">{slot.name}</div>
                      <div className="text-xs text-slate-400 flex flex-wrap gap-2">
                        <span>Şirket: <strong>{slot.companyName}</strong></span>
                        <span>&bull;</span>
                        <span>Patron: {slot.bossName}</span>
                        <span>&bull;</span>
                        <span>{slot.gameDate}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => loadGame(slot.id)}
                        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold text-xs transition-colors cursor-pointer"
                      >
                        Yükle
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteGame(slot.id);
                        }}
                        className="p-2 bg-rose-950/30 hover:bg-rose-900/40 text-rose-400 border border-rose-900/30 rounded-lg transition-colors cursor-pointer"
                        title="Kaydı Sil"
                      >
                        <Trash2 className="w-4 h-4 pointer-events-none" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* --- BOSS CHARACTER CREATOR FORM --- */
        <form onSubmit={handleStart} className="glass-panel max-w-3xl w-full p-8 space-y-6 border-slate-800 relative">
          <button
            type="button"
            onClick={() => setShowCreator(false)}
            className="absolute top-6 left-6 text-slate-400 hover:text-slate-200 flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Geri Dön
          </button>

          <div className="text-center pt-4">
            <h2 className="text-2xl font-black text-slate-100 flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-400" /> Şirket & Patron Kurulumu
            </h2>
            <p className="text-xs text-slate-400 mt-1">Stüdyonuzu ve patronunuzu özelleştirerek maceraya başlayın.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: General Inputs & Role Select */}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Şirket Adı</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Örn: Dunestar Games"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-4 py-2.5 text-slate-100 text-sm focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Patron İsmi</label>
                <input
                  type="text"
                  value={bossName}
                  onChange={(e) => setBossName(e.target.value)}
                  placeholder="Örn: Can Kaya"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-4 py-2.5 text-slate-100 text-sm focus:outline-none transition-colors"
                  required
                />
              </div>

              {/* Role pre-selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Patron Rolü (Meslek)</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'developer', label: 'Yazılımcı (+Kodlama)' },
                    { id: 'artist', label: 'Grafiker (+Tasarım)' },
                    { id: 'sound', label: 'Ses Sanatçısı (+Ses)' },
                    { id: '3d', label: '3D Modelleme (+3D)' }
                  ].map(role => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => handleRoleChange(role.id as EmployeeRole)}
                      className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                        selectedRole === role.id 
                          ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400' 
                          : 'bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-800'
                      }`}
                    >
                      {role.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Point Allocations */}
            <div className="space-y-4">
              {/* Point Pool counter */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5 uppercase">
                  <User className="w-4 h-4 text-indigo-400" /> Dağıtılabilir Yetenek Puanları
                </span>
                <span className={`font-mono text-xl font-black ${remainingPoints < 0 ? 'text-rose-500' : 'text-emerald-400'}`}>
                  {remainingPoints} / {totalPoints}
                </span>
              </div>

              {/* Stats Allocations */}
              <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-850 space-y-3.5">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Yetenekler ve Nitelikler</h4>
                
                {/* Specific stats based on selected role */}
                {selectedRole === 'developer' && (
                  <>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Kod Yazma Hızı</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(coding, setCoding, false, true, 6)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{coding}</span>
                        <button type="button" onClick={() => adjustValue(coding, setCoding, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Hata Çözme</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(debugging, setDebugging, false, true, 4)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{debugging}</span>
                        <button type="button" onClick={() => adjustValue(debugging, setDebugging, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                  </>
                )}

                {selectedRole === 'artist' && (
                  <>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Çizim Yeteneği</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(drawing, setDrawing, false, true, 6)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{drawing}</span>
                        <button type="button" onClick={() => adjustValue(drawing, setDrawing, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Arayüz/UI Tasarımı</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(uiDesign, setUiDesign, false, true, 4)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{uiDesign}</span>
                        <button type="button" onClick={() => adjustValue(uiDesign, setUiDesign, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                  </>
                )}

                {selectedRole === 'sound' && (
                  <>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Beste Yeteneği</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(composition, setComposition, false, true, 6)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{composition}</span>
                        <button type="button" onClick={() => adjustValue(composition, setComposition, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Efekt/SFX Tasarımı</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(sfx, setSfx, false, true, 4)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{sfx}</span>
                        <button type="button" onClick={() => adjustValue(sfx, setSfx, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                  </>
                )}

                {selectedRole === '3d' && (
                  <>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Modelleme Hızı</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(modeling, setModeling, false, true, 6)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{modeling}</span>
                        <button type="button" onClick={() => adjustValue(modeling, setModeling, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-300 font-medium">Kaplama/Tekstür</span>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => adjustValue(texturing, setTexturing, false, true, 4)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                        <span className="font-mono font-bold text-slate-200 w-4 text-center">{texturing}</span>
                        <button type="button" onClick={() => adjustValue(texturing, setTexturing, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                      </div>
                    </div>
                  </>
                )}

                <div className="border-t border-slate-800 my-2 pt-2" />

                {/* General Boss Attributes */}
                <div className="flex justify-between items-center text-xs">
                  <div>
                    <span className="text-slate-300 block font-medium">Araştırmacı</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Pasif RP bonusu (+2%/lvl)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => adjustValue(researcher, setResearcher, false)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                    <span className="font-mono font-bold text-slate-200 w-4 text-center">{researcher}</span>
                    <button type="button" onClick={() => adjustValue(researcher, setResearcher, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <div>
                    <span className="text-slate-300 block font-medium">Kriz Yönetimi</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Hasar koruması (-5%/lvl)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => adjustValue(crisisManagement, setCrisisManagement, false)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                    <span className="font-mono font-bold text-slate-200 w-4 text-center">{crisisManagement}</span>
                    <button type="button" onClick={() => adjustValue(crisisManagement, setCrisisManagement, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <div>
                    <span className="text-slate-300 block font-medium">Pazarlık</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Maaş & kira indirimi (-1.5%/lvl)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => adjustValue(bargaining, setBargaining, false)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                    <span className="font-mono font-bold text-slate-200 w-4 text-center">{bargaining}</span>
                    <button type="button" onClick={() => adjustValue(bargaining, setBargaining, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs">
                  <div>
                    <span className="text-slate-300 block font-medium">Yöneticilik</span>
                    <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Eleman verimliliği (+1%/lvl)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => adjustValue(leadership, setLeadership, false)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Minus className="w-3.5 h-3.5 text-slate-400" /></button>
                    <span className="font-mono font-bold text-slate-200 w-4 text-center">{leadership}</span>
                    <button type="button" onClick={() => adjustValue(leadership, setLeadership, true)} className="p-1 bg-slate-850 hover:bg-slate-800 rounded cursor-pointer"><Plus className="w-3.5 h-3.5 text-slate-400" /></button>
                  </div>
                </div>

              </div>

              {/* Start Button */}
              {remainingPoints < 0 && (
                <div className="flex items-center gap-2 text-rose-400 text-xs bg-rose-950/20 border border-rose-900/30 p-3 rounded-lg">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0" /> Yetenek puanı sınırını aştınız. Lütfen puan düşürün.
                </div>
              )}

              <button
                type="submit"
                disabled={remainingPoints < 0 || !companyName.trim() || !bossName.trim()}
                className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:from-slate-800 disabled:to-slate-800 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/10 transition-all text-sm uppercase tracking-wider cursor-pointer"
              >
                Oyunu Kur & Başla
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};

export default LandingPage;
