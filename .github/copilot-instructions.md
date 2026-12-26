# GitHub Copilot Yönergeleri — ÇÖZGER, RAM / BEP ve Adli ÇRS Mevzuat & Kurul Pusulası

Bu depo, Doç. Dr. Miraç Barış Usta (Ondokuz Mayıs Üniversitesi Tıp Fakültesi, Çocuk ve Ergen Ruh Sağlığı ve Hastalıkları AD) tarafından yürütülen, **%100 istemci taraflı, sıfır hasta verisi kaydeden (KVKK uyumlu) ve çevrimdışı çalışan** ÇÖZGER kurul, RAM/BEP eğitim tedbirleri, adli ÇRS (`TCK md. 31–33` / `5395 ÇKK`) ve 18 yaş erişkin geçiş karar destek masasıdır.

## Değişmez Mevzuat, Klinik ve Teknik İlkeler

1. **KVKK Sıfır-Kalıcılık ve Sıfır Ham Tarih Sızıntısı:**
   - Ekrana asla hasta adı, soyadı, T.C. kimlik numarası, mahkeme/esas numarası veya okul adı isteyen form alanı eklemeyin (A4 Veli/Okul Rehberlik Yönlendirme Formu yalnızca kağıt çıktıda elle doldurulacak boş satırlar içerir).
   - `localStorage` yalnızca `crs_mevzuat_ui` anahtarı altında `{ tema, yaziBoyutu }` arayüz tercihini saklayabilir; hiçbir klinik seçim, oran, tarih veya vaka yanıtı depolanamaz.
   - Modül 3'te anlık olay yaşı hesabı için girilen `Doğum Tarihi` ve `Olay Tarihi` yalnızca RAM'de hesaplanır; kopyalanan `adliKanaatTaslagi` metnine dahi ham tarih yazılamaz (yalnızca hesaplanan yaş dilimi aktarılır).
2. **Sıkı CSP, Çevrimdışı Bağımsızlık ve Yerel Ayar Güvenli Girdiler:**
   - Harici CDN (`script`, Google Fonts veya harici CSS), satır içi `<script>` ve satır içi `on*=` olay dinleyicisi yasaktır (`Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; font-src 'self'; script-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'none'`).
   - Sayısal/tarih alanlarında `<input type="number">` kullanılmaz; `<input type="text" inputmode="decimal|numeric">` kullanılır ve Türkçe virgüllü ondalıklar (`"14,5"`) `parseKlinikSayi()` ile güvenle ayrıştırılır. Boş veya geçersiz girdiler `veri-bekleniyor` / `gecerli: false` ile kapalı kalır (`fail-closed`).
3. **Yasal ve Klinik Doğruluk Sınırları:**
   - **18 yaş altı ÇÖZGER (`RG 20.02.2019 / 30692`):** Çoklu alan etkileniminde oranlar toplanmaz ve Balthazard uygulanmaz; `Madde 8/1-g` uyarınca en yüksek özel gereksinim düzeyi esas alınır. ÇÖZGER raporuna yüzdelik oran yazılmaz (`Madde 8/1-f`). Son 3 düzey (`ÖKGV`, `BÖGV`, `ÇİÖGV`) `Madde 15/1` uyarınca ağır engellilik sayılır. Rapor 18. yaş gününde kendiliğinden sona erer (`Madde 11/6`).
   - **MEB Özel Eğitim (`Madde 14` & `Madde 42`):** Evde eğitim için en az `12 hafta` kurul raporu aranır (ilkokul/ortaokul en az `10`, genel lise ve mesleki 9. sınıf en az `16` ders saati; mesleki 10–12. sınıflarda atölye/program nakli kısıtı uyarılır). ÇÖZGER itirazı `30 takvim günü` (`ÇÖZGER md. 12`), RAM itirazı `30 iş günü` (`MEB md. 42`) olarak ayrı gösterilir.
   - **Adli ÇRS (`TCK md. 31–33` & `5395 ÇKK`):** Sağır ve dilsizlerde yaş sınırlarına `+3 yıl` eklenir (`<15`, `15–18`, `18–21`, `TCK md. 33`). Evlenme/ergin kılınma (`TMK md. 11–12`) ceza sorumluluğu yaş rejimini değiştirmez.
   - **18 Yaş Erişkin Geçiş (`Balthazard` & `TMK md. 405 / 419/3`):** Balthazard birleştirme formülü yalnızca Modül 4'te (erişkin engel raporu geçişinde) uygulanır; ağır kısıtlılıkta `TMK md. 405` vesayet ile `TMK md. 419/3` velayet altında bırakma seçenekleri birlikte sunulur.
   - Tüm çıktılar bağlayıcı kurul/mahkeme hükmü değil, hekim karar destek ve asistan eğitim taslağı uyarısı taşımalıdır.
4. **Akademik Kaynakça ve Doğrulama:**
   - Yalnızca `doi.org` üzerinde çözümlenen gerçek hakemli DOI bağlantıları eklenebilir; uydurma kaynak yasaktır.
   - Her değişiklikten sonra `node --check rehber.js && node --check sw.js && node --test .tests/engine.test.mjs && node .tests/regression.mjs` yeşil geçmelidir.
   - `LICENSE` (`CC-BY-NC-SA-4.0`) dosyasına dokunulmaz.
