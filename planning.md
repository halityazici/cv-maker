# Proje Planı: Giriş Gerektirmeyen CV Oluşturucu (CV Builder)

Bu döküman, kullanıcı girişi gerektirmeyen, tamamen tarayıcı tabanlı (client-side) çalışan ve profesyonel PDF çıktısı odaklı CV hazırlama platformunun planlama aşamasını kapsar.

## 1. Proje Vizyonu
Kullanıcıların kişisel verilerini bir sunucuya kaydetme endişesi taşımadan, profesyonel standartlarda bir özgeçmişi dakikalar içinde hazırlayıp PDF olarak indirebilmesini sağlamak.

## 2. Temel Kullanıcı Deneyimi (UX) Prensipleri
* **Sıfır Sürtünme:** Hesap açma, e-posta doğrulama veya şifre hatırlama zorunluluğu yoktur.
* **Veri Güvenliği:** Tüm veriler kullanıcının tarayıcısında (`localStorage`) tutulur. Sunucuya veri gönderilmez.
* **Canlı Düzenleme:** Sol panelde veri girişi yapılırken, sağ panelde CV'nin PDF formatındaki hali anlık olarak güncellenir.
* **Tek Tıkla Çıktı:** Hazırlanan tasarım, tarayıcı üzerinden yüksek çözünürlüklü PDF olarak indirilir.

## 3. Teknik Mimari ve Stack
* **UI Framework:** React (Antgravity standartlarına uygun).
* **Bileşen Kütüphanesi:** Ant Design (Profesyonel ve kurumsal görünüm için).
* **Veri Yönetimi:** `localStorage` (Sayfa yenilense bile verilerin kaybolmaması için).
* **PDF Motoru:** `react-to-print` veya `@react-pdf/renderer`.
* **Tasarım Dili:** Minimalist, bol beyaz alanlı, tipografi odaklı kurumsal stil.

## 4. Tasarım Detayları
Platformun profesyonel görünmesi için aşağıdaki görsel standartlar uygulanacaktır:

| Element | Seçim | Neden? |
| :--- | :--- | :--- |
| **Ana Renk** | `#001529` (Koyu Lacivert) | Güven ve profesyonellik telkin eder. |
| **Vurgu Rengi** | `#1890ff` (Ant Mavisi) | Modern ve etkileşimli bir his verir. |
| **Yazı Tipi** | Inter veya Roboto | Ekran ve baskı okunabilirliği en yüksek fontlar. |
| **Boşluklar** | 8px Grid Sistemi | Tasarımda tutarlılık ve denge sağlar. |

## 5. Veri Modeli (Schema)
Uygulamanın işleyeceği temel veri yapısı:

```json
{
  "personal": {
    "name": "",
    "title": "",
    "email": "",
    "phone": "",
    "website": "",
    "location": ""
  },
  "summary": "Profesyonel özet metni...",
  "experience": [
    { "company": "", "role": "", "date": "", "desc": "" }
  ],
  "education": [
    { "school": "", "degree": "", "date": "" }
  ],
  "skills": ["React", "TypeScript", "UI Tasarımı"],
  "settings": {
    "theme": "modern",
    "primaryColor": "#001529"
  }
}
```
