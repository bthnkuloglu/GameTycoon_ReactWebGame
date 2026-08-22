import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { ResearchItem } from '../types';
import { BookOpen, Award, CheckCircle2, Lock } from 'lucide-react';

const ResearchPanel: React.FC = () => {
  const { state, startResearch } = useGame();
  if (!state) return null;
  const { researchItems, researchPoints } = state;
  const [activeTab, setActiveTab] = useState<'genre' | 'topic' | 'technology'>('genre');

  // Filter research items by type
  const filteredItems = researchItems.filter(item => item.type === activeTab);

  const getTabLabel = (type: 'genre' | 'topic' | 'technology') => {
    if (type === 'genre') return 'Oyun Türleri';
    if (type === 'topic') return 'Oyun Konuları';
    return 'Teknolojiler';
  };

  return (
    <div className="space-y-6">
      {/* Research Summary Header */}
      <div className="glass-panel p-6 border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-indigo-400" /> Teknoloji ve Tasarım Araştırma Merkezi
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Yeni pazarlara açılmak ve oyun kalitenizi artırmak için araştırma puanlarınızı harcayın.
          </p>
        </div>
        <div className="bg-cyan-950/30 border border-cyan-500/30 px-4 py-2 rounded-lg text-right">
          <div className="text-xs text-cyan-500 font-semibold uppercase">Mevcut Araştırma Puanı</div>
          <div className="font-mono text-xl font-bold text-cyan-400 flex items-center gap-1.5 justify-end">
            <Award className="w-5 h-5" /> {researchPoints} RP
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="flex bg-slate-900/60 p-1 rounded-lg border border-slate-800 gap-1">
        {(['genre', 'topic', 'technology'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 text-center text-sm font-semibold rounded-md transition-all ${
              activeTab === tab 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {getTabLabel(tab)}
          </button>
        ))}
      </div>

      {/* Research Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredItems.map(item => {
          const canAfford = researchPoints >= item.cost;
          return (
            <div 
              key={item.id} 
              className={`glass-panel p-5 border-slate-800 flex flex-col justify-between gap-4 transition-all duration-300 ${
                item.unlocked ? 'border-indigo-500/20 bg-slate-900/40' : 'bg-slate-900/60'
              }`}
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-slate-100 text-base">{item.name}</h3>
                  {item.unlocked ? (
                    <span className="text-emerald-400 flex items-center gap-1 text-xs font-semibold bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-500/20">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Açık
                    </span>
                  ) : (
                    <span className="font-mono text-cyan-400 font-bold text-xs bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-500/20">
                      {item.cost} RP
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>

              {/* Research Action Button */}
              {!item.unlocked ? (
                <button
                  onClick={() => startResearch(item.id)}
                  disabled={!canAfford}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg text-sm font-semibold transition-colors disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-4 h-4" /> Araştır
                </button>
              ) : (
                <div className="w-full py-2 bg-slate-950/40 border border-slate-800 text-slate-500 rounded-lg text-sm font-semibold text-center select-none">
                  Kullanıma Hazır
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResearchPanel;
