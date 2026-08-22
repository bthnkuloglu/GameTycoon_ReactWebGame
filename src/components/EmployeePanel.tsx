import React from 'react';
import { useGame } from '../context/GameContext';
import { Employee, EmployeeRole } from '../types';
import { Briefcase, DollarSign, Star } from 'lucide-react';

const EmployeePanel: React.FC = () => {
  const { state, hireEmployee } = useGame();
  if (!state) return null;
  const { applicantPool, currentOffice, employees } = state;

  // Stat isimlerini Türkçe karşılıkları ile eşleştir
  const getStatLabel = (role: EmployeeRole, key: string): string => {
    const labels: Record<string, string> = {
      // Developer
      codingSpeed: 'Kod Hızı',
      architecture: 'Yazılım Mimarisi',
      debugging: 'Hata Çözme',
      stressManagement: 'Stres Yönetimi',
      techAdaptability: 'Teknoloji Uyumu',
      // Artist
      drawingSpeed: 'Çizim Hızı',
      colorTheory: 'Renk Teorisi',
      uiDesign: 'Arayüz Tasarımı',
      creativity: 'Yaratıcılık',
      detailOrientation: 'Detaycılık',
      // Sound
      compositionSpeed: 'Beste Hızı',
      sfxDesign: 'SFX Efekt',
      mixing: 'Ses Miksajı',
      rhythmSense: 'Ritim Duygusu',
      instrumentKnowledge: 'Enstrüman Bilgisi',
      // 3D
      modelingSpeed: 'Modelleme Hızı',
      texturing: 'Tekstür/Kaplama',
      riggingAnimation: 'Rig/Animasyon',
      polyOptimization: 'Optimizasyon',
      lighting: 'Işıklandırma'
    };
    return labels[key] || key;
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="glass-panel p-6 border-slate-800 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-indigo-400" /> İşe Alım Pazarı
          </h2>
          <p className="text-sm text-slate-400 mt-1">Stüdyonuzu büyütmek için yeni adayları değerlendirin.</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Kapasite Durumu</div>
          <div className="font-mono text-lg font-bold text-indigo-400">
            {employees.length} / {currentOffice.capacity}
          </div>
        </div>
      </div>

      {/* Applicant Cards List */}
      {applicantPool.length === 0 ? (
        <div className="glass-panel p-8 text-center text-slate-400">
          Şu an başvuran yeni bir aday bulunmuyor. Bir sonraki ay aday havuzu yenilenecektir.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {applicantPool.map((applicant) => (
            <div key={applicant.id} className="glass-panel p-5 border-slate-800 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {/* Applicant Title */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-100 text-base">{applicant.name}</h3>
                    <span className="inline-block mt-1 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-indigo-950 text-indigo-400 border border-indigo-500/20">
                      {applicant.role.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-500 font-semibold uppercase block">Maaş Beklentisi</span>
                    <span className="font-mono text-emerald-400 font-bold text-sm flex items-center justify-end">
                      <DollarSign className="w-4 h-4" /> {applicant.salary.toLocaleString()}/ay
                    </span>
                  </div>
                </div>

                {/* Specific 1-10 Stats Grid */}
                <div className="bg-slate-950/40 p-3 rounded-lg border border-slate-800/60 space-y-2">
                  <div className="text-xs font-semibold text-slate-400 border-b border-slate-800 pb-1">Nitelikler (1-10)</div>
                  <div className="grid grid-cols-1 gap-2 pt-1">
                    {Object.entries(applicant.stats).map(([key, val]) => (
                      <div key={key} className="flex justify-between items-center text-xs">
                        <span className="text-slate-400">{getStatLabel(applicant.role, key)}</span>
                        <div className="flex items-center gap-2">
                          {/* Progress Bar (Visual) */}
                          <div className="w-24 bg-slate-800 h-1.5 rounded-full overflow-hidden hidden sm:block">
                            <div 
                              className="bg-indigo-500 h-full rounded-full" 
                              style={{ width: `${(val / 10) * 100}%` }}
                            />
                          </div>
                          <span className="font-mono font-bold text-slate-200 w-4 text-right">{val}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recruitment Action */}
              <button
                onClick={() => hireEmployee(applicant)}
                disabled={employees.length >= currentOffice.capacity}
                className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
              >
                <Star className="w-4 h-4" /> İşe Al
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeePanel;
