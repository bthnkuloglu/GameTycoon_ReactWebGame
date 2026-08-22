import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { Users, ShieldCheck, Trophy, Landmark, Filter, Star, Box, Sparkles } from 'lucide-react';

type SubTabType = 'leaderboard' | 'market';

const RivalPanel: React.FC = () => {
  const { state } = useGame();
  const [subTab, setSubTab] = useState<SubTabType>('leaderboard');
  const [marketFilter, setMarketFilter] = useState<'all' | 'year' | 'month'>('all');

  if (!state) return null;
  const { rivals, fans, companyName, marketHistory, currentDate } = state;

  // Build leaderboard combining Player and Rivals
  const leaderboard = [
    { name: `${companyName} (Siz)`, fans, isPlayer: true },
    ...rivals.map(r => ({ name: r.name, fans: r.fans, isPlayer: false }))
  ].sort((a, b) => b.fans - a.fans);

  // Filter market history
  const filteredMarket = (marketHistory || []).filter(game => {
    if (marketFilter === 'month') {
      return game.year === currentDate.year && game.month === currentDate.month;
    }
    if (marketFilter === 'year') {
      return game.year === currentDate.year;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Overview header */}
      <div className="glass-panel p-6 border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" /> Sektör Rekabet ve Pazar Takibi
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Diğer stüdyolarla hayran rekabetinizi takip edin ve oyun pazarındaki tüm yayınları inceleyin.
          </p>
        </div>

        {/* Sub Tab Switcher */}
        <div className="flex bg-slate-950/60 p-1 rounded-lg border border-slate-800 gap-1 self-stretch md:self-auto">
          <button
            onClick={() => setSubTab('leaderboard')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              subTab === 'leaderboard' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Liderlik & Rakipler
          </button>
          <button
            onClick={() => setSubTab('market')}
            className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
              subTab === 'market' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Piyasa Analizi
          </button>
        </div>
      </div>

      {subTab === 'leaderboard' ? (
        /* --- SUB-TAB 1: LEADERBOARD & RIVAL ACTIVITIES --- */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Fan Leaderboard Standings */}
          <div className="glass-panel p-5 border-slate-800 space-y-4 lg:col-span-1">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 border-b border-slate-850 pb-2 uppercase tracking-wider text-left">
              <Users className="w-4 h-4 text-indigo-400" /> Hayran Liderlik Tablosu
            </h3>

            <div className="space-y-2">
              {leaderboard.map((item, index) => {
                const rank = index + 1;
                return (
                  <div 
                    key={index} 
                    className={`flex justify-between items-center p-3 rounded-lg border text-xs ${
                      item.isPlayer 
                        ? 'bg-indigo-950/20 border-indigo-500/40 font-bold' 
                        : 'bg-slate-950/30 border-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center font-mono font-bold text-[10px] ${
                        rank === 1 ? 'bg-amber-400 text-slate-950' : 
                        rank === 2 ? 'bg-slate-300 text-slate-950' : 
                        rank === 3 ? 'bg-amber-700 text-slate-100' : 'bg-slate-900 text-slate-400'
                      }`}>
                        {rank}
                      </span>
                      <span className={item.isPlayer ? 'text-indigo-400' : 'text-slate-300'}>{item.name}</span>
                    </div>
                    <span className="font-mono text-slate-200">{item.fans.toLocaleString()} Fan</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Rival Companies details */}
          <div className="glass-panel p-5 border-slate-800 space-y-4 lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 border-b border-slate-850 pb-2 uppercase tracking-wider text-left">
              <ShieldCheck className="w-4 h-4 text-indigo-400" /> Rakip Stüdyo Faaliyetleri
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rivals.map(rival => (
                <div key={rival.id} className="bg-slate-950/30 p-4 rounded-xl border border-slate-900 space-y-3 flex flex-col justify-between">
                  <div className="space-y-1.5 text-left">
                    <h4 className="font-bold text-slate-200 text-sm">{rival.name}</h4>
                    <div className="text-[10px] text-slate-500 font-semibold uppercase flex gap-4">
                      <span>Toplam Oyun: {rival.gamesReleased}</span>
                      <span>Fan: {rival.fans.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="border-t border-slate-850 my-2 pt-2 text-left" />

                  {rival.latestRelease ? (
                    <div className="bg-slate-950/50 p-2.5 rounded-lg border border-slate-900 space-y-1 text-left">
                      <span className="text-[9px] font-bold text-cyan-400 bg-cyan-950/20 border border-cyan-500/25 px-1.5 py-0.5 rounded uppercase">
                        Son Çıkan Oyun
                      </span>
                      <div className="font-bold text-slate-300 text-xs mt-1">{rival.latestRelease.name}</div>
                      <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono mt-1">
                        <span>Puan: <strong className="text-amber-400">{rival.latestRelease.score}/10</strong></span>
                        <span>{rival.latestRelease.date}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="text-[10px] text-slate-500 italic py-2 text-left">
                      Henüz pazara oyun sürmediler (Geliştiriliyor).
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* --- SUB-TAB 2: MARKET RELEASES FEED (PİYASA ANALİZİ) --- */
        <div className="glass-panel p-5 border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-850 pb-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 uppercase tracking-wider text-left">
              <Landmark className="w-4 h-4 text-indigo-400" /> Oyun Pazarı Yayın Akışı
            </h3>

            {/* Filter buttons */}
            <div className="flex bg-slate-950/60 p-1 rounded-lg border border-slate-900 gap-1 text-xs">
              <button
                onClick={() => setMarketFilter('all')}
                className={`px-3 py-1 rounded transition-all cursor-pointer ${
                  marketFilter === 'all' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Tüm Zamanlar
              </button>
              <button
                onClick={() => setMarketFilter('year')}
                className={`px-3 py-1 rounded transition-all cursor-pointer ${
                  marketFilter === 'year' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Bu Yıl Çıkanlar
              </button>
              <button
                onClick={() => setMarketFilter('month')}
                className={`px-3 py-1 rounded transition-all cursor-pointer ${
                  marketFilter === 'month' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Bu Ay Çıkanlar
              </button>
            </div>
          </div>

          {/* Releases List table */}
          {filteredMarket.length === 0 ? (
            <div className="text-slate-500 text-xs py-12 text-center select-none italic">
              Bu filtreleme kriterlerine uygun yayınlanmış oyun kaydı bulunmuyor.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-850 text-slate-500 font-semibold uppercase tracking-wider">
                    <th className="py-2.5 px-3">Oyun Adı</th>
                    <th className="py-2.5 px-3">Geliştirici</th>
                    <th className="py-2.5 px-3 text-center">Skor</th>
                    <th className="py-2.5 px-3 text-center">Platform</th>
                    <th className="py-2.5 px-3 text-center">Çıkış Tarihi</th>
                    <th className="py-2.5 px-3 text-right">Tahmini Satış</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-850/50 text-slate-300">
                  {filteredMarket.map((game) => (
                    <tr key={game.id} className="hover:bg-slate-950/20 transition-all">
                      <td className="py-3 px-3 font-bold text-slate-200">{game.name}</td>
                      <td className="py-3 px-3">
                        {game.publisher.includes('(Siz)') ? (
                          <span className="text-indigo-400 font-semibold">{game.publisher}</span>
                        ) : (
                          <span>{game.publisher}</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className="font-mono font-bold text-amber-400 flex items-center justify-center gap-0.5">
                          <Star className="w-3 h-3 fill-amber-400/10 text-amber-400" /> {game.score}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center font-mono text-[10px] text-slate-400">{game.platform}</td>
                      <td className="py-3 px-3 text-center text-slate-400">Yıl {game.year}, Ay {game.month}</td>
                      <td className="py-3 px-3 text-right font-mono text-slate-200 font-semibold">
                        {game.sales.toLocaleString()} adet
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default RivalPanel;
