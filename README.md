# 🏃 SkyClimb V5 3D — Turbo Gerçek Parkur & İzleyici Yarışı

TikTok canlı yayınlarında (ve yerel Wi-Fi parti modunda) 45–60 saniyelik yüksek tempolu turlarda izleyicilerin **yorum/beğeniyle kendi 3D PFP avatarlarını yarışa soktuğu**, hediyelerle dev engelleri/varilleri tetiklediği ve EGO’yu gerçek boşluklardan/tuzaklardan düşürmeye veya kalkanla korumaya çalıştığı; Python (`FastAPI`) + `Three.js` WebGL2 + `esbuild` tabanlı **60–120 FPS** interaktif yayın oyunu.

---

## ✨ V5 ile Gelen Büyük Yenilikler

- **🌪️ Gerçek 3D Parçalı Parkur & 6 Fiziksel Engel (`track.js`):**
  1. **Açık Gökyüzü Boşlukları & Işıklı Trambolin Pedleri:** Dümdüz zemin yerine gerçek uçurum boşlukları; zamanında zıplayamayan karakterler boşluğa düşüp geri seker.
  2. **Diz Hizası Dönen Süpürücü Kollar (`SWEEPER`):** Üzerinden zıplaman gerekir; çarpan karakterler dönerek geri uçar.
  3. **Dev Yuvarlanan Çivili Variller (`BARREL_ZONE`):** Karşıdan şeritlere doğru yuvarlanan fiziksel variller; EGO ve izleyici yarışçılar şerit değiştirip kaçar veya ezilir.
  4. **Sallanan Sarkaç Balyozları (`HAMMER`):** Zemin uyarı gölgeli hızlı dev çekiçler.
  5. **Kırılabilir Cam Köprüler (`GLASS_BRIDGE`):** Sağlam ve kırılgan cam paneller; yanlışa basıldığında cam parçalanır ve boşluğa düşülür.
  6. **Kayan Altın Sky Platformları (`MOVING_BRIDGE`):** Gökyüzü boşluğu üzerinde sağa sola kayan dar köprüler.
- **👥 Canlı 3D İzleyici PFP Yarışçı Sürüsü (`viewerRacers.js`):**
  - Yorum, beğeni, takip veya hediye atan her izleyicinin **kendi TikTok profil fotoğrafıyla** 3D yarışçı avatarı sahneye atlar, engellerden zıplar ve EGO’yu geçmeye çalışır (0 izleyiciliyken bile başlangıç botlarıyla sahne ilk saniyeden canlıdır).
  - Beğeni / `!tut` nitro hız patlaması verir; sağ üstteki **🏁 YARIŞ SIRALAMASI** anlık Top 3’ü gösterir.
- **💥 %100 Garanti Hediye Darbesi + Kalkan HP + Varil Dalgası (`impactDirector.js`):**
  - Her sabotaj hediyesi koşucunun şeridine kilitlenen 3D silahla kesin temas kurar **ve** yakındaki yarışçıları dağıtan yuvarlanan varil dalgası fırlatır.
- **⚡ 45–60 Saniyelik Hızlı Tur Temposu (`uninterrupted_climb_seconds: 55s`, `WORLD_SCALE: 3.4`):**
  - OBS `1080×1920` TikTok Safe-Zone kadrajında chat alanının (`y: 1320`) tamamen üzerinde oynanır. Eski cihazlar için `?renderer=2d` yedeği korunur.

---

## 🛠️ Kurulum, Derleme & Testler

1. 3D bundle derleme: `npm.cmd run build` (veya `build.bat`)
2. Testler:
   - JS fizik & yarış testleri: `node --test tests_js\impact_logic.test.mjs`
   - Python API/adaptör testleri: `.venv\Scripts\python.exe -m pytest tests -v`
3. Başlatma: `start.bat` → Kontrol paneli `http://127.0.0.1:8000/control`, OBS sahnesi `http://127.0.0.1:8000/`
