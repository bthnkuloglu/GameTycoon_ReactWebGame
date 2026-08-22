import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { GameState, Employee, Office, GameProject, ResearchItem, ReleasedGame, BossDetails, SaveSlotMetadata, LogEntry, RandomEvent, RivalCompany } from '../types';
import { INITIAL_OFFICES, INITIAL_RESEARCH_ITEMS, INITIAL_APPLICANT_POOL, INITIAL_RIVALS, OFFICE_UPGRADE_ITEMS, generateRandomEmployee } from '../data/initialData';

interface GameContextType {
  state: GameState | null;
  saveSlots: SaveSlotMetadata[];
  activeSlotId: string | null;
  loadGame: (slotId: string) => void;
  saveGame: (customName: string) => void;
  deleteGame: (slotId: string) => void;
  startNewGame: (companyName: string, boss: BossDetails) => void;
  exitToMainMenu: () => void;
  changeGameSpeed: (speed: 'pause' | 'normal' | 'fast') => void;
  hireEmployee: (employee: Employee) => void;
  fireEmployee: (employeeId: string) => void;
  upgradeOffice: (officeId: string) => void;
  startResearch: (researchId: string) => void;
  startDevelopment: (name: string, genreId: string, topicId: string, platformId: string, selectedTechs: string[]) => void;
  developProjectStep: () => void;
  releaseGame: (marketingType: 'none' | 'low' | 'medium' | 'high') => void;
  skipWeek: () => void;
  skipYear: () => void;
  dismissReleaseModal: () => void;
  newReleaseToShow: ReleasedGame | null;
  purchaseOfficeUpgrade: (upgradeId: string) => void;
  dismissEventModal: () => void;
  runMarketingCampaign: (campaignType: 'press' | 'trailer' | 'expo') => void;
}

const METADATA_KEY = 'gametycoon_save_slots';

const GameContext = createContext<GameContextType | undefined>(undefined);

const RIVAL_PARODY_GAMES: Record<string, string[]> = {
  rival_dunestar: ['Grand Steal Wagon V', 'Red Alive Redemption II', 'Bullyboy', 'Grand Steal Wagon IV', 'Table Tennis Parody'],
  rival_tubisoft: ['Silent Stabber: Valhalla', 'Far Crybaby 6', 'Watch Puppies: Legion', 'Silent Stabber: Odyssey', 'Just Dance Parody'],
  rival_digital_arts: ['FOFA 2026', 'Need for Speeding: Unbound', 'SimPeople 4', 'FOFA 2025', 'Mass Effect Parody'],
  rival_bathhouse: ['Cloudrim Special Edition', 'Fallout Shelter Online', 'Ancient Scroll VI', 'Doom Parody', 'Dishonored Parody'],
  rival_dvd_projekt: ['The Hexer III: Wild Hunt', 'Netpunk 2088', 'The Hexer II', 'Netpunk: Phantom Liberty']
};

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<GameState | null>(null);
  const [saveSlots, setSaveSlots] = useState<SaveSlotMetadata[]>([]);
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);
  const [newReleaseToShow, setNewReleaseToShow] = useState<ReleasedGame | null>(null);

  // --- Load Save Slots List Metadata ---
  useEffect(() => {
    const raw = localStorage.getItem(METADATA_KEY);
    if (raw) {
      try {
        setSaveSlots(JSON.parse(raw));
      } catch (e) {
        console.error('Save slots load error:', e);
      }
    }
  }, []);

  // --- Auto-Save on State change ---
  useEffect(() => {
    if (state && activeSlotId) {
      localStorage.setItem(`gametycoon_save_${activeSlotId}`, JSON.stringify(state));
      
      // Update metadata list
      setSaveSlots(prev => {
        const index = prev.findIndex(s => s.id === activeSlotId);
        const updatedMetadata: SaveSlotMetadata = {
          id: activeSlotId,
          name: prev[index]?.name || 'Otomatik Kayıt',
          companyName: state.companyName,
          bossName: state.boss.name,
          date: new Date().toLocaleDateString('tr-TR') + ' ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          gameDate: `Yıl ${state.currentDate.year}, Ay ${state.currentDate.month}, H. ${state.currentDate.week}`
        };

        const nextSlots = [...prev];
        if (index > -1) {
          nextSlots[index] = updatedMetadata;
        } else {
          nextSlots.unshift(updatedMetadata);
        }
        localStorage.setItem(METADATA_KEY, JSON.stringify(nextSlots));
        return nextSlots;
      });
    }
  }, [state, activeSlotId]);

  // --- Main Time Tick Effect ---
  useEffect(() => {
    if (!state || state.gameSpeed === 'pause' || state.activeEvent !== null) return;

    const intervalTime = state.gameSpeed === 'fast' ? 1000 : 3000;
    const timer = setInterval(() => {
      tickGame();
    }, intervalTime);

    return () => clearInterval(timer);
  }, [state?.gameSpeed, state?.currentDate, state?.activeProject, state?.activeEvent]);

  // --- COLORED NEWS LOG HELPERS ---
  const addColoredLog = (text: string, type: 'info' | 'success' | 'warning' | 'error') => {
    setState(prev => {
      if (!prev) return null;
      const gameDate = `Yıl ${prev.currentDate.year}, Ay ${prev.currentDate.month}, H. ${prev.currentDate.week}`;
      const newEntry: LogEntry = {
        id: `log_${Date.now()}_${Math.random()}`,
        text,
        type,
        date: gameDate
      };
      return {
        ...prev,
        log: [newEntry, ...prev.log.slice(0, 49)]
      };
    });
  };

  const addNotification = (message: string) => {
    setState(prev => {
      if (!prev) return null;
      return {
        ...prev,
        notifications: [message, ...prev.notifications.slice(0, 29)]
      };
    });
  };

  // --- CORE GAME TIME TICK ---
  const tickGame = () => {
    setState(prev => {
      if (!prev) return null;

      let nextMarketHistory = Array.isArray(prev.marketHistory) ? [...prev.marketHistory] : [];

      // 1. Time Advancement
      let { year, month, week } = prev.currentDate;
      week += 1;
      if (week > 4) {
        week = 1;
        month += 1;
      }
      if (month > 12) {
        month = 1;
        year += 1;
      }
      const nextDate = { year, month, week };

      // 2. Boss Traits & Office Upgrades Calculations
      // Bargaining (Pazarlık) reduces rents & salaries by 1.5% per level (max 15%)
      const costReductionFactor = 1 - (prev.boss.traits.bargaining * 0.015);
      
      // Office upgrades checks
      const hasChairs = prev.purchasedUpgrades.includes('upg_chairs');
      const hasMonitors = prev.purchasedUpgrades.includes('upg_monitors');
      const hasInternet = prev.purchasedUpgrades.includes('upg_internet');

      // 3. Monthly expenses deductions
      let nextMoney = prev.money;
      if (week === 1 && prev.currentDate.week === 4) {
        const rentCost = Math.round(prev.currentOffice.rent * costReductionFactor);
        const salariesCost = Math.round(
          prev.employees.reduce((acc, curr) => acc + curr.salary, 0) * costReductionFactor
        );
        nextMoney -= (rentCost + salariesCost);
        
        // Log monthly deductions
        setTimeout(() => {
          addColoredLog(`Aylık Gider Kesintisi: Kira: $${rentCost.toLocaleString()} - Maaşlar: $${salariesCost.toLocaleString()}`, 'warning');
        }, 5);
      }

      // 4. Passive Research Points: Researcher (+2% per level) + Fiber Internet (+10% RP)
      let nextRP = prev.researchPoints;
      if (!prev.activeProject) {
        const researcherBonus = 1 + (prev.boss.traits.researcher * 0.02);
        const internetBonus = hasInternet ? 1.10 : 1.0;
        const basePassive = prev.employees.length > 0 ? prev.employees.length * 0.4 : 0.3;
        
        nextRP += Number((basePassive * researcherBonus * internetBonus).toFixed(1));
      }

      // 5. Active Project Development logic
      let nextActiveProject = prev.activeProject;
      if (nextActiveProject && nextActiveProject.status === 'developing') {
        const nextDevTimeWeeks = nextActiveProject.devTimeWeeks + 1;
        
        // Leadership (Yöneticilik) boosts team speed (+1% per level)
        const leadershipBonus = 1 + (prev.boss.traits.leadership * 0.01);
        
        // Ergonomic chairs (+5% speed to all)
        const chairsBonus = hasChairs ? 1.05 : 1.0;

        let codingGen = 0;
        let graphicsGen = 0;
        let soundGen = 0;
        let d3Gen = 0;
        let bugChance = 0.22;

        // Boss contributions
        if (prev.boss.role === 'developer') {
          // Double monitor (+10% speed to devs)
          const monitorBonus = hasMonitors ? 1.10 : 1.0;
          codingGen += (prev.boss.stats.codingSpeed || 5) * 1.5 * chairsBonus * monitorBonus;
          bugChance -= (prev.boss.stats.debugging || 5) * 0.015;
        } else if (prev.boss.role === 'artist') {
          graphicsGen += (prev.boss.stats.drawingSpeed || 5) * 1.5 * chairsBonus;
        } else if (prev.boss.role === 'sound') {
          soundGen += (prev.boss.stats.compositionSpeed || 5) * 1.5 * chairsBonus;
        } else if (prev.boss.role === '3d') {
          d3Gen += (prev.boss.stats.modelingSpeed || 5) * 1.5 * chairsBonus;
        }

        // Employee contributions
        prev.employees.forEach(emp => {
          if (emp.role === 'developer') {
            const stats = emp.stats as any;
            const monitorBonus = hasMonitors ? 1.10 : 1.0;
            codingGen += stats.codingSpeed * 1.2 * leadershipBonus * chairsBonus * monitorBonus;
            bugChance -= stats.debugging * 0.01 * leadershipBonus;
          } else if (emp.role === 'artist') {
            const stats = emp.stats as any;
            graphicsGen += stats.drawingSpeed * 1.2 * leadershipBonus * chairsBonus;
          } else if (emp.role === 'sound') {
            const stats = emp.stats as any;
            soundGen += stats.compositionSpeed * 1.2 * leadershipBonus * chairsBonus;
          } else if (emp.role === '3d') {
            const stats = emp.stats as any;
            d3Gen += stats.modelingSpeed * 1.2 * leadershipBonus * chairsBonus;
          }
        });

        const bugProbability = Math.max(0.04, bugChance);
        const newBugs = Math.random() < bugProbability ? 1 : 0;

        nextActiveProject = {
          ...nextActiveProject,
          devTimeWeeks: nextDevTimeWeeks,
          bugs: nextActiveProject.bugs + newBugs,
          progress: {
            coding: nextActiveProject.progress.coding + Math.round(codingGen),
            graphics: nextActiveProject.progress.graphics + Math.round(graphicsGen),
            sound: nextActiveProject.progress.sound + Math.round(soundGen),
            d3: nextActiveProject.progress.d3 + Math.round(d3Gen)
          }
        };
      }

      // 6. Sürpriz Olay Tetiklenmesi (Modal popup) - 5% chance
      let nextActiveEvent = prev.activeEvent;
      let nextSpeed = prev.gameSpeed;
      if (nextActiveEvent === null && Math.random() < 0.05) {
        const events: RandomEvent[] = [
          {
            title: 'Korsan Yazılım Skandalı',
            text: 'Stüdyonuzda korsan geliştirme araçları kullanıldığına dair iddialar yayınlandı. Avukat ücretleri ve telif uzlaşması gerekiyor.',
            rpEffect: 0,
            moneyEffect: -2500,
            optionLabel: 'Cezayı Öde ve İlerlet'
          },
          {
            title: 'İndie Destek Fonu',
            text: 'Yeni oyun yapımcılarını destekleyen bağımsız bir fondan stüdyomuza hibe para ödendi!',
            rpEffect: 0,
            moneyEffect: 5000,
            optionLabel: 'Teşekkürler!'
          },
          {
            title: 'Üniversite Konferansı',
            text: 'Patronumuz yerel bir bilgisayar mühendisliği kulübünde stüdyo tecrübelerini anlattı. İlgi çektik ve araştırma notları kazandık.',
            rpEffect: 15,
            moneyEffect: 0,
            optionLabel: 'RP Puanını Al'
          }
        ];

        const selectedEvent = events[Math.floor(Math.random() * events.length)];
        
        // Crisis Management factor reduces negative money effects (up to 50%)
        const crisisFactor = selectedEvent.moneyEffect < 0 ? (1 - (prev.boss.traits.crisisManagement * 0.05)) : 1;
        const netMoney = Math.round(selectedEvent.moneyEffect * crisisFactor);

        nextActiveEvent = {
          ...selectedEvent,
          moneyEffect: netMoney
        };
        // Auto-pause time for alert
        nextSpeed = 'pause';
      }

      // 7. Rival Company Simulator (10% chance per week)
      let nextRivals = [...prev.rivals];
      if (Math.random() < 0.10 && nextRivals.length > 0) {
        const randomIndex = Math.floor(Math.random() * nextRivals.length);
        const rival = nextRivals[randomIndex];
        const parodyList = RIVAL_PARODY_GAMES[rival.id] || ['Mega Game'];
        const gameName = parodyList[Math.floor(Math.random() * parodyList.length)];
        
        const score = Number((7.0 + Math.random() * 2.8).toFixed(1));
        const salesFactor = Math.round(score * 3500 + Math.random() * 2000);
        
        const updatedRival: RivalCompany = {
          ...rival,
          gamesReleased: rival.gamesReleased + 1,
          fans: rival.fans + Math.round(score * 800),
          latestRelease: {
            name: gameName,
            score,
            date: `Yıl ${year}, Ay ${month}`
          }
        };
        nextRivals[randomIndex] = updatedRival;

        // Push to marketHistory
        const newMarketEntry = {
          id: `rival_game_${Date.now()}_${Math.random()}`,
          name: gameName,
          publisher: rival.name,
          score: score,
          year: year,
          month: month,
          platform: ['P-Com', 'Blostation', 'Gox', 'Misendo Swatch'][Math.floor(Math.random() * 4)],
          sales: salesFactor
        };
        nextMarketHistory = [newMarketEntry, ...nextMarketHistory].slice(0, 200);

        setTimeout(() => {
          addColoredLog(`[Rakip] ${rival.name}, "${gameName}" oyununu çıkardı! Puan: ${score}/10`, 'info');
          addNotification(`${rival.name}, "${gameName}" oyununu yayınladı. Puan: ${score}`);
        }, 10);
      }

      return {
        ...prev,
        currentDate: nextDate,
        money: nextMoney,
        researchPoints: Number(nextRP.toFixed(1)),
        applicantPool: prev.applicantPool,
        activeProject: nextActiveProject,
        activeEvent: nextActiveEvent,
        gameSpeed: nextSpeed,
        rivals: nextRivals,
        marketHistory: nextMarketHistory
      };
    });
  };

  // --- SAVE SLOT ACTIONS ---

  const startNewGame = (companyName: string, boss: BossDetails) => {
    const slotId = `slot_${Date.now()}`;
    const initialGame: GameState = {
      companyName,
      boss,
      money: 80000,
      researchPoints: 10,
      fans: 0,
      currentDate: { year: 1, month: 1, week: 1 },
      currentOffice: INITIAL_OFFICES[0],
      employees: [],
      applicantPool: INITIAL_APPLICANT_POOL,
      researchItems: INITIAL_RESEARCH_ITEMS,
      activeProject: null,
      gameHistory: [],
      gameSpeed: 'pause',
      log: [
        {
          id: `log_init_${Date.now()}`,
          text: `"${companyName}" oyun stüdyosu kuruldu! Garajda oyun geliştirmeye başlayabilirsiniz.`,
          type: 'success',
          date: 'Yıl 1, Ay 1, H. 1'
        }
      ],
      notifications: ['Stüdyomuz başarıyla kuruldu.'],
      purchasedUpgrades: [],
      activeEvent: null,
      rivals: INITIAL_RIVALS,
      marketHistory: []
    };

    setActiveSlotId(slotId);
    setState(initialGame);
  };

  const loadGame = (slotId: string) => {
    const saved = localStorage.getItem(`gametycoon_save_${slotId}`);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        
        // --- GERİYE DÖNÜK UYUMLULUK VE VERİ GÖÇÜ (MIGRATION) ---
        const migratedState: GameState = {
          companyName: parsed.companyName || 'Eski Stüdyo',
          boss: parsed.boss || {
            name: 'İsimsiz Patron',
            role: 'developer',
            stats: { codingSpeed: 5, debugging: 5 },
            traits: { researcher: 5, crisisManagement: 5, bargaining: 5, leadership: 5 }
          },
          money: typeof parsed.money === 'number' ? parsed.money : 80000,
          researchPoints: typeof parsed.researchPoints === 'number' ? parsed.researchPoints : 10,
          fans: typeof parsed.fans === 'number' ? parsed.fans : 0,
          currentDate: parsed.currentDate || { year: 1, month: 1, week: 1 },
          currentOffice: parsed.currentOffice || INITIAL_OFFICES[0],
          employees: Array.isArray(parsed.employees) ? parsed.employees : [],
          applicantPool: Array.isArray(parsed.applicantPool) ? parsed.applicantPool : INITIAL_APPLICANT_POOL,
          researchItems: Array.isArray(parsed.researchItems) ? parsed.researchItems : INITIAL_RESEARCH_ITEMS,
          activeProject: parsed.activeProject ? {
            ...parsed.activeProject,
            hype: typeof parsed.activeProject.hype === 'number' ? parsed.activeProject.hype : 10
          } : null,
          gameHistory: Array.isArray(parsed.gameHistory) ? parsed.gameHistory : [],
          gameSpeed: parsed.gameSpeed || 'pause',
          log: Array.isArray(parsed.log)
            ? parsed.log.map((entry: any, index: number) => {
                if (typeof entry === 'string') {
                  return {
                    id: `log_migrated_${index}_${Date.now()}`,
                    text: entry,
                    type: 'info',
                    date: 'Eski Girdi'
                  } as LogEntry;
                }
                return entry;
              })
            : [],
          notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
          purchasedUpgrades: Array.isArray(parsed.purchasedUpgrades) ? parsed.purchasedUpgrades : [],
          activeEvent: parsed.activeEvent || null,
          rivals: Array.isArray(parsed.rivals) ? parsed.rivals : INITIAL_RIVALS,
          marketHistory: Array.isArray(parsed.marketHistory) ? parsed.marketHistory : []
        };

        setState(migratedState);
        setActiveSlotId(slotId);
      } catch (e) {
        console.error('Game load failed:', e);
      }
    }
  };

  const saveGame = (customName: string) => {
    if (!state || !activeSlotId) return;

    setSaveSlots(prev => {
      const nextSlots = prev.map(s => {
        if (s.id === activeSlotId) {
          return { ...s, name: customName };
        }
        return s;
      });
      localStorage.setItem(METADATA_KEY, JSON.stringify(nextSlots));
      return nextSlots;
    });

    addColoredLog(`Oyun "${customName}" adıyla kaydedildi.`, 'success');
  };

  const deleteGame = (slotId: string) => {
    const confirmDelete = window.confirm('Bu kayıt dosyasını kalıcı olarak silmek istediğinizden emin misiniz?');
    if (!confirmDelete) return;

    localStorage.removeItem(`gametycoon_save_${slotId}`);
    
    // Clean metadata
    setSaveSlots(prev => {
      const nextSlots = prev.filter(s => s.id !== slotId);
      localStorage.setItem(METADATA_KEY, JSON.stringify(nextSlots));
      return nextSlots;
    });

    if (activeSlotId === slotId) {
      setState(null);
      setActiveSlotId(null);
    }
  };

  const exitToMainMenu = () => {
    setState(null);
    setActiveSlotId(null);
  };

  // --- ACTIONS ---

  const changeGameSpeed = (speed: 'pause' | 'normal' | 'fast') => {
    setState(prev => prev ? { ...prev, gameSpeed: speed } : null);
  };

  const hireEmployee = (employee: Employee) => {
    setState(prev => {
      if (!prev) return null;
      if (prev.employees.length >= prev.currentOffice.capacity) {
        return prev;
      }
      
      const costReductionFactor = 1 - (prev.boss.traits.bargaining * 0.015);
      const immediateSalary = Math.round(employee.salary * costReductionFactor);

      return {
        ...prev,
        money: prev.money - immediateSalary,
        employees: [...prev.employees, employee],
        applicantPool: prev.applicantPool.filter(a => a.id !== employee.id)
      };
    });
    addColoredLog(`${employee.name} (${employee.role.toUpperCase()}) ekibe katıldı. İlk maaşı ($${employee.salary.toLocaleString()}) peşin ödenerek düşüldü.`, 'success');
  };

  const fireEmployee = (employeeId: string) => {
    setState(prev => {
      if (!prev) return null;
      const emp = prev.employees.find(e => e.id === employeeId);
      if (!emp) return prev;
      return {
        ...prev,
        employees: prev.employees.filter(e => e.id !== employeeId)
      };
    });
    addColoredLog(`Bir çalışanla yollar ayrıldı.`, 'error');
  };

  const upgradeOffice = (officeId: string) => {
    setState(prev => {
      if (!prev) return null;
      const office = INITIAL_OFFICES.find(o => o.id === officeId);
      if (!office) return prev;
      return {
        ...prev,
        currentOffice: office
      };
    });
    addColoredLog(`Ofis değiştirildi! Yeni ofise taşındık.`, 'success');
  };

  const startResearch = (researchId: string) => {
    setState(prev => {
      if (!prev) return null;
      const item = prev.researchItems.find(r => r.id === researchId);
      if (!item || item.unlocked || prev.researchPoints < item.cost) return prev;

      return {
        ...prev,
        researchPoints: prev.researchPoints - item.cost,
        researchItems: prev.researchItems.map(r => r.id === researchId ? { ...r, unlocked: true } : r)
      };
    });
    addColoredLog(`Yeni araştırma tamamlandı!`, 'success');
  };

  const startDevelopment = (name: string, genreId: string, topicId: string, platformId: string, selectedTechs: string[]) => {
    setState(prev => {
      if (!prev) return null;

      const is3D = selectedTechs.includes('tech_3d_graphics');
      
      const codingTarget = 20 + selectedTechs.length * 10;
      const graphicsTarget = 15 + (is3D ? 30 : 5);
      const soundTarget = 10 + selectedTechs.length * 5;
      const d3Target = is3D ? 40 : 0;

      const newProject: GameProject = {
        id: `proj_${Date.now()}`,
        name,
        genreId,
        topicId,
        platformId,
        selectedTechs,
        progress: { coding: 0, graphics: 0, sound: 0, d3: 0 },
        targetPoints: { coding: codingTarget, graphics: graphicsTarget, sound: soundTarget, d3: d3Target },
        bugs: 0,
        status: 'developing',
        devTimeWeeks: 0,
        hype: 10
      };

      return {
        ...prev,
        activeProject: newProject
      };
    });
    addColoredLog(`"${name}" oyununun geliştirilmesine başlandı!`, 'success');
  };

  const developProjectStep = () => {
    setState(prev => {
      if (!prev || !prev.activeProject) return null;
      return {
        ...prev,
        activeProject: {
          ...prev.activeProject,
          bugs: Math.max(0, prev.activeProject.bugs - 3)
        }
      };
    });
    addColoredLog(`Hata temizleme seansı yapıldı. Hata oranı azaltıldı.`, 'info');
  };

  const releaseGame = (marketingType: 'none' | 'low' | 'medium' | 'high') => {
    setState(prev => {
      if (!prev || !prev.activeProject) return null;
      const proj = prev.activeProject;

      // Add Upgrades Quality Factor
      const hasSoundproofing = prev.purchasedUpgrades.includes('upg_soundproofing');
      const hasTablets = prev.purchasedUpgrades.includes('upg_tablets');

      const soundQualityFactor = hasSoundproofing ? 1.15 : 1.0;
      const graphicsQualityFactor = hasTablets ? 1.10 : 1.0;

      const codePct = Math.min(1.2, proj.progress.coding / proj.targetPoints.coding);
      const graphPct = Math.min(1.2, (proj.progress.graphics * graphicsQualityFactor) / proj.targetPoints.graphics);
      const soundPct = Math.min(1.2, (proj.progress.sound * soundQualityFactor) / proj.targetPoints.sound);
      const d3Pct = proj.targetPoints.d3 > 0 ? Math.min(1.2, proj.progress.d3 / proj.targetPoints.d3) : 1;

      const baseScore = ((codePct + graphPct + soundPct + d3Pct) / (proj.targetPoints.d3 > 0 ? 4 : 3)) * 8;
      const bugPenalty = Math.min(4.5, proj.bugs * 0.4);
      const finalScore = Math.max(1, Math.min(10, Number((baseScore - bugPenalty + Math.random() * 2).toFixed(1))));

      // Parody Journal Names
      const criticNames = ['EGNet', 'GamePlacer', 'Kotuk', 'PComPlayer'];
      const reviews = criticNames.map(critic => {
        const score = Math.max(1, Math.min(10, Math.round(finalScore + (Math.random() * 2.2 - 1.1))));
        const comments = [
          'Zengin detaylar ve oynanış dengesi büyüleyici.',
          'Mizahi öğeler ve kurgu stüdyonun imzasını taşıyor.',
          'Bize hitap etmeyen bazı yönler ve hatalar bulunuyor.',
          'Ses tasarımları ve grafik uyumu harika yapılmış.'
        ];
        return {
          criticName: critic,
          score,
          comment: comments[Math.floor(Math.random() * comments.length)]
        };
      });

      // Marketing Campaign multipliers & costs
      let campaignCost = 0;
      let campaignMult = 1.0;
      let marketingName = 'Reklamsız';

      if (marketingType === 'low') {
        campaignCost = 2000;
        campaignMult = 1.15;
        marketingName = 'Hafif Lansman Reklamı';
      } else if (marketingType === 'medium') {
        campaignCost = 6000;
        campaignMult = 1.30;
        marketingName = 'Sosyal Medya Reklamı';
      } else if (marketingType === 'high') {
        campaignCost = 15000;
        campaignMult = 1.60;
        marketingName = 'Büyük Billboard & TV Kampanyası';
      }

      const totalCost = 5000 + proj.selectedTechs.length * 3000 + campaignCost;
      
      // Calculate sales factoring Hype and Campaign multipliers
      const hypeFactor = 1 + (proj.hype / 100);
      const totalSales = Math.round(finalScore * 1200 * hypeFactor * campaignMult + prev.fans * 0.6 + Math.random() * 600);
      const totalRevenue = totalSales * 15;

      const released: ReleasedGame = {
        id: proj.id,
        name: proj.name,
        genreName: prev.researchItems.find(r => r.id === proj.genreId)?.name || 'Bilinmeyen',
        topicName: prev.researchItems.find(r => r.id === proj.topicId)?.name || 'Bilinmeyen',
        platformName: proj.platformId.toUpperCase(),
        overallScore: finalScore,
        reviews,
        totalSales,
        totalRevenue,
        totalCost,
        releaseDate: `Yıl ${prev.currentDate.year}, Ay ${prev.currentDate.month}`,
        weeksOnMarket: 12,
        isActiveOnMarket: true
      };

      setNewReleaseToShow(released);

      const newMarketEntry = {
        id: released.id,
        name: released.name,
        publisher: prev.companyName + ' (Siz)',
        score: released.overallScore,
        year: prev.currentDate.year,
        month: prev.currentDate.month,
        platform: released.platformName,
        sales: released.totalSales
      };

      const nextMarketHistory = [newMarketEntry, ...(prev.marketHistory || [])].slice(0, 200);

      setTimeout(() => {
        addColoredLog(`"${proj.name}" yayınlandı! Lansman Kampanyası: ${marketingName}. Skor: ${finalScore}/10. Gelir: $${totalRevenue.toLocaleString()}`, 'success');
      }, 10);

      return {
        ...prev,
        money: prev.money + totalRevenue - totalCost,
        fans: prev.fans + Math.round(finalScore * 180),
        gameHistory: [released, ...prev.gameHistory],
        activeProject: null,
        marketHistory: nextMarketHistory
      };
    });
  };

  const runMarketingCampaign = (campaignType: 'press' | 'trailer' | 'expo') => {
    setState(prev => {
      if (!prev || !prev.activeProject) return prev;
      
      let cost = 0;
      let hypeGain = 0;

      if (campaignType === 'press') {
        cost = 1500;
        hypeGain = 15;
      } else if (campaignType === 'trailer') {
        cost = 4000;
        hypeGain = 35;
      } else if (campaignType === 'expo') {
        cost = 10000;
        hypeGain = 80;
      }

      if (prev.money < cost) {
        return prev;
      }

      return {
        ...prev,
        money: prev.money - cost,
        activeProject: {
          ...prev.activeProject,
          hype: prev.activeProject.hype + hypeGain
        }
      };
    });
    
    const names: Record<string, string> = { press: 'Basın Bülteni Gönder', trailer: 'Fragman Yayınla', expo: 'Oyun Fuarına Katıl' };
    addColoredLog(`Pazarlama/Duyuru Kampanyası: ${names[campaignType]} yapıldı.`, 'success');
  };

  const skipWeek = () => {
    tickGame();
  };

  const skipYear = () => {
    // Ticks 48 weeks sequentially
    for (let i = 0; i < 48; i++) {
      setTimeout(() => {
        tickGame();
      }, i * 20);
    }
  };

  const dismissReleaseModal = () => {
    setNewReleaseToShow(null);
  };

  const purchaseOfficeUpgrade = (upgradeId: string) => {
    setState(prev => {
      if (!prev) return null;
      const upgrade = OFFICE_UPGRADE_ITEMS.find(u => u.id === upgradeId);
      if (!upgrade || prev.purchasedUpgrades.includes(upgradeId) || prev.money < upgrade.cost) return prev;

      return {
        ...prev,
        money: prev.money - upgrade.cost,
        purchasedUpgrades: [...prev.purchasedUpgrades, upgradeId]
      };
    });
    const name = OFFICE_UPGRADE_ITEMS.find(u => u.id === upgradeId)?.name || 'Donanım';
    addColoredLog(`Stüdyo donanımı satın alındı: ${name}`, 'success');
  };

  const dismissEventModal = () => {
    setState(prev => {
      if (!prev || !prev.activeEvent) return null;
      
      const event = prev.activeEvent;
      const nextMoney = prev.money + event.moneyEffect;
      const nextRP = prev.researchPoints + event.rpEffect;

      setTimeout(() => {
        addColoredLog(`Rastgele Olay Sonlandı: "${event.title}" karara bağlandı.`, 'info');
      }, 5);

      return {
        ...prev,
        money: nextMoney,
        researchPoints: nextRP,
        activeEvent: null
      };
    });
  };

  return (
    <GameContext.Provider value={{
      state,
      saveSlots,
      activeSlotId,
      loadGame,
      saveGame,
      deleteGame,
      startNewGame,
      exitToMainMenu,
      changeGameSpeed,
      hireEmployee,
      fireEmployee,
      upgradeOffice,
      startResearch,
      startDevelopment,
      developProjectStep,
      releaseGame,
      skipWeek,
      skipYear,
      dismissReleaseModal,
      newReleaseToShow,
      purchaseOfficeUpgrade,
      dismissEventModal,
      runMarketingCampaign
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame GameProvider ile sarmalanmış bir bileşende kullanılmalıdır.');
  }
  return context;
};
