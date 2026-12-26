# ÇÖZGER, RAM / BEP ve Adli ÇRS Mevzuat & Kurul Pusulası

[![Doğrulama](https://github.com/hypothermia15/crs-cozger-mevzuat/actions/workflows/dogrulama.yml/badge.svg)](https://github.com/hypothermia15/crs-cozger-mevzuat/actions/workflows/dogrulama.yml)
[![DOI Doğrulama](https://github.com/hypothermia15/crs-cozger-mevzuat/actions/workflows/doi-kontrol.yml/badge.svg)](https://github.com/hypothermia15/crs-cozger-mevzuat/actions/workflows/doi-kontrol.yml)
[![Lisans: CC BY-NC-SA 4.0](https://img.shields.io/badge/Lisans-CC%20BY--NC--SA%204.0-273ba8.svg)](LICENSE)

**Canlı Uygulama:** [https://hypothermia15.github.io/crs-cozger-mevzuat/](https://hypothermia15.github.io/crs-cozger-mevzuat/)

![ÇÖZGER, RAM / BEP ve Adli ÇRS Mevzuat ve Kurul Pusulası Kapak Görseli](kapak.jpg)

Çocuk ve ergen ruh sağlığı ve hastalıkları (ÇRS) uzmanları ile asistan hekimleri için **%100 tarayıcı içi çalışan, sıfır hasta verisi kaydeden (KVKK uyumlu) ve internetsiz kullanılabilen** açık kaynaklı sağlık kurulu, özel eğitim yönlendirmesi, adli ÇRS ve 18 yaş erişkin geçiş karar destek aracıdır.

> **Klinik ve Hukuki Sınır Bildirimi:** Bu araç eğitim ve klinik karar destek amacıyla hazırlanmıştır. Üretilen ön hazırlık taslakları ve A4 okul bilgilendirme çıktıları; resmî sağlık kurulu raporu (ÇÖZGER / ESKR), RAM eğitsel değerlendirme kararı veya bağlayıcı mahkeme/bilirkişi hükmü yerine geçmez.

---

## Kapsanan 4 Çekirdek Modül

1. **ÇÖZGER Sağlık Kurulu & Çoklu Alan Karar Masası (`#/cozger-kurul`):** 20.02.2019 tarih ve 30692 sayılı Resmî Gazete *Çocuklar İçin Özel Gereksinim Değerlendirmesi Hakkında Yönetmelik* uyarınca 7 özel gereksinim düzeyi, Ek-3 yüzdelik uyum karşılıkları, **Madde 8/1-g çoklu alanda matematiksel toplama / Balthazard yapılmaksızın en üst düzeyin esas alınması**, **Madde 15/1 ağır engellilik** (`Çok ileri düzeyde ÖGV`, `BÖGV`, `ÖKGV`), Ek-1 *"Önerilen Özel Gereksinimler"* 10 kutusu ve kopyalanabilir kurul ön hazırlık taslağı.
2. **RAM, BEP, Evde/Hastanede Eğitim & Sınav Tedbirleri (`#/ram-bep-sinav`):** MEB Özel Eğitim Hizmetleri Yönetmeliği (RG 07.07.2018 / 30471 ve değişiklikleri) kapsamında ÇÖZGER–RAM yetki ve itiraz farkı (`30 takvim günü` vs `30 iş günü`), **Madde 14 Evde Eğitim** (`≥12 hafta` sağlık kurulu raporu, `≥10` veya `≥16` ders saati, mesleki lisede 9. sınıf sınırı), LGS vs ÖSYM-YKS sınav tedbirleri ve tek tıkla yazdırılan **tek sayfa A4 Veli & Okul Rehberlik (PDR / BEP) Yönlendirme Formu**.
3. **Adli ÇRS: TCK md. 31–33 & 5395 ÇKK Tedbir Masası (`#/adli-crs`):** KVKK-güvenli olay tarihi tam yaş hesaplayıcısı (ham tarihler hiçbir yere kaydedilmez ve kopyalanan taslağa dahi yazılmaz), **TCK md. 31 (`<12`, `12–15`, `15–18`)**, **TCK md. 33 sağır ve dilsizlerde +3 yaş kaydırma (`<15`, `15–18`, `18–21`)**, TCK md. 32 akıl hastalığı kesişimi, 691 Yargıtay bozma kararında saptanan usul hatalarına karşı denetim listesi ve **5395 sayılı ÇKK md. 5** koruyucu/destekleyici tedbir seçicisi.
4. **17→18 Yaş Erişkin Geçiş, Balthazard & Velayet/Vesayet Köprüsü (`#/gecis-18-yas`):** ÇÖZGER **Madde 11/6** uyarınca 18 yaşa `<3 ay` kala erişkin kurul başvuru penceresi, *Erişkinler İçin Engellilik Değerlendirmesi Hakkında Yönetmelik* **Balthazard birleşik engel oranı simülatörü**, `"Tam Bağımlı Birey"` evde bakım koşulu ve **4721 sayılı TMK md. 405 & md. 419/3** (kısıtlanan ergin çocuğun kural olarak vasi yerine anne-baba velayeti altında bırakılması) vs destekli karar verme çerçevesi.

Ayrıca **30 Saniyelik Mevzuat & Kurul Pusulası (`#/pusula`)**, **12 Kurul & Adli Vaka Sınavı (`#/test`)** ve haftalık otomatik doğrulanan **25 Hakemli Crossref DOI Kaynakçası (`#/kaynakca`)** yer alır.

---

## English Summary

**ÇÖZGER, Special Education (RAM/IEP) & Forensic CAP Statutory Compass** (`crs-cozger-mevzuat`) is an open-source (`CC BY-NC-SA 4.0`), zero-data-persisting, offline-capable clinical-legal decision support and resident education web application for Child and Adolescent Psychiatry (CAP) specialists and trainees in Türkiye.

- **Zero Patient Data (KVKK / GDPR-Aligned):** Runs 100% client-side under a strict Content Security Policy (`script-src 'self'`, zero external CDNs). No patient names, national IDs, court dossier numbers, or birth/offense dates are ever stored or transmitted; `localStorage` holds only `{ tema, yaziBoyutu }` reading preferences.
- **Four Core Modules:** (1) Pediatric Special Needs Health Board (*ÇÖZGER*, Official Gazette No. 30692) multi-domain maximum-level rule without Balthazard summation, Annex-1 rehabilitation boxes, and Annex-3 statutory equivalences; (2) Ministry of National Education (*RAM / IEP / Homebound Instruction Art. 14*) & national high-stakes exam (*LGS / ÖSYM-YKS*) accommodations with a single-page monochrome `@media print` A4 Parent & School Guidance Referral Form; (3) Juvenile Forensic Psychiatry under Turkish Penal Code (*TCK*) Articles 31–33 (including the `+3`-year age-bracket shift for deaf-mute youth), Court of Cassation (*Yargıtay*) reversal-prevention checklist, and Child Protection Law No. 5395 Art. 5 measures; and (4) 17→18 Year Adult Disability (*Balthazard*) & Civil Code (*TMK* Art. 405 & 419/3 parental custody continuation vs. supported decision-making) transition planner, accompanied by 12 interactive case vignettes and 25 live-verified peer-reviewed Crossref DOIs.

---

## Atıf (Citation)

Depodaki [`CITATION.cff`](CITATION.cff) dosyasını veya aşağıdaki APA atfını kullanabilirsiniz:

> Usta, M. B. (2026). *ÇÖZGER, RAM / BEP ve Adli ÇRS Mevzuat & Kurul Pusulası* (Sürüm 2026.12) [Bilgisayar yazılımı]. Ondokuz Mayıs Üniversitesi Tıp Fakültesi, Çocuk ve Ergen Ruh Sağlığı ve Hastalıkları Anabilim Dalı. https://github.com/hypothermia15/crs-cozger-mevzuat
