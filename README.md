# Infinite Loop Detection - Practitioner Scenario

## 🎯 Senaryo

Rapor oluşturma servisinde CPU'yu %100 kullanan sonsuz döngüyü tespit edin.

## 📋 Belirtiler

- Belirli tarih aralıklarında rapor oluşturulamıyor
- CPU kullanımı %100'e çıkıyor
- Servis timeout alıyor

## 🔧 Kurulum

```bash
npm install
```

## 🧪 Test

```bash
npm test
```

## 📝 Göreviniz

1. `src/services/ReportService.js` dosyasını inceleyin
2. Sonsuz döngüye neden olan kodu bulun
3. Loop condition'ı düzeltin
4. Lokal'de `npm test` ile testlerin geçtiğinden emin olun
5. Main branch'e Pull Request açın - testler otomatik çalışacak

## 💡 İpucu

- While döngüsünün bitiş koşulunu kontrol edin
- Loop değişkenleri düzgün artırılıyor mu?
- Date objeleri nasıl manipüle ediliyor dikkat edin
