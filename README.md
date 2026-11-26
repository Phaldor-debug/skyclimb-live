# 🏃 SkyClimb V4 3D — Fall Guys Tarzı Engel Koşusu & Garanti Vuruş Stüdyosu

TikTok canlı yayınlarında (ve yerel Wi-Fi parti modunda) izleyicilerin **beğeni, ücretsiz chat komutları (`!it` / `!tut`), takım savaşları ve hediyelerle** renkli 3D şeker/güneş ışığı parkurunda koşan **EGO**'yu geri düşürmeye veya kalkanla korumaya çalıştığı; Python (`FastAPI`) + `Three.js` WebGL2 3D motoru + `esbuild` yerel paketleme hattıyla geliştirilmiş **60–120 FPS** etkileşimli yayın oyunu ve yayıncı stüdyosu.

---

## ✨ V4 3D ile Gelen Büyük Yenilikler

- **🎮 Fall Guys / Stumble Guys Tarzı Gündüz 3D WebGL2 Motoru (`frontend/overlay/src3d/`):**
  - Eğimli ufuk (`curvedWorld.js`) üzerinde 4 canlı gündüz bölgesi (**Güneşli Şeker Vadisi → Pembe Bubblegum Köprüsü → Nane Lazer Tüneli → Altın Zafer Arenası**), bitiş kapısı ve Altın Taç.
  - Glossy `MeshPhysicalMaterial` (clearcoat) 3D kapsül koşucu, sallanan engeller, trambolin yayları, checkpoint lazer kapıları ve PFP duvar hologram totemleri.
  - Eski OBS / WebGL2 desteklemeyen ortamlarda otomatik veya `?renderer=2d` parametresiyle `frontend/overlay/index2d.html` 2D yedeğine anında düşer.
- **💥 %100 Garanti Vuruş & Anında Geri Tepme (`impactDirector.js`):**
  - Rastgele ıska yok: her sabotaj hediyesi koşucunun şeridine kilitlenen şerit-takipçi 3D silahla (**Dev Boks Eldiveni / Buz Çekici / Dev Şeker Balyozu / Titan Boss Örsü** + izleyici PFP Holo-Kartı) garanti temas kurar ve izleyici metresini kesintisiz geri iter.
  - 100 Gül / yoğun saldırı birleştirmesi (**coalescing**) + checkpoint kalkanı ve arka plan parkur tehlikeleriyle akışı korur.
- **🛡️ Kalkan HP Sistemi (Seçenek A2):**
  - Roket (`🍩`), Asansör (`💎`) ve Takip/Paylaşım aksiyonları EGO'ya **Kalkan HP** kazandırır (`18m` / `24m` tavan).
  - Kalkan varken atılan sabotaj hediyeleri boşa gitmez: Kalkan HP'yi parçalar/çatlatır ve taşan hasar doğrudan metre düşüşüne döner (Boss darbeleri varsayılan olarak kalkanı delebilir).
- **🛡️ Yayıncı Güvenliği, Moderasyon & Çökme Kurtarma (V3 backend korunur):**
  - `127.0.0.1` localhost korumalı Stüdyo (`/control`), mobil Wi-Fi Parti Modu (`/play`), TikTok politika ön uçuş taraması, Türkçe/İngilizce küfür & SSRF avatar filtresi ve `session_state.json` çökme kurtarma.

---

## 📁 Proje Klasör Yapısı

- `start.bat` → Otomatik yeniden başlatma korumalı tek tık sunucu başlatıcısı.
- `build.bat` / `package.json` → Yerel `Three.js` + `esbuild` bundle üreticisi (`npm.cmd run build` → `frontend/overlay/dist/runner3d.bundle.js`).
- `backend/` → Python arka planı (`FastAPI` + `WebSocket`, `main.py`, `state_manager.py`, `moderation.py`, `session_store.py`, `avatar_proxy.py`, `adapters/`).
- `frontend/overlay/src3d/` → 3D WebGL2 oyun modülleri (`engine3d.js`, `impactDirector.js`, `runner.js`, `track.js`, `textures.js`, `particles3d.js`, `curvedWorld.js`, `theme.js`, `main.js`).
- `frontend/overlay/index2d.html` → V3 2D Canvas yedek sahnesi (`?renderer=2d`).
- `frontend/control/` → Yayıncı Stüdyosu (`/control`).
- `frontend/play/` → Mobil Parti Kontrolcüsü (`/play`).
- `tests/` & `tests_js/` → Python (`pytest`) ve JS (`node --test`) otomatik testleri.

---

## 🛠️ Kurulum, Derleme & Testler

1. Bağımlılıklar: Python `.venv` + Node (`npm.cmd ci` veya `build.bat`).
2. 3D bundle derleme:
   `npm.cmd run build`
3. Testleri çalıştırma:
   - JS mantık testleri: `node --test tests_js\impact_logic.test.mjs`
   - Python API/adaptör testleri: `.venv\Scripts\python.exe -m pytest tests -v`
4. Başlatma ve OBS:
   - `start.bat` dosyasına çift tıklayın → `http://127.0.0.1:8000/control`
   - OBS Studio'da **`1080×1920` / 60 FPS** Browser Source olarak `http://127.0.0.1:8000/` ekleyin (2D yedek için `http://127.0.0.1:8000/?renderer=2d`).
