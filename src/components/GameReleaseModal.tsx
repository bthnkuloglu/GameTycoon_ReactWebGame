import React from 'react';
import { ReleasedGame } from '../types';
import { X, Award, ThumbsUp, Star } from 'lucide-react';

interface GameReleaseModalProps {
  game: ReleasedGame | null;
  onClose: () => void;
}

const GameReleaseModal: React.FC<GameReleaseModalProps> = ({ game, onClose }) => {
  if (!game) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-panel max-w-xl w-full bg-slate-900 border-slate-800 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Decorative background glow */}
        <div className="absolute -top-12 -left-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="text-center space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/20">
              Oyun Başarıyla Çıktı!
            </span>
            <h2 className="text-2xl font-bold text-slate-100">{game.name}</h2>
            <p className="text-xs text-slate-400">
              {game.genreName} &bull; {game.topicName} &bull; {game.platformName}
            </p>
          </div>

          {/* Overall Review Score */}
          <div className="bg-slate-950/60 rounded-xl p-4 border border-slate-850 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-amber-950/30 border border-amber-500/20 rounded-lg text-amber-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-slate-200 text-sm">Ortalama Puan</h3>
                <p className="text-xs text-slate-400 mt-0.5">Basın kuruluşlarının verdiği puanların ortalaması.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <span className="font-mono text-3xl font-black text-amber-400">{game.overallScore.toFixed(1)}</span>
              <span className="text-slate-500 font-medium">/ 10</span>
            </div>
          </div>

          {/* Critic Reviews Grid */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Dergi Değerlendirmeleri</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {game.reviews.map((rev, idx) => (
                <div key={idx} className="bg-slate-950/30 p-3 rounded-lg border border-slate-850 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-300">{rev.criticName}</span>
                    <span className="font-mono text-xs font-bold text-amber-400 flex items-center gap-0.5">
                      <Star className="w-3.5 h-3.5 fill-amber-400/20 text-amber-400" /> {rev.score}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 italic">"{rev.comment}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Market Status Forecast */}
          <div className="pt-4 border-t border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-400">Geliştirme Maliyeti: <strong className="font-mono text-slate-300">${game.totalCost.toLocaleString()}</strong></span>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold transition-all text-xs flex items-center gap-1"
            >
              <ThumbsUp className="w-4 h-4" /> Satışları İzle
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GameReleaseModal;
