# Ezan Vakti Pro - Android APK Sürümü

Telefon ekranı ve uygulama tamamen kapalıyken bile Android `AlarmManager` (`allowWhileIdle`) altyapısı üzerinden bildirim ve ezan sesi çalabilen tam yerel uygulama paketidir.

## İçerdiği Ses Seçenekleri
1. **Saba Makamı Ezan Çağrısı** (`ezan_saba.wav`)
2. **Hicaz Makamı Ezan Çağrısı** (`ezan_hicaz.wav`)
3. **Yumuşak Ney / Huzur Melodisi** (`huzur_ney.wav`)
4. **Kısa Akustik Bildirim Sesi** (`kisa_uyari.wav`)
5. **Sadece Titreşim / Sessiz Bildirim**

## Bilgisayarda Android Studio Kurmadan GitHub Üzerinden APK Alma
1. Bu klasördeki tüm dosyaları GitHub deponuza yükleyin.
2. GitHub'da **Actions** sekmesine girin ve **Android APK Derle** iş akışının bitmesini bekleyin (yaklaşık 3-4 dakika).
3. İş akışı tamamlandığında sayfanın altındaki **Artifacts** bölümünden **EzanVaktiPro-Android-APK** dosyasına tıklayarak `.apk` dosyanızı indirin ve telefonunuza kurun.

> **Not:** Telefonunuzda bildirimlerin pil tasarrufu nedeniyle gecikmemesi için kurulumdan sonra **Ayarlar > Uygulamalar > Ezan Vakti Pro > Pil** menüsünden **Kısıtlanmamış** seçeneğini işaretleyin.
