# 🏔️ SkyClimb (Sabotaj Kulesi) — TikTok LIVE Etkileşimli Oyun

TikTok canlı yayınlarında izleyicilerin **beğeni, yorum ve hediyelerle** gerçek zamanlı olarak kuleye tırmanan karakteri desteklediği veya sabotaj yaptığı, sıfırdan Python + HTML5 Canvas ile geliştirilmiş etkileşimli yayın oyunu.

---

## 📁 Proje Klasör Yapısı

- `start.bat` → Tek tıkla sunucuyu başlatır ve Kontrol Panelini tarayıcıda açar.
- `backend/` → Python arka plan sunucusu (`FastAPI` + `WebSocket`).
  - `main.py` → HTTP sunucusu, OBS/Kontrol WebSocket kanalları ve statik dosyalar.
  - `models.py` → Olay, hediye kuralı, ayar ve istatistik veri modelleri.
  - `streak_tracker.py` → Ardışık hediyelerde (örn. 10x Gül kombosu) çift sayımı önleyen delta hesaplayıcı.
  - `avatar_proxy.py` → TikTok profil fotoğraflarını CORS hatası olmadan ve güvenli şekilde önbelleğe alan proxy.
  - `config_store.py` → Oyun ayarlarını `config.json` dosyasına güvenli (atomik) şekilde kaydeder.
  - `state_manager.py` → Yükseklik, rekor ve Sabotajcı/Kurtarıcı liderlik tablolarını tutar.
  - `adapters/` → 3 farklı veri kaynağı adaptörü (`Mock Simülatör`, `TikFinity`, `TikTokLive`).
- `frontend/overlay/` → **9:16 (1080×1920)** 60 FPS oyun ekranı (OBS Tarayıcı Kaynağı).
- `frontend/control/` → Yayıncı kontrol paneli, canlı önizleme, test butonları (`1–7`) ve ayar editörü.
- `tests/` → Otomatik birim ve entegrasyon testleri (`pytest`).

---

## 🚀 1. Nasıl Başlatılır?

1. **Tek Tıkla Başlatma:** `start.bat` dosyasına çift tıklayın.
2. Tarayıcınızda otomatik olarak **Yayıncı Kontrol Paneli** açılacaktır:
   - Kontrol Paneli: `http://127.0.0.1:8000/control`
   - OBS Oyun Ekranı: `http://127.0.0.1:8000/`

*(Manuel başlatmak isterseniz proje klasöründe terminali açıp `.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000` çalıştırabilirsiniz.)*

---

## 🧪 2. Yayın Açmadan Simülatörle Test Etme

Kontrol Panelinde varsayılan olarak **Mock Simülatör** açıktır:
- **Demo Modu (▶️):** Açtığınızda yapay izleyiciler sürekli beğeni, yorum, Gül, Donut ve Galaksi gönderir.
- **Klavye Kısayolları (`1–7`):**
  - `1` → 🌹 Gül (Tırmanıcıyı aşağı düşüren kar topu)
  - `2` → 🍩 Donut (Kalkan + Roket)
  - `3` → 💎 Parfüm (Süper Asansör +22m)
  - `4` → 🌌 Galaksi (Deprem Boss + Checkpoint kırıcı)
  - `5` → ❤️ Beğeni Yağmuru
  - `6` → 💬 Ekranda Yorum Bloğu
  - `7` → 🔥 **STRES TESTİ** (Anında 100 Gül fırtınası gönderir)

---

## 🎥 3. OBS Studio ve TikTok LIVE Studio Kurulumu

### OBS Studio Ayarı (Önerilen)
1. OBS'te **Sahne** oluşturun ve **Ayarlar → Video** kısmından Tuval Çözünürlüğünü **`1080×1920`** (9:16 dikey) yapın, **60 FPS** seçin.
2. Kaynaklar'dan **+ → Tarayıcı (Browser Source)** ekleyin:
   - **URL:** `http://127.0.0.1:8000/`
   - **Genişlik:** `1080` | **Yükseklik:** `1920`
   - **FPS:** `60`
   - ⚠️ **ÇOK ÖNEMLİ:** *"Görünür olmadığında kaynağı kapat"* ve *"Sahne etkinleştiğinde tarayıcıyı yenile"* kutucuklarını **KAPALI** bırakın (aksi halde sahne geçişlerinde oyun veya bellek sıfırlanır).
3. Kontrol Panelinden **📐 TikTok Safe-Zone** butonuna basıp önemli yazıların TikTok'un alt sohbet ve sağ buton alanlarıyla çakışmadığını doğrulayın, ardından kapatın.

### TikTok LIVE Studio'ya Aktarma
TikTok çoğu hesapta doğrudan OBS Stream Key vermediği için en güvenli resmi yöntem:
1. **OBS Studio** sağ altta **Sanal Kamerayı Başlat (Start Virtual Camera)** butonuna basın.
2. **TikTok LIVE Studio** içinde dikey sahneye **Kamera Ekle → OBS Virtual Camera** seçin.
3. Ses için sanal ses kablosu veya LIVE Studio ses yakalamayı kullanın.

---

## 📡 4. Gerçek TikTok Yayınına Bağlama

Kontrol Panelinin orta kısmındaki **Canlı Yayın Bağlantısı** sekmesinden iki yoldan birini seçin:

- **Seçenek A — ⚡ TikFinity (En Kolay, API Anahtarsız):**
  1. Bilgisayarınıza TikFinity uygulamasını açıp TikTok hesabınızı bağlayın.
  2. SkyClimb Kontrol Panelinde **TikFinity** sekmesini seçip `ws://localhost:21213` adresine **Bağlantıyı Uygula** deyin.
- **Seçenek B — 📡 TikTokLive (Doğrudan Python):**
  1. TikTok'ta canlı yayını başlatın.
  2. Kontrol Panelinde **TikTokLive** sekmesine kullanıcı adınızı (`@` olmadan) yazın.
  3. *(Önerilen)* Sık bağlan-kop durumlarında `429` hız limitine takılmamak için `eulerstream.com` üzerinden ücretsiz bir API anahtarı alıp **EulerStream API Anahtarı** kutusuna yapıştırın.

---

## 🛡️ 5. TikTok Yayın Güvenliği Hatırlatmaları

- **Tamamen sessiz/başsız 7/24 bırakmayın:** TikTok yapay zekâsı uzun süre insan sesi/etkileşimi olmayan yayınları *"Pasif / Özgün Olmayan İçerik"* olarak işaretleyip Keşfet'i kapatabilir. Yayının ilk 5–10 dakikasında sohbet ederek açılış yapın ve arada mikrofonda kısa tepkiler verin.
- **Kumar/Çekiliş kuralı:** Bu oyunda şans çarkı, rastgele kutu veya hediye karşılığı çekiliş yoktur; tüm mekanikler şeffaf ve beceri/fizik tabanlıdır.
