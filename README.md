# 🏔️ SkyClimb V2 (Sabotaj Kulesi) — TikTok LIVE Etkileşimli Oyun

TikTok canlı yayınlarında izleyicilerin **beğeni, yorum ve hediyelerle** gerçek zamanlı olarak kuleye tırmanan karakteri desteklediği veya sabotaj yaptığı, sıfırdan Python + modüler HTML5 Canvas ile geliştirilmiş 60–120 FPS etkileşimli yayın oyunu ve yayıncı stüdyosu.

---

## ✨ V2 ile Gelen Başlıca Özellikler

- **Gerçek Basamaktan Basamağa Fizik & Prosedürel Karakter:** Tırmanıcı `NORMAL`, `MOVING` (hareketli), `SPRING` (zıplatan yay) ve `CRUMBLE` (kırılan) platformlar arasında gerçek parabolik sıçramalar yapar; 2-eklemli kol/bacak animasyonu, rüzgâra duyarlı neon atkı ve 6 farklı yüz ifadesi içerir.
- **4 İrtifa Biyomu:** `0–25m Demir Döküm` → `25–50m Neon Şehir` → `50–75m Fırtına Bulutu (yağmur & şimşek)` → `75–100m Yörünge Zirvesi (aurora & uzay)`.
- **Telegraph Uyarıları & Darbe Hissi:** Gelen kayalar düşmeden önce 0.45 sn uyarı şeridi ve hedef oku gösterir; isabet anında hit-stop, duvar/basamak sekmeli düşüş, sarsıntı, şok dalgası ve **İrtifa Cetveli (`💀 Son Düşüş` işaretçisi)** çalışır.
- **Beğeni Turbo Fever & Tug-of-War:** Ekrana akan beğeniler karaktere çekilip **Beğeni Turbo Barını** doldurur (`TURBO 1.5x` ve `HYPER FEVER 2.5x`). Ortada son 45 saniyenin Sabotaj/Kurtarma güç savaşı görünür.
- **Yayıncı Stüdyosu (`/control`):** Canlı FPS/p95 telemetri çubuğu, Stüdyo Test Zıplamaları (`85m Tehlike`, `99m Zafer`, `Hyper Fever`), Kombo Simülatörü (`x1/x5/x10/x25`), **Bağımsız Ses Test Pad'i**, canlı **Hediye Kuralları Editörü**, **5 Kaos Preseti**, yasaklı kelime maskeleme ve **Ön Uçuş (Pre-Flight)** kontrol listesi.

---

## 📁 Proje Klasör Yapısı

- `start.bat` → Tek tıkla sunucuyu başlatır ve Yayıncı Stüdyosunu açar.
- `backend/` → Python arka plan sunucusu (`FastAPI` + `WebSocket`).
  - `main.py` → HTTP/WS sunucusu, Primary OBS lease yönetimi, Ön Uçuş ve Preset API'leri.
  - `models.py` → Hediye kuralları, ayar ve telemetri modelleri.
  - `streak_tracker.py` → Kombo hediyelerde (örn. 10x Gül) çift sayımı önleyen delta hesaplayıcı.
  - `avatar_proxy.py` → TikTok profil fotoğraflarını SSRF korumalı ve CORS uyumlu önbelleğe alan proxy.
  - `config_store.py` → Ayarları `config.json` dosyasına güvenli (atomik) kaydeder.
  - `state_manager.py` → İrtifa, rekor, son düşüş, yasaklı kelime maskeleme ve liderlik tablolarını tutar.
  - `adapters/` → `Mock Simülatör`, `TikFinity` ve `TikTokLive` adaptörleri.
- `frontend/overlay/` → **9:16 (1080×1920)** modüler oyun ekranı (`rng.js`, `avatars.js`, `audio.js`, `world.js`, `biomes.js`, `climber.js`, `fx.js`, `hud.js`, `engine.js`, `app.js`).
- `frontend/control/` → Yayıncı Stüdyosu kontrol paneli.
- `tests/` → Otomatik birim ve entegrasyon testleri (`pytest`).

---

## 🚀 1. Başlatma & Test

1. `start.bat` dosyasına çift tıklayın → `http://127.0.0.1:8000/control` otomatik açılır.
2. **Stüdyo Testi:** Sağdaki **⚙️ Oyun & Preset** sekmesinden hazır Kaos Presetlerini seçebilir, soldaki **⚡ Stüdyo Test Zıplamaları** ile `85m Tehlike` veya `99m Zafer` anlarını anında test edebilirsiniz.

---

## 🎥 2. OBS Studio & TikTok LIVE Studio Kurulumu

1. OBS Video Ayarları: Tuval **`1080×1920`**, **60 FPS**.
2. **Tarayıcı (Browser Source)** ekleyin: `http://127.0.0.1:8000/` (`1080×1920`, `60 FPS`).
3. ⚠️ **ÖNEMLİ:** *"Görünür olmadığında kaynağı kapat"* ve *"Sahne etkinleştiğinde tarayıcıyı yenile"* kutucuklarını **KAPALI** bırakın.
4. Kontrol Panelinden **✅ Ön Uçuş** sekmesini açıp tüm maddelerin yeşil (`✅`) olduğunu doğrulayın, ardından OBS **Sanal Kamera (Virtual Camera)** ile **TikTok LIVE Studio**'ya aktarın.

---

## 📡 3. Gerçek TikTok Yayınına Bağlama

- **⚡ TikFinity (Önerilen — En Kolay):** TikFinity masaüstü uygulamasını açın, Kontrol Panelinden `TikFinity` (`ws://localhost:21213`) seçip **Bağlantıyı Uygula** deyin.
- **📡 TikTokLive (Doğrudan Python):** `TikTokLive` sekmesine `@` olmadan kullanıcı adınızı ve *(opsiyonel, hız limiti olmaması için)* ücretsiz `eulerstream.com` API anahtarınızı girin.
