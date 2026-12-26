import test from 'node:test';
import assert from 'node:assert/strict';
import '../rehber.js';

const M = globalThis.CRSMevzuat;

test('test_parseVeYasHesabi_birthday_boundary_invalid_dates_and_comma', () => {
  assert.ok(M, 'globalThis.CRSMevzuat export edilmeli');
  assert.equal(M.parseKlinikSayi(''), null);
  assert.equal(M.parseKlinikSayi('   '), null);
  assert.equal(M.parseKlinikSayi(null), null);
  assert.equal(M.parseKlinikSayi(undefined), null);
  assert.equal(M.parseKlinikSayi('abc'), null);
  assert.equal(M.parseKlinikSayi('14,5'), 14.5);
  assert.equal(M.parseKlinikSayi(' 17.75 '), 17.75);

  const bos = M.hesaplaOlayYasi({});
  assert.equal(bos.gecerli, true);
  assert.equal(bos.durum, 'veri-bekleniyor');
  assert.equal(bos.ondalikYas, null);

  // 12. yas gununden 1 gun once -> henuz 11 yasini doldurmus (<12 yas, TCK 31/1)
  const onBirSonGun = M.hesaplaOlayYasi({ dogumTarihi: '15.05.2012', olayTarihi: '14.05.2024' });
  assert.equal(onBirSonGun.gecerli, true);
  assert.equal(onBirSonGun.durum, 'hesaplandi');
  assert.equal(onBirSonGun.tamYil, 11);
  assert.ok(onBirSonGun.ondalikYas < 12, `ondalikYas < 12 bekleniyordu: ${onBirSonGun.ondalikYas}`);

  // Tam 12. yas gunu -> 12 yasini doldurmus (12-15 yas, TCK 31/2)
  const tamOnIki = M.hesaplaOlayYasi({ dogumTarihi: '15.05.2012', olayTarihi: '15.05.2024' });
  assert.equal(tamOnIki.gecerli, true);
  assert.equal(tamOnIki.tamYil, 12);
  assert.ok(tamOnIki.ondalikYas >= 12);

  // ISO YYYY-MM-DD desteklenmeli
  const isoTarih = M.hesaplaOlayYasi({ dogumTarihi: '2011-03-10', olayTarihi: '2026-06-10' });
  assert.equal(isoTarih.gecerli, true);
  assert.equal(isoTarih.tamYil, 15);
  assert.equal(isoTarih.tamAy, 3);

  // Yil + ay metin modu
  const yilAy = M.hesaplaOlayYasi({ yasMetin: '14', ayMetin: '6' });
  assert.equal(yilAy.gecerli, true);
  assert.equal(yilAy.tamYil, 14);
  assert.ok(Math.abs(yilAy.ondalikYas - 14.5) < 0.01);

  // Gecersiz takvim tarihi (31 Subat), ters tarih ve sinir disi yas kapali kalmali
  assert.equal(M.hesaplaOlayYasi({ dogumTarihi: '31.02.2012', olayTarihi: '15.05.2024' }).gecerli, false);
  assert.equal(M.hesaplaOlayYasi({ dogumTarihi: '15.05.2025', olayTarihi: '15.05.2024' }).gecerli, false);
  assert.equal(M.hesaplaOlayYasi({ yasMetin: 'abc' }).gecerli, false);
  assert.equal(M.hesaplaOlayYasi({ yasMetin: '-1' }).gecerli, false);
  assert.equal(M.hesaplaOlayYasi({ yasMetin: '30' }).gecerli, false);
  assert.equal(M.hesaplaOlayYasi({ yasMetin: '14', ayMetin: '13' }).gecerli, false);
});

test('test_cozger_max_level_no_balthazard_and_age18_guard', () => {
  assert.equal(M.COZGER_DUZEYLERI_8.length, 8);
  assert.equal(M.EK1_ONERILER_10.length, 10);
  assert.equal(M.COZGER_SABLONLAR_10.length, 10);
  const gecerliEk1 = new Set(M.EK1_ONERILER_10.map((x) => x.id));
  for (const s of M.COZGER_SABLONLAR_10) {
    assert.ok(s.ek1.length >= 1, `${s.id} en az 1 Ek-1 onerisi icermeli`);
    for (const k of s.ek1) assert.ok(gecerliEk1.has(k), `Bilinmeyen Ek-1 kodu: ${k}`);
  }

  // Bos/notr baslangic -> veri-bekleniyor, kurgusal karar basmaz
  const bos = M.degerlendirCozgerKurul({
    yasMetin: '',
    alanlar: { bilissel: 0, crs: 0, dil: 0, diger: 0 },
    ek1Secili: [],
    sureTipi: 'sureli',
    sureYil: '2',
  });
  assert.equal(bos.gecerli, true);
  assert.equal(bos.durum, 'veri-bekleniyor');
  assert.match(bos.kurulNotu, /veri|seçilmedi|bekleniyor/i);

  // Coklu alan: Hafif OGV (2: %40-49) + CRS OGV (1: %20-39) + Dil OGV (1: %20-39)
  // Madde 8/1-g uyarinca toplanmaz / Balthazard yapilmaz -> en ust duzey 2 (%40-49)
  const coklu = M.degerlendirCozgerKurul({
    yasMetin: '8,5',
    alanlar: { bilissel: 2, crs: 1, dil: 1, diger: 0 },
    ek1Secili: ['ek1-bilissel', 'ek1-dil-konusma', 'ek1-oog'],
    sureTipi: 'sureli',
    sureYil: '2',
  });
  assert.equal(coklu.gecerli, true);
  assert.equal(coklu.durum, 'hesaplandi');
  assert.equal(coklu.enUstKod, 2);
  assert.equal(coklu.duzeyBilgisi.ek3Oran, '%40–49');
  assert.equal(coklu.cokluAlan, true);
  assert.equal(coklu.agirEngelli, false);
  assert.equal(coklu.fotografZorunlu, false);
  assert.equal(coklu.eriskinGecisPenceresi, false);
  assert.match(coklu.kurulNotu, /Madde 8\/1-g/);
  assert.match(coklu.kurulNotu, /Balthazard|toplanmaz/i);

  // Son 3 duzey (5, 6, 7) Madde 15/1 agir engellilik + 15 yas ustu fotograf + 17.75+ <3 ay gecis penceresi
  for (const agirKod of [5, 6, 7]) {
    const agir = M.degerlendirCozgerKurul({
      yasMetin: '17,8',
      alanlar: { bilissel: 0, crs: agirKod, dil: 0, diger: 0 },
      ek1Secili: ['ek1-osb'],
      sureTipi: 'surekli',
      sureYil: '',
    });
    assert.equal(agir.gecerli, true);
    assert.equal(agir.agirEngelli, true);
    assert.equal(agir.fotografZorunlu, true);
    assert.equal(agir.eriskinGecisPenceresi, true);
  }

  // 18 yas ve ustu COZGER duzenlenemez -> kapali kalmali (gecerli: false)
  const onSekiz = M.degerlendirCozgerKurul({
    yasMetin: '18',
    alanlar: { bilissel: 2, crs: 0, dil: 0, diger: 0 },
    ek1Secili: [],
    sureTipi: 'sureli',
    sureYil: '1',
  });
  assert.equal(onSekiz.gecerli, false);

  // Bilinmeyen kademe kodu veya sureTipi -> kapali kalmali
  assert.equal(
    M.degerlendirCozgerKurul({
      yasMetin: '10',
      alanlar: { bilissel: 99, crs: 0, dil: 0, diger: 0 },
      ek1Secili: [],
      sureTipi: 'sureli',
      sureYil: '1',
    }).gecerli,
    false
  );
  assert.equal(
    M.degerlendirCozgerKurul({
      yasMetin: '10',
      alanlar: { bilissel: 1, crs: 0, dil: 0, diger: 0 },
      ek1Secili: [],
      sureTipi: 'bilinmeyen',
      sureYil: '1',
    }).gecerli,
    false
  );
});

test('test_meb_ram_bep_madde14_evde_egitim_and_yks_vs_lgs', () => {
  const yetersizSure = M.degerlendirRamBepSinav({
    kademe: 'ortaokul',
    gereksinimler: ['tik-kaygi-duygudurum'],
    cozgerDurumu: 'var',
    raporHaftaMetin: '8',
    hedefSinav: 'lgs',
    seciliUyarlamalar: ['on-sira', 'ek-sure'],
  });
  assert.equal(yetersizSure.gecerli, true);
  assert.equal(yetersizSure.evdeEgitimDurumu, 'sure-yetersiz');
  assert.equal(yetersizSure.asgariDersSaati, null);

  const ortaokulEvde = M.degerlendirRamBepSinav({
    kademe: 'ortaokul',
    gereksinimler: ['kronik-tibbi-evde'],
    cozgerDurumu: 'var',
    raporHaftaMetin: '14',
    hedefSinav: 'lgs',
    seciliUyarlamalar: ['ek-sure'],
  });
  assert.equal(ortaokulEvde.gecerli, true);
  assert.equal(ortaokulEvde.evdeEgitimDurumu, 'uygun');
  assert.equal(ortaokulEvde.asgariDersSaati, 10);

  const liseGenelEvde = M.degerlendirRamBepSinav({
    kademe: 'lise-genel',
    gereksinimler: ['kronik-tibbi-evde'],
    cozgerDurumu: 'var',
    raporHaftaMetin: '12',
    hedefSinav: 'yks-ekpss',
    seciliUyarlamalar: ['ek-sure', 'tek-kisilik-salon'],
  });
  assert.equal(liseGenelEvde.gecerli, true);
  assert.equal(liseGenelEvde.evdeEgitimDurumu, 'uygun');
  assert.equal(liseGenelEvde.asgariDersSaati, 16);
  assert.match(liseGenelEvde.poliklinikEgitimNotu, /ÖSYM/);
  assert.match(liseGenelEvde.itirazBilgisi, /30 takvim günü/);
  assert.match(liseGenelEvde.itirazBilgisi, /30 iş günü/);

  const liseMeslek9 = M.degerlendirRamBepSinav({
    kademe: 'lise-meslek-9',
    gereksinimler: ['kronik-tibbi-evde'],
    cozgerDurumu: 'var',
    raporHaftaMetin: '12',
    hedefSinav: 'yok',
    seciliUyarlamalar: [],
  });
  assert.equal(liseMeslek9.evdeEgitimDurumu, 'uygun');
  assert.equal(liseMeslek9.asgariDersSaati, 16);

  const liseMeslekUst = M.degerlendirRamBepSinav({
    kademe: 'lise-meslek-10-12',
    gereksinimler: ['kronik-tibbi-evde'],
    cozgerDurumu: 'var',
    raporHaftaMetin: '16',
    hedefSinav: 'yok',
    seciliUyarlamalar: [],
  });
  assert.equal(liseMeslekUst.gecerli, true);
  assert.equal(liseMeslekUst.evdeEgitimDurumu, 'meslek-ust-sinif-kisiti');
  assert.ok(liseMeslekUst.uyarilar.some((u) => /9\. sınıf|atölye/i.test(u)));

  // Bilinmeyen kademe veya negatif hafta -> kapali kalmali
  assert.equal(
    M.degerlendirRamBepSinav({
      kademe: 'gecersiz-kademe',
      gereksinimler: [],
      cozgerDurumu: 'var',
      raporHaftaMetin: '',
      hedefSinav: 'yok',
      seciliUyarlamalar: [],
    }).gecerli,
    false
  );
  assert.equal(
    M.degerlendirRamBepSinav({
      kademe: 'ilkokul',
      gereksinimler: [],
      cozgerDurumu: 'var',
      raporHaftaMetin: '-4',
      hedefSinav: 'yok',
      seciliUyarlamalar: [],
    }).gecerli,
    false
  );
});

test('test_tck31_tck33_deaf_mute_shift_yargitay_guards_and_zero_date_leak', () => {
  // Bos baslangic -> veri-bekleniyor
  const bos = M.degerlendirAdliCrs({ yasGirdi: {} });
  assert.equal(bos.gecerli, true);
  assert.equal(bos.durum, 'veri-bekleniyor');

  // Normal isitme: <12 yas -> TCK 31/1
  const kucuk12 = M.degerlendirAdliCrs({
    yasGirdi: { yasMetin: '11,9' },
    sagirDilsiz: false,
  });
  assert.equal(kucuk12.rejimKodu, 'tck31-1');
  assert.equal(kucuk12.raporSorusuGerekli, false);

  // Normal isitme: 12-15 yas -> TCK 31/2 (algilama var ama yonlendirme gelismemis -> kusur yetenegi yok / CMK 223/3-a)
  const onUcKusursuz = M.degerlendirAdliCrs({
    yasGirdi: { dogumTarihi: '15.05.2012', olayTarihi: '20.06.2026' },
    sagirDilsiz: false,
    algilamaGelismis: 'evet',
    yonlendirmeGelismis: 'hayir',
    erginKilinmaEvlenme: true,
    sirEksik: true,
    oncekiSuclarRaporuVar: true,
    istismarMagduriyetKuskusu: true,
    ckkTedbirleri: ['danismanlik', 'saglik'],
  });
  assert.equal(onUcKusursuz.gecerli, true);
  assert.equal(onUcKusursuz.rejimKodu, 'tck31-2');
  assert.equal(onUcKusursuz.raporSorusuGerekli, true);
  assert.match(onUcKusursuz.kusurYetenegi, /CMK md\. 223\/3-a|ceza sorumluluğu bulunma/i);
  assert.ok(onUcKusursuz.yargitayUyarilari.some((u) => /TMK md\. 11/i.test(u)));
  assert.ok(onUcKusursuz.yargitayUyarilari.some((u) => /Sosyal İnceleme Raporu|SİR/i.test(u)));
  assert.ok(onUcKusursuz.yargitayUyarilari.some((u) => /somut fiil|eski/i.test(u)));
  assert.equal(onUcKusursuz.istismarYonlendirmeUrl, 'https://hypothermia15.github.io/cocuk-istismari-bildirim/');
  // KVKK KURALI: Ham dogum tarihi ve olay tarihi taslak metne ASLA yazilmamali!
  assert.ok(!onUcKusursuz.adliKanaatTaslagi.includes('15.05.2012'), 'Ham dogum tarihi taslaga sizmamali');
  assert.ok(!onUcKusursuz.adliKanaatTaslagi.includes('20.06.2026'), 'Ham olay tarihi taslaga sizmamali');

  // Normal isitme: 15-18 yas -> TCK 31/3
  const onAlti = M.degerlendirAdliCrs({
    yasGirdi: { yasMetin: '16,2' },
    sagirDilsiz: false,
    tck32Kuskusu: true,
  });
  assert.equal(onAlti.rejimKodu, 'tck31-3');
  assert.match(onAlti.adliKanaatTaslagi, /TCK md\. 32/);

  // Sagir ve dilsiz (TCK md. 33 +3 yas kaydirma):
  // 14.2 yas (<15) -> TCK 33 -> md. 31/1 (ceza sorumlulugu mutlak yok)
  const sd14 = M.degerlendirAdliCrs({ yasGirdi: { yasMetin: '14,2' }, sagirDilsiz: true });
  assert.equal(sd14.rejimKodu, 'tck33-31-1');
  assert.equal(sd14.raporSorusuGerekli, false);

  // 16.5 yas (15-18) -> TCK 33 -> md. 31/2 (algilama + yonlendirme zorunlu!)
  const sd16 = M.degerlendirAdliCrs({
    yasGirdi: { yasMetin: '16,5' },
    sagirDilsiz: true,
    algilamaGelismis: 'evet',
    yonlendirmeGelismis: 'evet',
  });
  assert.equal(sd16.rejimKodu, 'tck33-31-2');
  assert.equal(sd16.raporSorusuGerekli, true);

  // 19.5 yas (18-21) -> TCK 33 -> md. 31/3 (indirimli rejim!)
  const sd19 = M.degerlendirAdliCrs({ yasGirdi: { yasMetin: '19,5' }, sagirDilsiz: true });
  assert.equal(sd19.rejimKodu, 'tck33-31-3');
  assert.equal(sd19.raporSorusuGerekli, false);
});

test('test_gecis_18_yas_balthazard_and_tmk_405_419', () => {
  const bos = M.hesaplaBalthazardVeGecis({ yasMetin: '', oranlarMetin: '' });
  assert.equal(bos.gecerli, true);
  assert.equal(bos.durum, 'veri-bekleniyor');

  // 17.8 yas (18 yasa <3 ay) + Balthazard 50, 40 -> 70 + Tam Bagimli + Agir Kisitli
  const aktif70 = M.hesaplaBalthazardVeGecis({
    yasMetin: '17,8',
    oranlarMetin: '40, 50',
    tamBagimli: true,
    ozbakimKararKapasitesi: 'agir-kisitli',
  });
  assert.equal(aktif70.gecerli, true);
  assert.equal(aktif70.gecisEvresi, 'aktif-pencere-3ay');
  assert.deepEqual(aktif70.siraliOranlar, [50, 40]);
  assert.equal(aktif70.birlesikOran, 70);
  assert.equal(aktif70.evdeBakimUygun, true);
  assert.equal(aktif70.otvIstisnasiUygun, false);
  assert.match(aktif70.ehliyetOnerisi, /TMK md\. 405/);
  assert.match(aktif70.ehliyetOnerisi, /TMK md\. 419\/3/);

  // 3 oranli Balthazard: 40, 30, 20 -> 40 + 60*0.30 = 58 -> 58 + 42*0.20 = 66.4 -> 66
  const uclu = M.hesaplaBalthazardVeGecis({
    yasMetin: '18,2',
    oranlarMetin: '30, 20, 40',
    tamBagimli: false,
    ozbakimKararKapasitesi: 'bagimsiz-destekli',
  });
  assert.equal(uclu.gecerli, true);
  assert.equal(uclu.gecisEvresi, 'eriskin-donem');
  assert.equal(uclu.birlesikOran, 66);
  assert.equal(uclu.evdeBakimUygun, false);
  assert.match(uclu.ehliyetOnerisi, /destekli karar verme/i);

  // %90 tek veya birlesik oran -> OTV istisnasi uygun
  const doksan = M.hesaplaBalthazardVeGecis({
    yasMetin: '18',
    oranlarMetin: '90',
    tamBagimli: true,
    ozbakimKararKapasitesi: 'agir-kisitli',
  });
  assert.equal(doksan.otvIstisnasiUygun, true);

  // Gecersiz oran (>100 veya metin) veya sinir disi yas (<15 / >25) -> kapali kalmali
  assert.equal(M.hesaplaBalthazardVeGecis({ yasMetin: '18', oranlarMetin: '120, 30' }).gecerli, false);
  assert.equal(M.hesaplaBalthazardVeGecis({ yasMetin: '18', oranlarMetin: 'elli' }).gecerli, false);
  assert.equal(M.hesaplaBalthazardVeGecis({ yasMetin: '12', oranlarMetin: '50' }).gecerli, false);
});

test('test_kaynakca_25_and_vaka_12_balanced_distribution', () => {
  assert.equal(M.KAYNAKCA_25.length, 25);
  const doiler = new Set();
  for (const k of M.KAYNAKCA_25) {
    assert.match(k.doi, /^10\.\d{4,9}\/\S+$/);
    doiler.add(k.doi.toLowerCase());
  }
  assert.equal(doiler.size, 25, '25 DOI tamami benzersiz olmali');

  assert.equal(M.VAKA_SORULARI_12.length, 12);
  const modulSayac = {};
  const sikSayac = { 0: 0, 1: 0, 2: 0, 3: 0 };
  for (const v of M.VAKA_SORULARI_12) {
    assert.equal(v.secenekler.length, 4);
    assert.ok([0, 1, 2, 3].includes(v.dogru));
    assert.ok(doiler.has(v.doi.toLowerCase()), `Vaka ${v.id} kaynakcada olmayan DOI kullaniyor: ${v.doi}`);
    modulSayac[v.modul] = (modulSayac[v.modul] || 0) + 1;
    sikSayac[v.dogru] += 1;
  }
  assert.deepEqual(modulSayac, {
    'cozger-kurul': 3,
    'ram-bep-sinav': 3,
    'adli-crs': 3,
    'gecis-18-yas': 3,
  });
  assert.deepEqual(sikSayac, { 0: 3, 1: 3, 2: 3, 3: 3 });
});

test('test_ram_evde_egitim_requires_kademe_and_zero_week_guard', () => {
  // Kademe secilmeden ("") 14 hafta girildiginde kurgusal "10 ders saati" basilmamali!
  const kademesiz = M.degerlendirRamBepSinav({
    kademe: '',
    gereksinimler: ['kronik-tibbi-evde'],
    cozgerDurumu: 'var',
    raporHaftaMetin: '14',
    hedefSinav: 'yok',
    seciliUyarlamalar: [],
  });
  assert.equal(kademesiz.gecerli, true);
  assert.equal(kademesiz.evdeEgitimDurumu, 'kademe-bekleniyor');
  assert.equal(kademesiz.asgariDersSaati, null);
  assert.ok(!/10 ders saati/.test(kademesiz.yerlestirmeOnerisi));
  assert.ok(kademesiz.uyarilar.some((u) => /öğretim kademesi/i.test(u)));

  // "0" hafta -> <12 hafta oldugu icin 'sure-yetersiz' donmeli
  const sifirHafta = M.degerlendirRamBepSinav({
    kademe: 'ortaokul',
    gereksinimler: [],
    cozgerDurumu: 'var',
    raporHaftaMetin: '0',
    hedefSinav: 'yok',
    seciliUyarlamalar: [],
  });
  assert.equal(sifirHafta.gecerli, true);
  assert.equal(sifirHafta.evdeEgitimDurumu, 'sure-yetersiz');
});

test('test_hesaplaOlayYasi_rejects_conflicting_dual_mode_inputs', () => {
  const cakisik = M.hesaplaOlayYasi({
    yasMetin: '16',
    dogumTarihi: '15.05.2012',
    olayTarihi: '14.05.2024',
  });
  assert.equal(cakisik.gecerli, false);
  assert.equal(cakisik.durum, 'gecersiz');
});

test('test_adli_no_unverified_dogrulandi_and_tck32_eski_rapor_guards_plus_balthazard_percent', () => {
  const varsayilanOnUc = M.degerlendirAdliCrs({
    yasGirdi: { yasMetin: '13,5' },
    algilamaGelismis: 'evet',
    yonlendirmeGelismis: 'evet',
  });
  assert.equal(varsayilanOnUc.gecerli, true);
  assert.ok(
    !/bütünlüğü doğrulandı/i.test(varsayilanOnUc.adliKanaatTaslagi),
    'Teyit edilmemis gecmis zamanli "dogrulandi" beyani yer almamali'
  );
  assert.match(varsayilanOnUc.adliKanaatTaslagi, /doğrulanmalıdır/i);

  const tck32VeYetenek = M.degerlendirAdliCrs({
    yasGirdi: { yasMetin: '13,5' },
    algilamaGelismis: 'evet',
    yonlendirmeGelismis: 'evet',
    tck32Kuskusu: true,
  });
  assert.match(tck32VeYetenek.kusurYetenegi, /TCK md\. 32/i);

  const eskiRaporVeYetenek = M.degerlendirAdliCrs({
    yasGirdi: { yasMetin: '13,5' },
    algilamaGelismis: 'evet',
    yonlendirmeGelismis: 'evet',
    oncekiSuclarRaporuVar: true,
  });
  assert.match(eskiRaporVeYetenek.kusurYetenegi, /somut fiil/i);

  // Mobil kullanicilar "%50, %40" yazdiginda da Balthazard temiz ayristirilmali
  const yuzdeli = M.hesaplaBalthazardVeGecis({
    yasMetin: '18',
    oranlarMetin: '%50, %40',
  });
  assert.equal(yuzdeli.gecerli, true);
  assert.equal(yuzdeli.birlesikOran, 70);
});

test('test_cozger_sureli_crossing_18_appends_madde_11_6_ceiling', () => {
  // 16,5 yas + 2 yil sureli -> 18,5 > 18 oldugundan Madde 11/6 uyarinca 18. yas gununde sona erecegi belirtilmeli
  const tasanSureli = M.degerlendirCozgerKurul({
    yasMetin: '16,5',
    alanlar: { bilissel: 2, crs: 0, dil: 0, diger: 0 },
    ek1Secili: ['ek1-bilissel'],
    sureTipi: 'sureli',
    sureYil: '2',
  });
  assert.equal(tasanSureli.gecerli, true);
  assert.match(tasanSureli.kurulNotu, /Önerilen Rapor Geçerlilik Süresi:.*18 yaş.*Madde 11\/6/i);
  assert.ok(tasanSureli.uyarilar.some((u) => /Madde 11\/6/.test(u) && /18/.test(u)));

  // 10 yas + 2 yil sureli -> 12 <= 18 oldugundan 18 yas tavan eklemesi yapilmamali
  const tasmayan = M.degerlendirCozgerKurul({
    yasMetin: '10',
    alanlar: { bilissel: 2, crs: 0, dil: 0, diger: 0 },
    ek1Secili: ['ek1-bilissel'],
    sureTipi: 'sureli',
    sureYil: '2',
  });
  assert.equal(tasmayan.gecerli, true);
  assert.ok(!/Önerilen Rapor Geçerlilik Süresi:.*18 yaş/i.test(tasmayan.kurulNotu));
});
