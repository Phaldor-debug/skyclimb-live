# 🏔️ SkyClimb V3 — EGO Sabotaj Kulesi (TikTok LIVE + Parti Modu)

TikTok canlı yayınlarında (ve yerel Wi-Fi parti modunda) izleyicilerin **beğeni, ücretsiz chat komutları (`!it` / `!tut`), takım savaşları ve hediyelerle** kuleye tırmanan kibirli karakter **EGO**'yu düşürmeye veya kurtarmaya çalıştığı; Python (`FastAPI`) + sıfırdan offscreen-atlaslı HTML5 Canvas 2D ile geliştirilmiş 60–120 FPS etkileşimli yayın oyunu ve yayıncı stüdyosu.

---

## ✨ V3 ile Gelen Büyük Yenilikler

- **🗣️ Kibirli Konuşan Karakter "EGO":** 142px kalın çizgi-film konturlu karakter; kule boyunca sohbete laf atar, 80m+ yükseklikte panikler, keskin nişancılara bağırır ve Animalese tarzı WebAudio ses blipleriyle çizgi roman konuşma balonları çıkarır.
- **🎨 AAA Arcade Görsel Sıçrama (`< 4ms` p95):**
  - 28px 3D derinlikli perçinli platformlar, yaylı zıplama bobinleri, çatlayan kırılgan zeminler ve vektör Altın Kupa.
  - Kule arkasındaki "karanlık kutu" kaldırıldı; ufukta parlayan **Neon Şehir silüeti**, kayan çelik kafes kolonlar, kesintisiz fırtına bulutları ve 15m'de bir **Arka Duvar Hologram Lider Panoları** eklendi.
  - **Kalıcı Duvar Yaraları (Graffiti Wall Scars):** Büyük düşüşler (`-7m+` veya `80m+`) kule duvarına izleyen kişinin PFP'si ve düşüş metresiyle sprey boya mezartaşı olarak kazınır.
  - **Taçlı Baş Düşman Tahtı & Dik PFP Meteorlar:** Düşen meteorların sadece dış halkası döner, izleyicinin profil fotoğrafı her zaman dik ve net okunur.
- **⚔️ Takım / Derbi Modları & 0-İzleyici Koruması:**
  - Tek tıkla `😈 Sabotaj vs Kurtar`, `🦁 GS vs FB 🐤`, `🇹🇷 TR vs GLOBAL 🌍` ve `💖 Kızlar vs Erkekler ⚡` modları.
  - İzleyici olmadan oda asla ölü görünmez: **Otomatik Kule Tuzakları** (`⚡ KULE TUZAĞI`) + ücretsiz **`!it` / `!tut`** chat komutları.
- **🌍 1-Tık Çoklu Dil & Ekonomi Profilleri:**
  - `🇹🇷 Türkçe` / `🇬🇧 English` / `🌐 Sadece İkon (Global)` dil seçeneği.
  - `🇹🇷 TR Mikro-Ekonomi` (`100🪙` ile Deprem Boss!) ve `🌍 Global High-Roller` profilleri.
- **🛡️ Yayıncı Kalkanı, Moderasyon & Çökme Kurtarma:**
  - Her olay/lider satırında 1-tık **`🔇 Gölge Sustur`**, **`🚫 Ban`** ve **`❌ Veto`** (isim/duvar yarası/akış temizliği — karakteri ışınlamadan).
  - **`🛡️ PFP Kalkan (Safe-Mode)`** (uygunsuz avatar saldırısına karşı anında SVG baş harf modu) + Türkçe/İngilizce leetspeak/zero-width küfür ve dolandırıcı link filtresi (`moderation.py`).
  - **Ön Uçuş Politika Kontrolü:** CTA/başlıkta TikTok yasaklı kumar/çekiliş kelimelerini uyarır; canlı **Mikrofon AFK Koruması** ve **Otomatik Çökme Kurtarma (`session_state.json`)** ile yayın çökse bile kule/jeton ilerlemesi korunur.
  - Admin/Stüdyo uçları varsayılan olarak sadece `localhost` (`127.0.0.1`) üzerinden erişilebilir.
- **🎉 Mobil Yerel Parti Modu (`/play`) & 🎬 Viral Anlar:**
  - 1.000 TikTok takipçisine ulaşmadan bile aynı Wi-Fi'daki arkadaşların telefonlarından `http://<PC-IP>:8000/play` adresine girerek canlı oynayabilir.
  - `85m+` düşüşler, son saniye kurtarışlar ve zaferler otomatik etiketlenip **🎬 Anlar** sekmesine hazır TikTok/Reels/Shorts başlıklarıyla düşer.

---

## 📁 Proje Klasör Yapısı

- `start.bat` → Otomatik yeniden başlatma korumalı tek tık sunucu başlatıcısı.
- `backend/` → Python arka planı (`FastAPI` + `WebSocket`).
  - `main.py` → HTTP/WS sunucusu, localhost admin koruması, Ön Uçuş, Parti Modu (`/play`) ve Moderasyon API'leri.
  - `models.py` → `GameConfig`, `TeamConfig`, `WallScar`, `HighlightMoment`, SSRF korumalı `AdapterConfig`.
  - `moderation.py` → Unicode NFKC / Türkçe / leetspeak / zero-width filtreleme ve TikTok politika tarayıcısı.
  - `session_store.py` → Atomik çökme kurtarma deposu (`session_state.json`).
  - `state_manager.py` → İrtifa, takım skorları, duvar yaraları, liderlik ve geri alma (Veto) yönetimi.
  - `streak_tracker.py` & `avatar_proxy.py` & `config_store.py` & `adapters/`
- `frontend/overlay/` → **9:16 (1080×1920)** oyun sahnesi (`rng.js`, `i18n.js`, `sprites.js`, `avatars.js`, `audio.js`, `world.js`, `biomes.js`, `climber.js`, `fx.js`, `hud.js`, `engine.js`, `app.js`).
- `frontend/control/` → **Yayıncı Stüdyosu (`/control`)** — 5 sekmeli panel + `390px` küçük ekran thumbnail testi.
- `frontend/play/` → **Mobil Parti Kontrolcüsü (`/play`)** — telefon dokunmatik arayüzü.
- `tests/` → Otomatik birim ve entegrasyon testleri (`pytest`).

---

## 🚀 Başlatma, OBS & Yayın Bağlantısı

1. `start.bat` dosyasına çift tıklayın → `http://127.0.0.1:8000/control` açılır.
2. OBS Studio'da **`1080×1920` / 60 FPS** Browser Source olarak `http://127.0.0.1:8000/` ekleyin (*"Görünür olmadığında kaynağı kapat"* ve *"Sahne etkinleştiğinde yenile"* kutucukları **KAPALI** kalmalı).
3. Stüdyodaki **✅ Kontrol** sekmesinin yeşil (`✅`) olduğunu doğrulayın.
4. Gerçek yayın için **TikFinity (`ws://localhost:21213`)** veya **TikTokLive** (`@` olmadan kullanıcı adı + ücretsiz `eulerstream.com` anahtarı) kullanın.
