import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { INITIAL_PLATFORMS } from '../data/initialData';
import { Code2, Paintbrush, Music, Box, Bug, CheckSquare, Sparkles, Zap, Megaphone, Newspaper, Video, Globe } from 'lucide-react';

const DevelopmentPanel: React.FC = () => {
  const { state, startDevelopment, developProjectStep, releaseGame, runMarketingCampaign } = useGame();

  if (!state) return null;
  const { activeProject, researchItems, money } = state;

  // Form State (for starting new project)
  const [gameName, setGameName] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('p_com');
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);

  // Release Marketing State
  const [releaseMarketing, setReleaseMarketing] = useState<'none' | 'low' | 'medium' | 'high'>('none');

  // Filter research items that are unlocked
  const unlockedGenres = researchItems.filter(r => r.type === 'genre' && r.unlocked);
  const unlockedTopics = researchItems.filter(r => r.type === 'topic' && r.unlocked);
  const unlockedTechs = researchItems.filter(r => r.type === 'technology' && r.unlocked);

  const handleTechChange = (techId: string) => {
    setSelectedTechs(prev =>
      prev.includes(techId) ? prev.filter(t => t !== techId) : [...prev, techId]
    );
  };

  const handleStartProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gameName.trim() || !selectedGenre || !selectedTopic) return;
    
    startDevelopment(gameName, selectedGenre, selectedTopic, selectedPlatform, selectedTechs);
    
    // Clear inputs
    setGameName('');
    setSelectedGenre('');
    setSelectedTopic('');
    setSelectedTechs([]);
    setReleaseMarketing('none');
  };

  // Development Time calculation
  // Base: 8 weeks. Each tech adds 2 weeks.
  const getProjectTargetWeeks = () => {
    if (!activeProject) return 8;
    return 8 + activeProject.selectedTechs.length * 2;
  };

  const targetWeeks = getProjectTargetWeeks();
  const devTimeWeeks = activeProject ? activeProject.devTimeWeeks : 0;
  const progressPercent = activeProject ? Math.min(100, Math.round((devTimeWeeks / targetWeeks) * 100)) : 0;
  const isDevelopmentFinished = progressPercent >= 100;

  return (
    <div className="glass-panel p-6 border-slate-800">
      {!activeProject ? (
        /* --- 1. NEW GAME DEVELOPMENT FORM --- */
        <form onSubmit={handleStartProject} className="space-y-6">
          <div className="text-left">
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" /> Yeni Oyun Projesi Başlat
            </h2>
            <p className="text-xs text-slate-400 mt-1">Geliştirmek istediğiniz oyunun tüm parametrelerini yapılandırın.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title & Platform */}
            <div className="space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Oyun İsmi</label>
                <input
                  type="text"
                  value={gameName}
                  onChange={(e) => setGameName(e.target.value)}
                  placeholder="örn: Grand Steal Wagon V"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-4 py-2 text-slate-100 text-xs focus:outline-none transition-colors"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Hedef Platform (Konsol)</label>
                <select
                  value={selectedPlatform}
                  onChange={(e) => setSelectedPlatform(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-lg px-4 py-2 text-slate-100 text-xs focus:outline-none transition-colors"
                >
                  {INITIAL_PLATFORMS.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Genre & Topic selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Oyun Türü</label>
                <div className="space-y-2 max-h-[140px] overflow-y-auto bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                  {unlockedGenres.map(genre => (
                    <label key={genre.id} className="flex items-center gap-2 text-xs text-slate-300 hover:text-slate-100 cursor-pointer">
                      <input
                        type="radio"
                        name="genre"
                        value={genre.id}
                        checked={selectedGenre === genre.id}
                        onChange={() => setSelectedGenre(genre.id)}
                        className="accent-indigo-500 cursor-pointer"
                        required
                      />
                      {genre.name}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Konu / Tema</label>
                <div className="space-y-2 max-h-[140px] overflow-y-auto bg-slate-950/40 p-2.5 rounded-lg border border-slate-900">
                  {unlockedTopics.map(topic => (
                    <label key={topic.id} className="flex items-center gap-2 text-xs text-slate-300 hover:text-slate-100 cursor-pointer">
                      <input
                        type="radio"
                        name="topic"
                        value={topic.id}
                        checked={selectedTopic === topic.id}
                        onChange={() => setSelectedTopic(topic.id)}
                        className="accent-indigo-500 cursor-pointer"
                        required
                      />
                      {topic.name}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Engine Technologies Checkboxes */}
          <div className="text-left">
            <label className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">Motor Teknolojileri ve Özellikler</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-950/30 p-4 rounded-xl border border-slate-900">
              {unlockedTechs.length === 0 ? (
                <div className="text-slate-500 text-xs col-span-full text-center">Henüz ekstra teknoloji araştırılmadı.</div>
              ) : (
                unlockedTechs.map(tech => (
                  <label key={tech.id} className="flex items-center gap-2.5 p-2 rounded bg-slate-950/40 border border-slate-900 hover:border-slate-800 cursor-pointer text-xs text-slate-300">
                    <input
                      type="checkbox"
                      checked={selectedTechs.includes(tech.id)}
                      onChange={() => handleTechChange(tech.id)}
                      className="rounded accent-indigo-500 cursor-pointer"
                    />
                    {tech.name}
                  </label>
                ))
              )}
            </div>
          </div>

          {/* Start Trigger */}
          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl font-bold shadow-lg shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 transition-all text-xs uppercase tracking-wider cursor-pointer"
          >
            Geliştirmeye Başla
          </button>
        </form>
      ) : (
        /* --- 2. ACTIVE GAME DEVELOPMENT VIEW --- */
        <div className="space-y-6">
          <div className="flex justify-between items-start border-b border-slate-850 pb-4">
            <div className="text-left">
              <span className="text-[9px] uppercase font-bold tracking-wider text-indigo-400 bg-indigo-950/40 px-2.5 py-1 rounded border border-indigo-500/20">
                Geliştirme Aşamasında
              </span>
              <h2 className="text-lg font-bold text-slate-100 mt-2">{activeProject.name}</h2>
              <p className="text-xs text-slate-400 mt-1">Platform: {activeProject.platformId.toUpperCase()}</p>
            </div>
            
            <div className="text-right">
              <span className="text-[10px] text-slate-500 font-semibold uppercase block">Süreç</span>
              <span className="font-mono text-slate-200 font-bold text-sm">
                Hafta {devTimeWeeks} / {targetWeeks}
              </span>
            </div>
          </div>

          {/* Hype Level Display & Pre-release Marketing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            {/* Preparation Progress Bar */}
            <div className="md:col-span-2 space-y-2 text-left">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400 font-semibold uppercase tracking-wider">Hazırlanma İlerlemesi</span>
                <span className="font-mono font-bold text-indigo-400">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden p-0.5 border border-slate-900">
                <div 
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full rounded-full transition-all duration-300 relative"
                  style={{ width: `${progressPercent}%` }}
                >
                  <div className="absolute top-0 right-0 bottom-0 w-2 bg-white/20 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Hype Counter */}
            <div className="bg-slate-950/40 p-3 rounded-xl border border-slate-900 flex justify-between items-center text-left">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-indigo-950/50 rounded-lg text-indigo-400">
                  <Megaphone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[9px] text-slate-500 font-semibold uppercase block">Duyuru / Hype</span>
                  <span className="text-xs font-bold text-slate-300">Tanıtım Buzz</span>
                </div>
              </div>
              <span className="font-mono text-base font-black text-indigo-400">
                %{activeProject.hype || 0}
              </span>
            </div>
          </div>

          {/* Pre-release Marketing campaigns */}
          <div className="glass-panel p-4 border-slate-900 text-left space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Megaphone className="w-4 h-4 text-indigo-400" /> Yayın Öncesi Duyuru ve Reklam Kampanyaları
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => runMarketingCampaign('press')}
                disabled={money < 1500}
                className="p-3 bg-slate-950/40 hover:bg-slate-950/70 disabled:opacity-40 border border-slate-900 hover:border-slate-800 rounded-lg flex flex-col justify-between items-start gap-1 cursor-pointer transition-all disabled:cursor-not-allowed"
              >
                <Newspaper className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-200 font-semibold text-xs mt-1">Basın Bülteni</span>
                <span className="text-[9px] text-slate-400 leading-relaxed">Maliyet: $1,500 &bull; Hype: +15</span>
              </button>

              <button
                type="button"
                onClick={() => runMarketingCampaign('trailer')}
                disabled={money < 4000}
                className="p-3 bg-slate-950/40 hover:bg-slate-950/70 disabled:opacity-40 border border-slate-900 hover:border-slate-800 rounded-lg flex flex-col justify-between items-start gap-1 cursor-pointer transition-all disabled:cursor-not-allowed"
              >
                <Video className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-200 font-semibold text-xs mt-1">Fragman Yayınla</span>
                <span className="text-[9px] text-slate-400 leading-relaxed">Maliyet: $4,000 &bull; Hype: +35</span>
              </button>

              <button
                type="button"
                onClick={() => runMarketingCampaign('expo')}
                disabled={money < 10000}
                className="p-3 bg-slate-950/40 hover:bg-slate-950/70 disabled:opacity-40 border border-slate-900 hover:border-slate-800 rounded-lg flex flex-col justify-between items-start gap-1 cursor-pointer transition-all disabled:cursor-not-allowed"
              >
                <Globe className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-200 font-semibold text-xs mt-1">Fuar Standı Aç</span>
                <span className="text-[9px] text-slate-400 leading-relaxed">Maliyet: $10,000 &bull; Hype: +80</span>
              </button>
            </div>
          </div>

          {/* Development Stats Progress */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Coding */}
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-center space-y-1">
              <Code2 className="w-5 h-5 text-sky-400 mx-auto" />
              <div className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Kod</div>
              <div className="font-mono text-base font-extrabold text-sky-400">
                {activeProject.progress.coding} <span className="text-[10px] text-slate-600">/ {activeProject.targetPoints.coding}</span>
              </div>
            </div>

            {/* Graphics */}
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-center space-y-1">
              <Paintbrush className="w-5 h-5 text-emerald-400 mx-auto" />
              <div className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Görsel</div>
              <div className="font-mono text-base font-extrabold text-emerald-400">
                {activeProject.progress.graphics} <span className="text-[10px] text-slate-600">/ {activeProject.targetPoints.graphics}</span>
              </div>
            </div>

            {/* Sound */}
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-center space-y-1">
              <Music className="w-5 h-5 text-amber-400 mx-auto" />
              <div className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Ses</div>
              <div className="font-mono text-base font-extrabold text-amber-400">
                {activeProject.progress.sound} <span className="text-[10px] text-slate-600">/ {activeProject.targetPoints.sound}</span>
              </div>
            </div>

            {/* 3D Design */}
            <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-900 text-center space-y-1">
              <Box className="w-5 h-5 text-purple-400 mx-auto" />
              <div className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">3D</div>
              <div className="font-mono text-base font-extrabold text-purple-400">
                {activeProject.progress.d3} <span className="text-[10px] text-slate-600">/ {activeProject.targetPoints.d3}</span>
              </div>
            </div>
          </div>

          {/* Bugs Counter */}
          <div className="flex items-center justify-between bg-rose-950/10 border border-rose-900/20 p-4 rounded-xl">
            <div className="flex items-center gap-3 text-left">
              <div className="p-2 bg-rose-950/40 border border-rose-500/20 rounded-lg text-rose-400">
                <Bug className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-rose-300 text-xs">Biriken Hatalar (Bugs)</h4>
                <p className="text-[10px] text-rose-400/60 mt-0.5">Yayınlamadan önce hataları çözmek inceleme puanlarını artırır.</p>
              </div>
            </div>
            <div className="font-mono text-xl font-bold text-rose-400">{activeProject.bugs}</div>
          </div>

          {/* Launch Marketing Selector (shown when finished) */}
          {isDevelopmentFinished && (
            <div className="glass-panel p-4 border-slate-900 text-left space-y-3 animate-in fade-in duration-200">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">Lansman Reklam ve Kampanya Seçeneği</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'none', label: 'Reklamsız', desc: 'Maliyet: $0 &bull; Etki yok' },
                  { id: 'low', label: 'Hafif Lansman', desc: 'Maliyet: $2,000 &bull; Satış: +15%' },
                  { id: 'medium', label: 'Sosyal Medya', desc: 'Maliyet: $6,000 &bull; Satış: +30%' },
                  { id: 'high', label: 'Billboard/TV', desc: 'Maliyet: $15,000 &bull; Satış: +60%' }
                ].map(campaign => (
                  <button
                    key={campaign.id}
                    type="button"
                    onClick={() => setReleaseMarketing(campaign.id as any)}
                    className={`p-2.5 rounded-lg border text-left flex flex-col justify-between transition-all cursor-pointer ${
                      releaseMarketing === campaign.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-indigo-400'
                        : 'bg-slate-950/50 border-slate-900 text-slate-400 hover:border-slate-800'
                    }`}
                  >
                    <span className="font-bold text-xs">{campaign.label}</span>
                    <span className="text-[9px] text-slate-500 leading-relaxed mt-1" dangerouslySetInnerHTML={{ __html: campaign.desc }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Development Action Triggers */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={developProjectStep}
              className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700/50 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Hataları Gider (Debug)
            </button>
            <button
              onClick={() => {
                releaseGame(releaseMarketing);
              }}
              disabled={!isDevelopmentFinished}
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed shadow-lg shadow-indigo-600/10"
            >
              {isDevelopmentFinished ? (
                <>
                  <Zap className="w-4 h-4 animate-pulse text-amber-300" /> Oyunu Yayınla
                </>
              ) : (
                'Geliştirme Devam Ediyor...'
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DevelopmentPanel;
