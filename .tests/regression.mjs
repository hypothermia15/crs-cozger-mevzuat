// ÇÖZGER, RAM / BEP ve Adli ÇRS Mevzuat & Kurul Pusulası — Çevrimdışı DOM, KVKK, CSP, Erişilebilirlik ve @media print A4 Regresyon Testi
import { parseHTML } from 'linkedom/worker';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

const htmlText = read('index.html');
const cssText = read('rehber.css');
const jsText = read('rehber.js');
const swText = read('sw.js');

const { window, document } = parseHTML(htmlText);
const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const text = (s) => $(s).textContent.trim();

// 1. Dil, sıkı CSP, sıfır harici betik/stil, sıfır satır içi betik/olay/stil, sıfır type="number", benzersiz id, geçerli label[for], sıfır PII kimlik kutusu
assert.equal(document.documentElement.getAttribute('lang'), 'tr');

const cspMeta = $('meta[http-equiv="Content-Security-Policy"]');
assert.ok(cspMeta, 'CSP meta etiketi bulunmalı');
const csp = cspMeta.getAttribute('content') || '';
assert.match(csp, /default-src 'self'/);
assert.match(csp, /script-src 'self'/);
assert.match(csp, /style-src 'self'/);
assert.match(csp, /connect-src 'self'/);
assert.match(csp, /form-action 'none'/);

for (const sc of all('script')) {
  const src = sc.getAttribute('src');
  assert.ok(src, 'Satır içi <script> etiketi olmamalı');
  assert.ok(!/^https?:\/\//i.test(src), `Harici script yasak: ${src}`);
}
for (const lnk of all('link[rel="stylesheet"]')) {
  const href = lnk.getAttribute('href') || '';
  assert.ok(!/^https?:\/\//i.test(href), `Harici stil dosyası yasak: ${href}`);
}
for (const el of all('*')) {
  for (const attr of el.getAttributeNames()) {
    assert.ok(!attr.toLowerCase().startsWith('on'), `Satır içi olay dinleyicisi yasak: ${attr}`);
    assert.notEqual(attr.toLowerCase(), 'style', `CSP style-src 'self' için satır içi style yasak: ${el.tagName}`);
  }
}
assert.equal(all('input[type="number"]').length, 0, 'Locale hatası önlemek için type="number" yasaktır');

const ids = all('[id]').map((x) => x.id);
assert.equal(ids.length, new Set(ids).size, 'Tüm [id] öznitelikleri benzersiz olmalı');

for (const label of all('label[for]')) {
  const targetId = label.getAttribute('for');
  assert.ok(document.getElementById(targetId), `label[for="${targetId}"] hedefi eksik`);
}

// KVKK: Ekranda ad, soyad, TC kimlik, dosya/esas no, mahkeme adı, okul adı, telefon, e-posta kutusu kesinlikle yasak
const yasakKimlikKalibi = /(tc[_-]?kimlik|hasta[_-]?ad|ogrenci[_-]?ad|soyad|dosya[_-]?no|esas[_-]?no|mahkeme[_-]?ad|okul[_-]?ad|telefon|eposta)/i;
for (const alan of all('input, textarea, select')) {
  const birlesik = [
    alan.id,
    alan.getAttribute('name') || '',
    alan.getAttribute('placeholder') || '',
  ].join(' ');
  assert.ok(!yasakKimlikKalibi.test(birlesik), `KVKK ihlali olabilecek alan: ${birlesik}`);
}

// LinkeDOM select yardımcıları
for (const el of all('select')) {
  Object.defineProperties(el, {
    selectedIndex: {
      get() {
        return Math.max(0, [...this.options].findIndex((x) => x.selected));
      },
    },
    value: {
      get() {
        return this.options[this.selectedIndex]?.value || '';
      },
      set(v) {
        for (const o of this.options) o.toggleAttribute('selected', o.value === v);
      },
    },
  });
}
window.scrollTo = window.HTMLElement.prototype.scrollIntoView = () => {};
let yazdirCagrildi = 0;
window.print = () => {
  yazdirCagrildi += 1;
};

const storageKayitlari = [];
const storageDepo = new Map([['crs_mevzuat_ui', JSON.stringify({ tema: 'sepia', yaziBoyutu: 'normal' })]]);
const localStorage = {
  getItem(k) {
    return storageDepo.has(k) ? storageDepo.get(k) : null;
  },
  setItem(k, v) {
    storageKayitlari.push({ k, v: String(v) });
    storageDepo.set(k, String(v));
  },
  removeItem(k) {
    storageDepo.delete(k);
  },
};

const location = { hash: '#/' };
const history = {
  pushState(_, __, hash) {
    location.hash = hash;
  },
};
const navigator = {
  clipboard: {
    sonKopyalanan: '',
    async writeText(metin) {
      this.sonKopyalanan = metin;
    },
  },
};

const ctx = { document, window, location, history, localStorage, navigator, console };
runInNewContext(jsText, ctx);

function input(sel, val, ev = 'input') {
  const el = typeof sel === 'string' ? $(sel) : sel;
  assert.ok(el, `Alan bulunamadı: ${sel}`);
  el.value = String(val);
  el.dispatchEvent(new window.Event(ev, { bubbles: true }));
}

function check(sel, checked = true) {
  const el = typeof sel === 'string' ? $(sel) : sel;
  assert.ok(el, `Onay kutusu bulunamadı: ${sel}`);
  el.checked = checked;
  el.dispatchEvent(new window.Event('change', { bubbles: true }));
}

function go(hash) {
  location.hash = hash;
  window.dispatchEvent(new window.Event('hashchange'));
}

// 2. 8 görünüm yönlendirmesi, arama, 3 tema ve yazı boyutu kontrolü
assert.equal(document.documentElement.dataset.theme, 'sepia');

const rotalar = [
  ['#/', 'v-giris'],
  ['#/cozger-kurul', 'v-cozger-kurul'],
  ['#/ram-bep-sinav', 'v-ram-bep-sinav'],
  ['#/adli-crs', 'v-adli-crs'],
  ['#/gecis-18-yas', 'v-gecis-18-yas'],
  ['#/pusula', 'v-pusula'],
  ['#/test', 'v-test'],
  ['#/kaynakca', 'v-kaynakca'],
];
for (const [hash, viewId] of rotalar) {
  go(hash);
  assert.equal($('.view.aktif')?.id, viewId, `Rota başarısız: ${hash}`);
}

for (const [sorgu, beklenenView] of [
  ['ÖKGV', 'v-cozger-kurul'],
  ['Evde Eğitim', 'v-ram-bep-sinav'],
  ['Sağır', 'v-adli-crs'],
  ['Balthazard', 'v-gecis-18-yas'],
]) {
  input('#ara', sorgu);
  const ilkSonuc = $('#arama-sonuclari [data-go]');
  assert.ok(ilkSonuc, `"${sorgu}" araması sonuç üretmeli`);
  ilkSonuc.click();
  assert.equal($('.view.aktif')?.id, beklenenView);
  input('#ara', '');
}

// Escape tuşu ve dış tıklama ile #arama-sonuclari kapanmalı
input('#ara', 'ÖKGV');
assert.equal($('#arama-sonuclari').hidden, false);
const escEvent = new window.Event('keydown', { bubbles: true });
escEvent.key = 'Escape';
$('#ara').dispatchEvent(escEvent);
assert.equal($('#arama-sonuclari').hidden, true, 'Escape tuşu arama sonuçlarını kapatmalı');

input('#ara', 'Balthazard');
assert.equal($('#arama-sonuclari').hidden, false);
document.body.dispatchEvent(new window.Event('click', { bubbles: true }));
assert.equal($('#arama-sonuclari').hidden, true, 'Arama alanı dışına tıklama sonuçları kapatmalı');
input('#ara', '');

$('[data-set-theme="dark"]').click();
assert.equal(document.documentElement.dataset.theme, 'dark');
$('#yazi-buyut').click();
assert.equal(document.documentElement.dataset.font, 'large');
$('#yazi-kucult').click();
assert.equal(document.documentElement.dataset.font, 'normal');

const kayitOncesiSayi = storageKayitlari.length;

// 3. Modül 1 (ÇÖZGER): Klinik şablon aria-pressed + çoklu alan + yaş 18 sınırı + sıfırlama
go('#/cozger-kurul');
assert.match(text('#cozger-not-cikti'), /VERİ BEKLENİYOR/i);
assert.equal($('[data-cozger-sablon="zy-hafif"]').getAttribute('aria-pressed'), 'false');
$('[data-cozger-sablon="zy-hafif"]').click();
assert.equal($('[data-cozger-sablon="zy-hafif"]').getAttribute('aria-pressed'), 'true');
assert.equal($('[data-cozger-sablon="osb"]').getAttribute('aria-pressed'), 'false');
input('#cozger-alan-crs', '1', 'change');
assert.equal(
  $('[data-cozger-sablon="zy-hafif"]').getAttribute('aria-pressed'),
  'false',
  'Alan elle değiştirildiğinde şablon aria-pressed=false olmalı'
);
input('#cozger-yas', '8,5');
assert.match(text('#cozger-sonuc-kart'), /Hafif düzeyde özel gereksinimi vardır/);
assert.match(text('#cozger-sonuc-kart'), /%40–49/);
assert.match(text('#cozger-not-cikti'), /Madde 8\/1-g/);
$('#cozger-kopyala').click();
assert.match(navigator.clipboard.sonKopyalanan, /Hafif düzeyde özel gereksinimi vardır/);

// 18 yaş girildiğinde kapalı kalmalı (.seviye-sari uyarısı)
input('#cozger-yas', '18');
assert.ok($('#cozger-sonuc-kart .seviye-sari'), '18 yaş ÇÖZGER girişi sarı uyarı üretmeli');
$('[data-cozger-sablon="osb"]').click();
assert.equal($('[data-cozger-sablon="osb"]').getAttribute('aria-pressed'), 'true');
$('#cozger-sifirla').click();
assert.equal($('[data-cozger-sablon="osb"]').getAttribute('aria-pressed'), 'false');
assert.match(text('#cozger-not-cikti'), /VERİ BEKLENİYOR/i);

// 4. Modül 2 (RAM / BEP / Evde Eğitim & A4 Veli-Okul Rehberlik Yönlendirme Formu)
go('#/ram-bep-sinav');
input('#ram-kademe', 'lise-genel', 'change');
input('#ram-hafta', '14');
input('#ram-sinav', 'yks-ekpss', 'change');
check('[data-ram-gereksinim="dikkat-yurutucu"]', true);
check('[data-bep-uyarlama="on-sira"]', true);
check('[data-bep-uyarlama="ek-sure"]', true);
assert.match(text('#ram-sonuc-kart'), /16 ders saati/);
assert.match(text('#ram-not-cikti'), /ÖSYM/);

// A4 yazdırma kutusu: işaretlenen uyarlamalar ☑, işaretlenmeyenler ☐ olmalı
const a4Metin = text('#yazdir-okul-rehberlik');
assert.match(a4Metin, /☑\s*Dikkat dağıtıcı uyaranlardan/);
assert.match(a4Metin, /☑\s*Sınıf içi yazılı\/uygulama sınavlarında ek süre/);
assert.match(a4Metin, /☐\s*Günlük ders akışı ve geçişler/);
assert.match(a4Metin, /Öğrenci Adı Soyadı/);
assert.match(a4Metin, /Sınıf \/ Okul/);
assert.match(a4Metin, /Hekim Kaşe \/ İmza/);
$('#ram-yazdir').click();
assert.equal(yazdirCagrildi, 1, 'A4 yazdır düğmesi window.print() çağırmalı');

// Geçersiz hafta girildiğinde A4 çıktısındaki eski veri temizlenmeli ve window.print() engellenmeli
input('#ram-hafta', '250');
assert.ok(!text('#yazdir-okul-rehberlik').includes('16 ders saati'), 'Geçersiz girdide A4 üzerinde eski ders saati kalmamalı');
$('#ram-yazdir').click();
assert.equal(yazdirCagrildi, 1, 'Geçersiz girdide window.print() çağrılmamalı');
$('#ram-sifirla').click();

// iOS Safari ayırıcı engeli olmaması için tarih ve çoklu oran alanları inputmode="text" olmalı
assert.equal($('#adli-dogum-tarihi').getAttribute('inputmode'), 'text');
assert.equal($('#adli-olay-tarihi').getAttribute('inputmode'), 'text');
assert.equal($('#gecis-oranlar').getAttribute('inputmode'), 'text');

// 5. Modül 3 (Adli ÇRS — TCK 31-33, Sağır-Dilsiz +3 Yaş, Çift Mod Otomatik Temizleme ve SIFIR Ham Tarih Sızıntısı)
go('#/adli-crs');
input('#adli-dogum-tarihi', '15.05.2012');
input('#adli-olay-tarihi', '20.06.2026');
check('#adli-sagir-dilsiz', true);
check('#adli-sir-eksik', true);
check('#adli-istismar-kuskusu', true);
check('[data-ckk-tedbir="danismanlik"]', true);
// 14 yaş sağır-dilsiz -> TCK 33 delaletiyle md. 31/1 (<15 yaş sağır-dilsiz ceza sorumluluğu yok!)
assert.match(text('#adli-sonuc-kart'), /TCK md\. 33/);
assert.match(text('#adli-sonuc-kart'), /31\/1/);
assert.ok(!text('#adli-not-cikti').includes('15.05.2012'), 'Ham doğum tarihi taslağa sızmamalı');
assert.ok(!text('#adli-not-cikti').includes('20.06.2026'), 'Ham olay tarihi taslağa sızmamalı');
assert.ok($('#adli-istismar-kutu a[href="https://hypothermia15.github.io/cocuk-istismari-bildirim/"]'));

// Takvim modundan doğrudan yaş (#adli-yas) alanına geçildiğinde eski takvim tarihleri gölgeleme yapmamalı
check('#adli-sagir-dilsiz', false);
input('#adli-yas', '16');
assert.equal($('#adli-dogum-tarihi').value, '', 'Doğrudan yaş girildiğinde doğum tarihi temizlenmeli');
assert.equal($('#adli-olay-tarihi').value, '', 'Doğrudan yaş girildiğinde olay tarihi temizlenmeli');
assert.match(text('#adli-sonuc-kart'), /31\/3/);

$('#adli-sifirla').click();
assert.equal($('#adli-dogum-tarihi').value, '');
assert.equal($('#adli-olay-tarihi').value, '');
assert.match(text('#adli-not-cikti'), /VERİ BEKLENİYOR/i);

// 6. Modül 4 (18 Yaş Erişkin Geçiş, Balthazard ve TMK 405 / 419/3)
go('#/gecis-18-yas');
input('#gecis-yas', '17,8');
input('#gecis-oranlar', '50, 40');
check('#gecis-tam-bagimli', true);
input('#gecis-ehliyet', 'agir-kisitli', 'change');
assert.match(text('#gecis-sonuc-kart'), /%70/);
assert.match(text('#gecis-not-cikti'), /TMK md\. 419\/3/);

// KVKK Doğrulaması: 4 modül boyunca hiçbir klinik/tarih verisi localStorage'a yazılmamalı!
assert.equal(
  storageKayitlari.length,
  kayitOncesiSayi,
  `Klinik/tarih etkileşimi sırasında localStorage yazımı yapılamaz: ${JSON.stringify(storageKayitlari.slice(kayitOncesiSayi))}`
);

// 7. CSS erişilebilirlik, koyu mod kontrast, hareket azaltma ve @media print A4 monokrom kuralları
assert.match(cssText, /@media\s+print/);
assert.match(cssText, /color-scheme:\s*light\s*!important/);
assert.match(cssText, /#ffffff/i);
assert.match(cssText, /#000000/i);
assert.match(cssText, /:root\[data-theme="dark"\]\s*\.cip:hover/);
assert.match(cssText, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
assert.match(cssText, /@container/);

// 8. Pusula (6 senaryo), 12 Vaka Sınavı ve 25 DOI Kaynakça + sw.js kontrolü
go('#/pusula');
const pusulaKartlar = all('#pusula-listesi [data-go]');
assert.equal(pusulaKartlar.length, 6);
pusulaKartlar[3].click();
assert.equal($('.view.aktif')?.id, 'v-adli-crs');

let sonOdaklananEl = null;
const origFocus = window.HTMLElement.prototype.focus;
window.HTMLElement.prototype.focus = function (...args) {
  sonOdaklananEl = this;
  if (typeof origFocus === 'function') return origFocus.apply(this, args);
};

go('#/test');
assert.equal(all('.vaka-kart').length, 12);
ctx.CRSMevzuat.VAKA_SORULARI_12.forEach((v, idx) => {
  const canliKartlar = all('.vaka-kart');
  const secenekBtn = canliKartlar[idx].querySelectorAll('[data-secenek]')[v.dogru];
  assert.ok(secenekBtn, `Vaka ${v.id} doğru seçenek düğmesi eksik`);
  sonOdaklananEl = null;
  secenekBtn.click();
  assert.ok(sonOdaklananEl, `Vaka ${v.id} yeniden çizim sonrası klavye odağını korumalı`);
  assert.equal(sonOdaklananEl.getAttribute('data-vaka'), v.id);
  assert.equal(sonOdaklananEl.getAttribute('data-secenek'), String(v.dogru));
});
assert.match(text('#test-skor'), /12\s*\/\s*12/);
assert.equal(storageKayitlari.length, kayitOncesiSayi, 'Vaka sınavı yanıtları localStorage içine yazılamaz');

go('#/kaynakca');
const doiLinkleri = all('#kaynakca-listesi a[href^="https://doi.org/10."]');
assert.equal(doiLinkleri.length, 25);
assert.equal(new Set(doiLinkleri.map((a) => a.getAttribute('href').toLowerCase())).size, 25);

assert.match(swText, /ignoreSearch:\s*true/);
assert.match(swText, /kapak\.jpg/);

console.log('REGRESSION_OK');
