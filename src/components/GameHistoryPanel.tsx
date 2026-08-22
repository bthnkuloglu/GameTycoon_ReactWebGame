import React from 'react';
import { useGame } from '../context/GameContext';
import { History, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const GameHistoryPanel: React.FC = () => {
  const { state } = useGame();
  if (!state) return null;
  const { gameHistory } = state;

  return (
    <div className="space-y-6">
      {/* Summary stats */}
      <div className="glass-panel p-6 border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <History className="w-6 h-6 text-indigo-400" /> Çıkarılan Oyunlar Geçmişi
          </h2>
          <p className="text-sm text-slate-400 mt-1">Stüdyonuzun bugüne kadar piyasaya sürdüğü tüm oyunlar.</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400 font-semibold uppercase">Toplam Yayınlanan</div>
          <div className="font-mono text-xl font-bold text-indigo-400">{gameHistory.length} Oyun</div>
        </div>
      </div>

      {/* History List */}
      {gameHistory.length === 0 ? (
        <div className="glass-panel p-8 text-center text-slate-400">
          Henüz hiç oyun yayınlamadınız. İlk oyununuzu geliştirmek için "Geliştirme" sekmesini kullanın.
        </div>
      ) : (
        <div className="space-y-4">
          {gameHistory.map((game) => {
            const netProfit = game.totalRevenue - game.totalCost;
            const isProfit = netProfit >= 0;

            return (
              <div key={game.id} className="glass-panel p-5 border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-100 text-base">{game.name}</h3>
                  <div className="flex flex-wrap gap-2 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                    <span>{game.genreName}</span>
                    <span>&bull;</span>
                    <span>{game.topicName}</span>
                    <span>&bull;</span>
                    <span>{game.platformName}</span>
                    <span>&bull;</span>
                    <span>{game.releaseDate}</span>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 w-full md:w-auto">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Skor</span>
                    <span className="font-mono text-amber-400 font-bold text-sm">
                      {game.overallScore.toFixed(1)} / 10
                    </span>
                  </div>

                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Satılan Kopya</span>
                    <span className="font-mono text-slate-200 font-bold text-sm">
                      {game.totalSales.toLocaleString()} adet
                    </span>
                  </div>

                  <div className="text-left md:text-right col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Net Kâr / Zarar</span>
                    <span className={`font-mono font-bold text-sm flex items-center justify-start sm:justify-end gap-0.5 ${isProfit ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isProfit ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                      <DollarSign className="w-3.5 h-3.5" /> {Math.abs(netProfit).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default GameHistoryPanel;
