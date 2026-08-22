import { Office, ResearchItem, Platform, Employee, EmployeeRole, OfficeUpgradeItem, RivalCompany } from '../types';

export const INITIAL_OFFICES: Office[] = [
  {
    id: 'garage',
    name: 'Garaj (Garage)',
    rent: 0,
    capacity: 2,
    modifiers: { researchBonus: -0.10 },
    description: 'Büyük teknoloji devlerinin başladığı klasik mütevazı garaj. Kira ödemezsiniz ancak araştırma hızı %10 daha yavaştır.'
  },
  {
    id: 'small_office',
    name: 'Küçük Ofis (Small Office)',
    rent: 1500,
    capacity: 4,
    modifiers: { speedBonus: 0.05 },
    description: 'Küçük bir apartman dairesi. Çalışanlarınız için daha profesyonel bir ortam. Geliştirme hızına %5 katkı sağlar.'
  },
  {
    id: 'medium_office',
    name: 'Orta Ofis (Medium Office)',
    rent: 6000,
    capacity: 7,
    modifiers: { speedBonus: 0.10, qualityBonus: 0.05 },
    description: 'İçerisinde bir kahve makinesi ve mini toplantı odası barındıran ofis. Geliştirme hızına %10, genel kaliteye %5 bonus.'
  },
  {
    id: 'tech_hub',
    name: 'Teknoloji Üssü (Tech Hub)',
    rent: 25000,
    capacity: 12,
    modifiers: { speedBonus: 0.15, qualityBonus: 0.20, researchBonus: 0.15 },
    description: 'Cam duvarlar, oyun odaları ve en son teknoloji donanımlar. Hız +%15, Kalite +%20, Araştırma +%15 artış sağlar.'
  }
];

export const INITIAL_PLATFORMS: Platform[] = [
  { id: 'p_com', name: 'P-Com (PC)', marketShare: 0.6, devCost: 0 },
  { id: 'blostation', name: 'Blostation (PlayStation)', marketShare: 0.85, devCost: 15000 },
  { id: 'gox', name: 'Gox (Xbox)', marketShare: 0.75, devCost: 10000 },
  { id: 'misendo_swatch', name: 'Misendo Swatch (Switch)', marketShare: 0.55, devCost: 8000 }
];

export const INITIAL_RESEARCH_ITEMS: ResearchItem[] = [
  // --- Oyun Türleri ---
  { id: 'genre_arcade', name: 'Arcade', type: 'genre', cost: 0, unlocked: true, description: 'Klasik atari salonu oyun tarzı.' },
  { id: 'genre_puzzle', name: 'Bulmaca', type: 'genre', cost: 0, unlocked: true, description: 'Zeka ve mantık gerektiren oyunlar.' },
  { id: 'genre_rpg', name: 'Rol Yapma (RPG)', type: 'genre', cost: 40, unlocked: false, description: 'Zengin hikaye ve karakter gelişimi sunan oyunlar.' },
  { id: 'genre_action', name: 'Aksiyon', type: 'genre', cost: 30, unlocked: false, description: 'Refleks ve heyecana dayalı hızlı oyunlar.' },
  { id: 'genre_strategy', name: 'Strateji', type: 'genre', cost: 50, unlocked: false, description: 'Taktiksel düşünme ve kaynak yönetimi odaklı.' },
  { id: 'genre_simulation', name: 'Simülasyon', type: 'genre', cost: 45, unlocked: false, description: 'Gerçek dünya etkinliklerini taklit eden oyunlar.' },

  // --- Konular ---
  { id: 'topic_casual', name: 'Gündelik Yaşam', type: 'topic', cost: 0, unlocked: true, description: 'Her yaştan oyuncunun oynayabileceği hafif konular.' },
  { id: 'topic_space', name: 'Uzay Serüveni', type: 'topic', cost: 0, unlocked: true, description: 'Yıldızlararası yolculuk, yabancı gezegenler ve uzay savaşları.' },
  { id: 'topic_fantasy', name: 'Fantezi', type: 'topic', cost: 25, unlocked: false, description: 'Büyücüler, ejderhalar ve destansı efsaneler.' },
  { id: 'topic_cyberpunk', name: 'Siberpunk', type: 'topic', cost: 35, unlocked: false, description: 'Yüksek teknoloji, düşük yaşam standartları ve neon ışıklar.' },
  { id: 'topic_history', name: 'Tarih', type: 'topic', cost: 20, unlocked: false, description: 'Gerçek tarihi savaşlar, dönemler ve imparatorluklar.' },
  { id: 'topic_post_apoc', name: 'Kıyamet Sonrası', type: 'topic', cost: 30, unlocked: false, description: 'Dünyanın sonundan sonra ayakta kalanların hayatta kalma savaşı.' },

  // --- Teknolojiler ---
  { id: 'tech_2d_basic', name: 'Temel 2D Grafikler', type: 'technology', cost: 0, unlocked: true, description: 'Basit piksellerle yapılan iki boyutlu grafik motoru.' },
  { id: 'tech_3d_graphics', name: '3D Modelleme & Render', type: 'technology', cost: 60, unlocked: false, description: 'Derinlik hissi veren üç boyutlu dünyalar.' },
  { id: 'tech_physics_engine', name: 'Gelişmiş Fizik Motoru', type: 'technology', cost: 40, unlocked: false, description: 'Daha gerçekçi nesne hareketleri ve çarpışmalar.' },
  { id: 'tech_advanced_ai', name: 'Yapay Zeka (AI) Algoritmaları', type: 'technology', cost: 50, unlocked: false, description: 'Düşmanların ve NPClerin daha zekice kararlar almasını sağlar.' },
  { id: 'tech_multiplayer', name: 'Çok Oyunculu (Multiplayer) Altyapı', type: 'technology', cost: 80, unlocked: false, description: 'Dünyanın her yerinden oyuncuların bir arada oynamasını sağlar.' },
  { id: 'tech_vr', name: 'Sanal Gerçeklik (VR) Desteği', type: 'technology', cost: 100, unlocked: false, description: 'Oyuncuları doğrudan oyunun dünyasının içine alan VR desteği.' }
];

export const OFFICE_UPGRADE_ITEMS: OfficeUpgradeItem[] = [
  { id: 'upg_chairs', name: 'Ergonomik Koltuklar', cost: 3000, description: 'Daha rahat oturum, daha enerjik bir ekip! Tüm çalışanların çalışma hızını %5 artırır.', modifier: '+5% Çalışma Hızı' },
  { id: 'upg_monitors', name: 'Çift Monitör Kurulumu', cost: 5000, description: 'Geniş çalışma alanı. Yazılımcıların kod yazma hızını %10 artırır.', modifier: '+10% Yazılımcı Hızı' },
  { id: 'upg_internet', name: 'Fiber Optik İnternet', cost: 2000, description: 'Yüksek hızlı indirme ve veri erişimi. Araştırma hızını %10 artırır.', modifier: '+10% Araştırma Hızı' },
  { id: 'upg_soundproofing', name: 'Akustik Ses Yalıtım Panelleri', cost: 4000, description: 'Berrak ses kayıtları ve odaklanma kolaylığı. Ses kalitesini %15 artırır.', modifier: '+15% Ses Kalitesi' },
  { id: 'upg_tablets', name: 'Profesyonel Çizim Tabletleri', cost: 3500, description: 'Grafikerler için hassas kalem/ekran uyumu. Görsel sanat kalitesine %10 katkı.', modifier: '+10% Görsel Kalite' }
];

export const INITIAL_RIVALS: RivalCompany[] = [
  { id: 'rival_dunestar', name: 'Dunestar Games', fans: 250000, gamesReleased: 14, latestRelease: null },
  { id: 'rival_tubisoft', name: 'Tubisoft', fans: 180000, gamesReleased: 22, latestRelease: null },
  { id: 'rival_digital_arts', name: 'Digital Arts (DA)', fans: 300000, gamesReleased: 45, latestRelease: null },
  { id: 'rival_bathhouse', name: 'Bathhouse Softworks', fans: 95000, gamesReleased: 8, latestRelease: null },
  { id: 'rival_dvd_projekt', name: 'DVD Projekt Green', fans: 120000, gamesReleased: 5, latestRelease: null }
];

// Parodi isim listeleri (Telif sorunu olmaması için)
const FIRST_NAMES = [
  'Ahmet', 'Burak', 'Can', 'Demir', 'Emre', 'Fatih', 'Gökhan', 'Hakan', 'Kaan', 'Murat', 'Oğuz', 'Serkan',
  'Aylin', 'Büşra', 'Ceren', 'Damla', 'Elif', 'Gizem', 'Hande', 'İrem', 'Merve', 'Selin', 'Tuğba', 'Zeynep'
];

const LAST_NAMES = [
  'Kaya', 'Demir', 'Yılmaz', 'Çelik', 'Şahin', 'Yıldız', 'Öztürk', 'Koç', 'Aslan', 'Avcı', 'Kılıç', 'Polat',
  'Yazar', 'Tekin', 'Bulut', 'Turan', 'Güler', 'Yıldırım', 'Aydın', 'Özkan', 'Karahan', 'Sarı', 'Aksoy'
];

// Rastgele çalışan/başvuru üretme fonksiyonu
export function generateRandomEmployee(role?: EmployeeRole): Employee {
  const randomRole = role || (['developer', 'artist', 'sound', '3d'][Math.floor(Math.random() * 4)] as EmployeeRole);
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  const id = `emp_${Math.random().toString(36).substring(2, 9)}`;

  // 1-10 arası rastgele stat üreteci
  const r = () => Math.floor(Math.random() * 9) + 2; // 2 ile 10 arası

  let stats: any = {};
  let baseSalary = 500;

  if (randomRole === 'developer') {
    stats = {
      codingSpeed: r(),
      architecture: r(),
      debugging: r(),
      stressManagement: r(),
      techAdaptability: r()
    };
    const avg = (stats.codingSpeed + stats.architecture + stats.debugging + stats.stressManagement + stats.techAdaptability) / 5;
    baseSalary = Math.round(avg * 400);
  } else if (randomRole === 'artist') {
    stats = {
      drawingSpeed: r(),
      colorTheory: r(),
      uiDesign: r(),
      creativity: r(),
      detailOrientation: r()
    };
    const avg = (stats.drawingSpeed + stats.colorTheory + stats.uiDesign + stats.creativity + stats.detailOrientation) / 5;
    baseSalary = Math.round(avg * 350);
  } else if (randomRole === 'sound') {
    stats = {
      compositionSpeed: r(),
      sfxDesign: r(),
      mixing: r(),
      rhythmSense: r(),
      instrumentKnowledge: r()
    };
    const avg = (stats.compositionSpeed + stats.sfxDesign + stats.mixing + stats.rhythmSense + stats.instrumentKnowledge) / 5;
    baseSalary = Math.round(avg * 300);
  } else {
    stats = {
      modelingSpeed: r(),
      texturing: r(),
      riggingAnimation: r(),
      polyOptimization: r(),
      lighting: r()
    };
    const avg = (stats.modelingSpeed + stats.texturing + stats.riggingAnimation + stats.polyOptimization + stats.lighting) / 5;
    baseSalary = Math.round(avg * 380);
  }

  return {
    id,
    name: `${firstName} ${lastName}`,
    role: randomRole,
    salary: baseSalary,
    stats
  };
}

// Başlangıçta pazar havuzunu doldurma
export const INITIAL_APPLICANT_POOL: Employee[] = [
  generateRandomEmployee('developer'),
  generateRandomEmployee('artist'),
  generateRandomEmployee('sound'),
  generateRandomEmployee('3d')
];
