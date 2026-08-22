export type EmployeeRole = 'developer' | 'artist' | 'sound' | '3d';

export interface DeveloperStats {
  codingSpeed: number; // (1-10)
  architecture: number; // (1-10)
  debugging: number; // (1-10)
  stressManagement: number; // (1-10)
  techAdaptability: number; // (1-10)
}

export interface ArtistStats {
  drawingSpeed: number; // (1-10)
  colorTheory: number; // (1-10)
  uiDesign: number; // (1-10)
  creativity: number; // (1-10)
  detailOrientation: number; // (1-10)
}

export interface SoundStats {
  compositionSpeed: number; // (1-10)
  sfxDesign: number; // (1-10)
  mixing: number; // (1-10)
  rhythmSense: number; // (1-10)
  instrumentKnowledge: number; // (1-10)
}

export interface Model3DStats {
  modelingSpeed: number; // (1-10)
  texturing: number; // (1-10)
  riggingAnimation: number; // (1-10)
  polyOptimization: number; // (1-10)
  lighting: number; // (1-10)
}

export interface Employee {
  id: string;
  name: string;
  role: EmployeeRole;
  salary: number;
  stats: DeveloperStats | ArtistStats | SoundStats | Model3DStats;
}

export interface Office {
  id: string;
  name: string;
  rent: number;
  capacity: number;
  modifiers: {
    speedBonus?: number;
    qualityBonus?: number;
    researchBonus?: number;
  };
  description: string;
}

export interface GameProject {
  id: string;
  name: string;
  genreId: string;
  topicId: string;
  platformId: string;
  selectedTechs: string[];
  progress: {
    coding: number;
    graphics: number;
    sound: number;
    d3: number;
  };
  targetPoints: {
    coding: number;
    graphics: number;
    sound: number;
    d3: number;
  };
  bugs: number;
  status: 'planning' | 'developing' | 'debugging' | 'released';
  devTimeWeeks: number;
  hype: number; // Yayın öncesi duyuru heyecanı (0-100+)
}

export interface ResearchItem {
  id: string;
  name: string;
  type: 'genre' | 'topic' | 'technology';
  cost: number;
  unlocked: boolean;
  description: string;
}

export interface Platform {
  id: string;
  name: string;
  marketShare: number;
  devCost: number;
}

export interface Review {
  criticName: string;
  score: number;
  comment: string;
}

export interface ReleasedGame {
  id: string;
  name: string;
  genreName: string;
  topicName: string;
  platformName: string;
  overallScore: number;
  reviews: Review[];
  totalSales: number;
  totalRevenue: number;
  totalCost: number;
  releaseDate: string;
  weeksOnMarket: number;
  isActiveOnMarket: boolean;
}

export interface BossTraits {
  researcher: number;
  crisisManagement: number;
  bargaining: number;
  leadership: number;
}

export interface BossDetails {
  name: string;
  role: EmployeeRole;
  stats: Record<string, number>;
  traits: BossTraits;
}

export interface SaveSlotMetadata {
  id: string;
  name: string;
  companyName: string;
  bossName: string;
  date: string;
  gameDate: string;
}

export interface LogEntry {
  id: string;
  text: string;
  type: 'info' | 'success' | 'warning' | 'error';
  date: string; // game clock e.g. "Yıl 1, Ay 2, H. 3"
}

export interface RandomEvent {
  title: string;
  text: string;
  rpEffect: number;
  moneyEffect: number;
  optionLabel?: string; // pop-up dismiss option button e.g. "Devam Et"
}

export interface RivalCompany {
  id: string;
  name: string;
  fans: number;
  gamesReleased: number;
  latestRelease: {
    name: string;
    score: number;
    date: string;
  } | null;
}

export interface OfficeUpgradeItem {
  id: string;
  name: string;
  cost: number;
  description: string;
  modifier: string;
}

export interface MarketGameEntry {
  id: string;
  name: string;
  publisher: string;
  score: number;
  year: number;
  month: number;
  platform: string;
  sales: number;
}

export interface GameState {
  companyName: string;
  boss: BossDetails;
  money: number;
  researchPoints: number;
  fans: number;
  currentDate: {
    year: number;
    month: number;
    week: number;
  };
  currentOffice: Office;
  employees: Employee[];
  applicantPool: Employee[];
  researchItems: ResearchItem[];
  activeProject: GameProject | null;
  gameHistory: ReleasedGame[];
  gameSpeed: 'pause' | 'normal' | 'fast';
  log: LogEntry[];
  notifications: string[];
  purchasedUpgrades: string[]; // List of OfficeUpgradeItem ids
  activeEvent: RandomEvent | null; // For surprise event modal
  rivals: RivalCompany[];
  marketHistory: MarketGameEntry[]; // Tüm oyun pazarındaki oyunların geçmişi
}
