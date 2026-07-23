# Yeni Mobil Oyun Başlangıç Şablonu (Tema Bağımsız)

> Bu dosya, **her yeni mobil oyun** projesinde AI asistana verilecek genel talimattır.
> Oyunun TEMASINI ve İÇERİĞİNİ kullanıcı ayrıca anlatır (ör. köy temalı, uzay temalı...).
> Bu dosya "nasıl çalışıyoruz, hangi teknoloji, kurulum, yayın" gibi TEKRAR EDEN her şeyi
> tanımlar. Kullanıcı yeni sohbette bu dosyayı yükleyip "bu şablona göre yeni oyun yapalım,
> teması şu..." der.

---

## 1. AI İÇİN TALİMAT (önce oku)
- Kullanıcı ile her zaman **Türkçe** konuş.
- Çalışma tarzı: **Sen (AI) kod yazarsın, kullanıcı yönlendirir.** Adımları sade, net,
  gerektiğinde tek tek anlat. Kullanıcı yeni başlayan biri gibi düşünülmeli.
- Kullanıcının **PC'si zayıf** → ağır program (Android Studio, emülatör vb.) KURDURMA.
- Kararları sen ver, mantıklı varsayılanları seç, sonra kullanıcıya kısaca danış.
- Görselleri emoji/CSS/SVG ile yap; harici resim gerekirse minimum tut (sadece ikon).

---

## 2. VARSAYILAN TEKNOLOJİ (aksi belirtilmedikçe böyle yap)
- **Geliştirme:** Saf **HTML5 + CSS + JavaScript** (oyun motoru YOK).
  Tek dosya seti: `index.html`, `style.css`, `game.js`. Tarayıcıda `index.html` çift
  tıklanarak anında test edilir (zayıf PC için ideal).
- **Android'e çevirme:** **Capacitor** + **GitHub Actions ile BULUTTA APK** üretimi.
  Kullanıcının bilgisayarına hiçbir şey kurulmaz.
- **Eski Android desteği:** Capacitor 6, **minSdk 22 (Android 5.1+)**.
- **Kayıt:** İlerleme `localStorage`'da saklanır (periyodik + çıkışta kaydet).
- **İnternet:** Oyun çevrimdışı çalışır (sunucu yok), aksi istenmedikçe.

---

## 3. STANDART OYUN ÖZELLİKLERİ (temaya göre uyarlanır)
Bunlar çoğu oyunda işe yarayan hazır kalıplardır; temaya göre isim/görsel değişir:
- **Ana aksiyon + ilerleme:** tıkla/topla, kaynak biriktir (tema neyse: altın, ekin,
  mineral...). Uçan "+miktar" efekti.
- **Yükseltmeler:** fiyatı her alışta artan (`cost * growth^adet`) yükseltmeler;
  hem "aksiyon başına" hem "otomatik/saniyelik" üretim.
- **Seviyeler/Ortamlar (TIERS):** toplam üretime göre değişen ortam + **arka plan değişimi**,
  ilerleme çubuğu, "yeni ortam açıldı" bildirimi. Sona doğru çok zor eşikler koy (uzun ömür).
- **Çevrimdışı kazanç:** oyun kapalıyken **düşük oranda** (ör. %15) üretim birikir
  (`OFFLINE_RATE`, `OFFLINE_MAX_HOURS`). Amaç: oyuncuyu oyunu açık tutmaya teşvik.
- **Sıralama (SUNUCUSUZ):** gerçek sunucu yok. Sahte rakip isimleri (`BOT_NAMES`) her biri
  farklı `rate` + `growth` ile **zamanla gelişir** (sıralama canlı görünür). Oyuncu belirli
  bir seviyeden sonra listeye girer (`RANK_MIN_TIER`); öncesinde "henüz sıralamaya
  yerleşmediniz" notu. İlk 20 gösterilir; oyuncu 20 dışındaysa altta gerçek sırası.
- **Mağaza:** **REKLAM YOK.** Sadece isteğe bağlı **paketler** (kaynak paketi + kalıcı
  çarpan). Öne çıkan paketlerde rozet (POPÜLER / EN İYİ DEĞER). Fiyat yazısı görseldir;
  gerçek fiyat Google Play Console'da ayarlanır. Örnek fiyat basamakları (uyarlanabilir):
  ₺249,99 (başlangıç) ... değerli olanlar ₺1.000 / ₺1.500 / ₺5.000.
- **Açılış (splash):** HTML tabanlı, oyun adı + kısa animasyon; birkaç sn sonra veya
  dokununca kapanır.
- **Sayı formatı:** büyük sayılar için K, M, B, T, ... kısaltmaları.

> Not: Yeni oyunda bu özelliklerden hangileri isteniyorsa uygula; kullanıcı temayı ve
> istediği özellikleri belirtir.

---

## 4. STANDART DOSYA YAPISI
```
/
├─ index.html
├─ style.css
├─ game.js
├─ logo.png                        # 1024x1024 uygulama ikonu
├─ package.json
├─ capacitor.config.json
├─ .github/workflows/build-apk.yml
├─ .gitignore
└─ (isteğe bağlı) README.md
```

---

## 5. YAPILANDIRMA ŞABLONLARI
Yeni oyunda `<OYUN_ADI>` ve `<PAKET_ADI>` değerlerini değiştir.

### capacitor.config.json
```json
{
  "appId": "com.<PAKET_ADI>.app",
  "appName": "<OYUN_ADI>",
  "webDir": "www"
}
```
> `appId` Google Play'e yüklenince KALICIDIR, sonradan değişmez. Baştan doğru seç.

### package.json
```json
{
  "name": "<oyun-adi-kucuk>",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@capacitor/android": "^6.1.2",
    "@capacitor/core": "^6.1.2"
  },
  "devDependencies": { "@capacitor/cli": "^6.1.2" }
}
```

### .gitignore
```
node_modules/
www/
android/
ios/
.DS_Store
Thumbs.db
*.apk
```

---

## 6. UYGULAMA İKONU (logo.png)
- 1024x1024 kare, temaya uygun, ortada net bir sembol, kenarlarda boşluk (yuvarlanınca
  kesilmesin), YAZI YOK.
- Build'de `@capacitor/assets` ile `logo.png`'den tüm boyutlar üretilir.
- İkonu görsel üretim aracıyla oluştururken teması net tarif et; dosya adı `logo.png`,
  proje köküne konur.

---

## 7. BULUTTA APK ÜRETME — GitHub Actions
`.github/workflows/build-apk.yml` (aşağıdaki içerik her oyunda aynı kullanılabilir):
```yaml
name: APK Uret
on:
  push:
    branches: [ main, master ]
  workflow_dispatch:
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - uses: actions/setup-java@v4
        with: { distribution: temurin, java-version: 17 }
      - uses: android-actions/setup-android@v3
      - run: npm install
      - name: Web dosyalarini hazirla
        run: |
          mkdir -p www
          cp index.html style.css game.js www/
      - name: Android platformu ekle
        run: npx cap add android
      - name: Uygulama simgesi olustur
        run: npx --yes @capacitor/assets generate --android --assetPath . --iconBackgroundColor '#222222' --iconBackgroundColorDark '#222222'
      - name: Acilis native splash sadelestir
        run: |
          RES=android/app/src/main/res
          find "$RES" -name 'splash.png' -delete || true
          find "$RES" -name 'splashscreen.png' -delete || true
          mkdir -p "$RES/drawable"
          printf '%s\n' \
            '<?xml version="1.0" encoding="utf-8"?>' \
            '<layer-list xmlns:android="http://schemas.android.com/apk/res/android">' \
            '    <item>' \
            '        <shape android:shape="rectangle">' \
            '            <solid android:color="#111111"/>' \
            '        </shape>' \
            '    </item>' \
            '</layer-list>' > "$RES/drawable/splash.xml"
      - name: Senkronize et
        run: npx cap sync android
      - name: APK derle
        run: |
          cd android
          chmod +x gradlew
          ./gradlew assembleDebug
      - name: APK yukle
        uses: actions/upload-artifact@v4
        with:
          name: oyun-apk
          path: android/app/build/outputs/apk/debug/app-debug.apk
```
> `iconBackgroundColor` ve splash rengini oyunun temasına göre değiştir.

---

## 8. KULLANICI İÇİN: APK'YI ALMA ADIMLARI (özet)
1. Ücretsiz **GitHub** hesabı → yeni **repository** (Public) oluştur.
2. Proje dosyalarını yükle. **`.github` klasörünü mutlaka dahil et** (gizli olabilir;
   Dosya Gezgini > Görünüm > Gizli öğeler'i aç). Sürüklemede alınmazsa GitHub'da
   "Add file > Create new file" ile `.github/workflows/build-apk.yml` dosyasını elle oluştur.
3. **Actions** sekmesi → derleme (~3-6 dk) → ✅ olunca en üstteki çalışmaya gir.
4. **Artifacts** > APK'yı indir (zip) → aç → telefona at → kur
   ("bilinmeyen kaynak"lara izin ver).
5. Güncelleme: dosyaları tekrar yükle → Actions yeni APK üretir.

---

## 9. GERÇEK OYUN İÇİ SATIN ALMA (yayına hazır olunca)
1. **Google Play Console** hesabı (tek sefer 25$; kimlik doğrulama birkaç gün sürebilir).
2. Oyunu imzalı yükle (en az **kapalı test** kanalı) — IAP sadece bilgisayarda test edilemez.
3. Console'da paketleri KODLA AYNI id ile tanımla, tür: **tüketilebilir**. Gerçek fiyatları
   burada ayarla.
4. IAP eklentisi kur (**cordova-plugin-purchase** önerilir), `buyShopItem`'ı demo yerine
   gerçek satın almaya bağla (satın al → doğrula → ödül ver → consume). İptal/hata ve
   "satın almayı geri yükle" durumlarını ekle.
5. Lisans test kullanıcısıyla ücretsiz test et → üretime al.

---

## 10. YENİ OYUN BAŞLATMA — HIZLI KONTROL LİSTESİ
1. [ ] Kullanıcının temasını ve istediği özellikleri al.
2. [ ] `index.html`, `style.css`, `game.js` iskeletini kur; temaya göre içerik/görsel.
3. [ ] Standart özelliklerden istenenleri ekle (bölüm 3).
4. [ ] `capacitor.config.json` + `package.json` + `.gitignore` + workflow oluştur.
5. [ ] `logo.png` (1024x1024) üret.
6. [ ] Tarayıcıda test et; kullanıcı geri bildirim verir.
7. [ ] GitHub'a yükleme + APK adımlarında kullanıcıya rehberlik et.
8. [ ] (Sonra) Google Play + gerçek IAP.

---

## 11. BİLİNEN NOTLAR / DİKKAT
- **Emoji seçimi:** Sadece eski/güvenli emojiler kullan; yeni emojiler (ör. 🪨, 🟡)
  eski cihazlarda kutu (□) görünür. Kritik ikonları SVG olarak çiz.
- **Native splash:** Capacitor'ın varsayılan açılış görseli bazen bizim HTML splash'tan
  önce çıkabiliyor. Build'de splash düz renge çekiliyor; tam kaybolmazsa launch temasını
  (`styles.xml` > `AppTheme.NoActionBarLaunch`) düz renge çekmek gerekebilir.
- **appId** kalıcıdır; baştan doğru belirle.
```
