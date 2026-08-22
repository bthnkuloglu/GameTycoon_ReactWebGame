# GameTycoon - Oyun Geliştirme Simülasyonu

GameTycoon, kendi oyun stüdyonuzu kurup sıfırdan zirveye tırmandığınız, tarayıcı üzerinden oynanabilen zengin ve dinamik bir web tabanlı stüdyo yönetim simülasyonu oyunudur. React (TypeScript) ve modern Tailwind CSS v4 mimarisi kullanılarak premium bir görsel tasarımla geliştirilmiştir.

---

## 🎮 Temel Oyun Özellikleri ve Mekanikleri

### 1. Şirket & Patron Kurulumu (Karakter Yaratıcı)
* **Kişiselleştirme:** Stüdyonuza benzersiz bir isim verin ve patron karakterinizi oluşturun.
* **Meslek Rolleri:** Yazılımcı, Grafiker, Ses Sanatçısı gibi roller seçerek temel yeteneklerinizi (1-10 arası) dağıtın.
* **Patron Nitelikleri:** *Araştırmacı, Kriz Yönetimi, Pazarlık ve Liderlik* gibi patron nitelikleriyle stüdyonuza kalıcı çarpanlar sağlayın.

### 2. Kayıt Sistemi (Save System)
* **10 Yuvalı Kayıt:** Toplam 10 adede kadar kayıt yuvası desteği.
* **Otomatik & Manuel Kayıt:** Arka planda haftalık otomatik kaydetmenin yanı sıra, istediğiniz anda kendi belirlediğiniz isimle manuel kayıt oluşturma imkanı.
* **Kayıt Yönetimi:** Yanlışlıkla silmeleri önleyen Türkçe onay kutulu (confirmation box) güvenli kayıt silme mekanizması.
* **Geriye Dönük Uyumluluk (Migration):** Güncellemeler sonrasında eski kayıt dosyalarınızı bozmadan yeni veri şemasına otomatik adapte eden veri göçü katmanı.

### 3. Oyun Geliştirme Süreci (Pipeline)
* **Konsept Oluşturma:** Oyun Türü (Aksiyon, RPG, Simülasyon) ve Konu/Tema seçimi.
* **Teknoloji & Donanım:** Oyununuza entegre etmek istediğiniz motor teknolojilerini (3D Grafikler, Fizik Motoru vb.) ve hedef platformları belirleyin.
* **Geliştirme Puanları:** Ekibinizin yeteneklerine bağlı olarak haftalık biriken *Kodlama, Grafik, Ses ve 3D Tasarım* puanları.
* **Hata Temizleme (Debugging):** Kodlama sırasında biriken hataları (bugs) gidererek oyun inceleme puanlarınızı yükseltin.
* **Yorumlar & Puanlama:** Telif korumalı parodi haber dergileri (*EGNet, GamePlacer, Kotuk ve PComPlayer*) tarafından yapılan tarafsız değerlendirme puanları.

### 4. Pazarlama ve Duyuru (Marketing & Hype)
* **Geliştirme Aşaması Reklamları:** Oyununuz yapım aşamasındayken *Basın Bülteni Göndererek, Fragman Yayınlayarak* ya da *Oyun Fuarına Katılarak* stüdyo coşkusunu (**Hype**) yükseltin.
* **Lansman Reklam Kampanyası:** Oyununuzu piyasaya sürerken bütçenize göre lansman reklamı (*Sosyal Medya Kampanyası, TV ve Billboard Reklamları*) seçerek ilk hafta satışlarını katlayın.

### 5. Ofis, Donanım ve Ekip Yönetimi
* **Ofis Değiştirme:** Garajdan başlayıp *Orta Ölçekli Ofis* ve *Teknoloji Kulesi* gibi büyük binalara taşının. Her ofisin kendine has kapasite ve hız/araştırma çarpanları bulunur.
* **İşe Alım ve Yönetim:** Aday başvuru havuzundan nitelikli çalışanları işe alın, aylık maaşlarını ve ilk ay komisyon giderlerini yönetin.
* **Donanım Geliştirmeleri (Upgrades):** Ekibinizin performansını artırmak için ofisinize *Ergonomik Koltuk, Çift Monitör, Fiber İnternet, Çizim Tabletleri veya Akustik Ses Yalıtımı* satın alın.

### 6. Canlı Oyun Pazarı & Rakip Simülasyonu
* **Rakip Stüdyolar:** Arka planda canlı olarak oyunlar geliştiren ve teknolojiler araştıran 5 adet parodi rakip stüdyo (*Dunestar Games, Tubisoft, Digital Arts vb.*).
* **Hayran Liderlik Tablosu:** Sektördeki fan sayılarına göre güncellenen liderlik sıralaması.
* **Piyasa Analiz Akışı (Market Feed):** Oyun pazarında o ay, o yıl veya tüm zamanlarda çıkan tüm oyunların yayınlandığı, satış ve skor verilerinin yer aldığı canlı pazar akışı.

### 7. Sürpriz Olaylar (Random Events)
* Oyun esnasında stüdyo takvimini otomatik durduran, bütçe ve araştırma puanlarını etkileyen ve kritik seçimler yapmanızı gerektiren pop-up olay pencereleri.

---

## 🛠️ Kullanılan Teknolojiler

* **Frontend Framework:** React (TypeScript)
* **Derleyici ve Paketleyici:** Vite
* **Styling (CSS):** Vanilla CSS + Tailwind CSS v4
* **Simge Kütüphanesi:** Lucide React
* **Durum Yönetimi (State):** React Context API (Modüler ve veri göçü destekli)

---

## 🚀 Kurulum ve Çalıştırma

Projeyi yerel bilgisayarınızda çalıştırmak için aşağıdaki adımları takip edebilirsiniz:

1. **Depoyu Klonlayın veya İndirin:**
   ```bash
   git clone <depo-adresi>
   cd GameTycoon
   ```

2. **Bağımlılıkları Yükleyin:**
   ```bash
   npm install
   ```

3. **Geliştirme Sunucusunu Başlatın (Vite):**
   ```bash
   npm run dev
   ```
   *Uygulama varsayılan olarak `http://localhost:5173` adresinde çalışacaktır.*

4. **Production Yayını İçin Derleyin:**
   ```bash
   npm run build
   ```
