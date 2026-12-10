import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { collectionGroup, doc, setDoc, getDoc, getDocs, addDoc, updateDoc, collection, query, where, orderBy } from 'firebase/firestore';
import fs from 'fs';
const env = await initializeTestEnvironment({ projectId: 'demo-test', firestore: { rules: fs.readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8085 } });
await env.withSecurityRulesDisabled(async (c) => {
  const d = c.firestore();
  await setDoc(doc(d, 'kullanicilar', '+901'), { rol: 'yonetici' });
  await setDoc(doc(d, 'kullanicilar', '+902'), { rol: 'koc' });
  await setDoc(doc(d, 'kullanicilar', '+903'), { rol: 'veli', bagliKisiler: ['k1'] });
  await setDoc(doc(d, 'kisiler', 'k1'), { ad: 'A', kocIds: [], grupKocIds: ['+902'] });
  await setDoc(doc(d, 'kisiler', 'k2'), { ad: 'B', kocIds: [] });
  await setDoc(doc(d, 'satilanPaketler', 'p1'), { kisiId: 'k1', tur: 'bireysel', listeFiyati: 100, uygulananFiyat: 80 });
  await setDoc(doc(d, 'satilanPaketler', 'p2'), { kisiId: 'k2', tur: 'bireysel', listeFiyati: 100, uygulananFiyat: 100 });
  await setDoc(doc(d, 'odemeler', 'o1'), { kisiId: 'k1', satilanPaketId: 'p1', tutar: 50, tahsilEdenKocId: '+901', silindi: false });
  await setDoc(doc(d, 'bildirimler', 'b1'), { aliciKullaniciId: '+903', tarih: new Date(), okundu: false });
});
const koc = env.authenticatedContext('u2', { telefon: '+902' }).firestore();
const veli = env.authenticatedContext('u3', { telefon: '+903' }).firestore();
let hata = false;
const t = async (ad, p) => { try { await p; console.log('✓', ad); } catch (e) { hata = true; console.log('✗', ad, e.message); } };
await t('koç kendi öğrencisinin paketlerini sorgular', assertSucceeds(getDocs(query(collection(koc, 'satilanPaketler'), where('kisiId', '==', 'k1')))));
await t('koç başkasının paketlerini sorgulayamaz', assertFails(getDocs(query(collection(koc, 'satilanPaketler'), where('kisiId', '==', 'k2')))));
await t('koç kendi öğrencisinin ödemelerini sorgular', assertSucceeds(getDocs(query(collection(koc, 'odemeler'), where('kisiId', '==', 'k1')))));
await t('koç liste fiyatıyla bireysel paket atar', assertSucceeds(addDoc(collection(koc, 'satilanPaketler'), { kisiId: 'k1', tur: 'bireysel', listeFiyati: 100, uygulananFiyat: 100 })));
await t('koç indirimli paket atayamaz', assertFails(addDoc(collection(koc, 'satilanPaketler'), { kisiId: 'k1', tur: 'bireysel', listeFiyati: 100, uygulananFiyat: 90 })));
await t('koç grup dönem kaydı açamaz', assertFails(setDoc(doc(koc, 'satilanPaketler', 'g_x'), { kisiId: 'k1', tur: 'grup', listeFiyati: 100, uygulananFiyat: 100 })));
await t('koç fiyatı değiştiremez', assertFails(updateDoc(doc(koc, 'satilanPaketler', 'p1'), { uygulananFiyat: 1 })));
await t('koç ödeme kaydeder', assertSucceeds(addDoc(collection(koc, 'odemeler'), { kisiId: 'k1', satilanPaketId: 'p1', tutar: 30, tahsilEdenKocId: '+902', silindi: false })));
await t('koç başkası adına ödeme kaydedemez', assertFails(addDoc(collection(koc, 'odemeler'), { kisiId: 'k1', satilanPaketId: 'p1', tutar: 30, tahsilEdenKocId: '+901', silindi: false })));
await t('koç ödemeyi düzeltir', assertSucceeds(updateDoc(doc(koc, 'odemeler', 'o1'), { tutar: 60 })));
await t('koç ödemeyi silemez', assertFails(updateDoc(doc(koc, 'odemeler', 'o1'), { silindi: true })));
await t('veli paketi doğrudan okuyamaz (liste fiyatı)', assertFails(getDocs(query(collection(veli, 'satilanPaketler'), where('kisiId', '==', 'k1')))));
await t('veli kendi bildirimlerini sıralı sorgular', assertSucceeds(getDocs(query(collection(veli, 'bildirimler'), where('aliciKullaniciId', '==', '+903'), orderBy('tarih', 'desc')))));
await t('veli bildirimi okundu yapar', assertSucceeds(updateDoc(doc(veli, 'bildirimler', 'b1'), { okundu: true })));
const ogr = env.authenticatedContext('u4', { telefon: '+904' }).firestore();
await env.withSecurityRulesDisabled(async (c) => {
  await setDoc(doc(c.firestore(), 'kullanicilar', '+904'), { rol: 'ogrenci', bagliKisiler: ['k1'] });
  await setDoc(doc(c.firestore(), 'kisiler', 'k1', 'evProgrami', 'aktif'), { egzersizler: [] });
});
await t('veli çocuğu için wellness doldurur', assertSucceeds(setDoc(doc(veli, 'kisiler', 'k1', 'wellness', '2026-11-12'), { dolduran: '+903', uyku: 4 })));
await t('veli aynı gün kendi formunu düzeltir', assertSucceeds(setDoc(doc(veli, 'kisiler', 'k1', 'wellness', '2026-11-12'), { dolduran: '+903', uyku: 5 })));
await t('öğrenci velinin formunu değiştiremez', assertFails(setDoc(doc(ogr, 'kisiler', 'k1', 'wellness', '2026-11-12'), { dolduran: '+904', uyku: 1 })));
await t('veli başka çocuğa wellness giremez', assertFails(setDoc(doc(veli, 'kisiler', 'k2', 'wellness', '2026-11-12'), { dolduran: '+903', uyku: 4 })));
await t('veli başkası adına dolduramaz', assertFails(setDoc(doc(veli, 'kisiler', 'k1', 'wellness', '2026-11-13'), { dolduran: '+904', uyku: 4 })));
await t('öğrenci ev programını okur', assertSucceeds(getDoc(doc(ogr, 'kisiler', 'k1', 'evProgrami', 'aktif'))));
await t('öğrenci ev programını değiştiremez', assertFails(setDoc(doc(ogr, 'kisiler', 'k1', 'evProgrami', 'aktif'), { egzersizler: [1] })));
await t('öğrenci "yaptım" işaretler', assertSucceeds(setDoc(doc(ogr, 'kisiler', 'k1', 'evYapilan', '2026-11-12'), { dolduran: '+904', yapilanlar: [0] })));
await t('öğrenci koç notlarını okuyamaz', assertFails(getDoc(doc(ogr, 'kisiler', 'k1', 'ozel', 'notlar'))));
await t('öğrenci grubu okuyamaz', assertFails(getDocs(collection(ogr, 'gruplar'))));
await t('koç düet paketi atar', assertSucceeds(addDoc(collection(koc, 'satilanPaketler'), { kisiId: 'k1', tur: 'duet', listeFiyati: 100, uygulananFiyat: 100 })));
await t('koç ek ücret açamaz (yönetici girer)', assertFails(setDoc(doc(koc, 'satilanPaketler', 'ek_k1_x'), { kisiId: 'k1', tur: 'ek', listeFiyati: 100, uygulananFiyat: 100 })));
await t('koç sakatlık kaydı açar', assertSucceeds(setDoc(doc(koc, 'kisiler', 'k1', 'sakatliklar', 's1'), { bolge: 'Diz', asama: 1 })));
await t('koç fizyoterapist görüşmesi ekler', assertSucceeds(setDoc(doc(koc, 'kisiler', 'k1', 'sakatliklar', 's1', 'gorusmeler', 'g1'), { ozet: 'x' })));
await t('koç kişi özetine aktif sakatlık yazar', assertSucceeds(updateDoc(doc(koc, 'kisiler', 'k1'), { aktifSakatliklar: [{ id: 's1', bolge: 'Diz', asama: 1 }] })));
await t('öğrenci sakatlık ayrıntısını okuyamaz', assertFails(getDoc(doc(ogr, 'kisiler', 'k1', 'sakatliklar', 's1'))));
await t('koç sakatlık kütüphanesini okur', assertSucceeds(getDocs(collection(koc, 'sakatlikTipleri'))));
await t('koç sakatlık kütüphanesini değiştiremez', assertFails(setDoc(doc(koc, 'sakatlikTipleri', 'x'), { ad: 'x' })));
await t('koç liste ücretiyle aylık abonelik atar', assertSucceeds(setDoc(doc(koc, 'satilanPaketler', 'ab1'), { kisiId: 'k1', tur: 'abonelik', listeFiyati: 0, uygulananFiyat: 0, aylikListe: 3000, aylikUcret: 3000 })));
await t('koç indirimli abonelik atayamaz', assertFails(setDoc(doc(koc, 'satilanPaketler', 'ab2'), { kisiId: 'k1', tur: 'abonelik', listeFiyati: 0, uygulananFiyat: 0, aylikListe: 3000, aylikUcret: 2500 })));
await t('koç abonelik ayını açar', assertSucceeds(setDoc(doc(koc, 'satilanPaketler', 'a_ab1_2026-11-06'), { kisiId: 'k1', tur: 'abonelikDonem', listeFiyati: 3000, uygulananFiyat: 3000 })));
await t('koç aylık ücreti değiştiremez', assertFails(updateDoc(doc(koc, 'satilanPaketler', 'ab1'), { aylikUcret: 1 })));
await t('koç ders değişikliği kaydeder', assertSucceeds(setDoc(doc(koc, 'dersDegisiklik', 'k1__2026-11-17'), { sahipTip: 'kisi', sahipId: 'k1', tarih: '2026-11-17', islem: 'tasi', yeniTarih: '2026-11-18', yeniSaat: '18:00' })));
await t('öğrenci ders değişikliklerini doğrudan okuyamaz', assertFails(getDoc(doc(ogr, 'dersDegisiklik', 'k1__2026-11-17'))));
await t('öğrenci ders değişikliği yazamaz', assertFails(setDoc(doc(ogr, 'dersDegisiklik', 'k1__2026-11-20'), { sahipId: 'k1', islem: 'iptal' })));
await t('koç cimnastik beceri durumunu yazar', assertSucceeds(setDoc(doc(koc, 'kisiler', 'k1', 'ozel', 'beceriler'), { durum: { one_takla: { d: 'yapabiliyor', t: '2026-11-17' } } }, { merge: true })));
await t('öğrenci beceri takibini okuyamaz', assertFails(getDoc(doc(ogr, 'kisiler', 'k1', 'ozel', 'beceriler'))));
await t('öğrenci test sonuçlarını okur (Gelişim açık)', assertSucceeds(getDoc(doc(ogr, 'kisiler', 'k1', 'testSonuclari', 't1'))));
await t('koç portal ayarını değiştiremez', assertFails(setDoc(doc(koc, 'kurumlar', 'fitkon'), { portal: { gelisim: false } }, { merge: true })));
await env.withSecurityRulesDisabled(async (c) => {
  await setDoc(doc(c.firestore(), 'kurumlar', 'fitkon'), { portal: { gelisim: false } });
});
await t('Gelişim kapalıyken öğrenci test sonuçlarını okuyamaz', assertFails(getDoc(doc(ogr, 'kisiler', 'k1', 'testSonuclari', 't1'))));
await t('Gelişim kapalıyken koç test sonuçlarını okur', assertSucceeds(getDoc(doc(koc, 'kisiler', 'k1', 'testSonuclari', 't1'))));
await t('koç kişiye özel Gelişim ayarını değiştiremez', assertFails(updateDoc(doc(koc, 'kisiler', 'k1'), { gelisimPortal: true })));
await env.withSecurityRulesDisabled(async (c) => {
  await updateDoc(doc(c.firestore(), 'kisiler', 'k1'), { gelisimPortal: true });
});
await t('Gelişim genelde kapalı ama bu kişiye açık: öğrenci okur', assertSucceeds(getDoc(doc(ogr, 'kisiler', 'k1', 'testSonuclari', 't1'))));
await env.withSecurityRulesDisabled(async (c) => {
  await setDoc(doc(c.firestore(), 'kurumlar', 'fitkon'), { portal: { gelisim: true } });
  await updateDoc(doc(c.firestore(), 'kisiler', 'k1'), { gelisimPortal: false });
});
await t('Gelişim genelde açık ama bu kişiye kapalı: öğrenci okuyamaz', assertFails(getDoc(doc(ogr, 'kisiler', 'k1', 'testSonuclari', 't1'))));
await env.withSecurityRulesDisabled(async (c) => {
  await updateDoc(doc(c.firestore(), 'kisiler', 'k1'), { gelisimPortal: null });
  await setDoc(doc(c.firestore(), 'kurumlar', 'fitkon'), { portal: { gelisim: false } });
});
// ---------- Ek yetkiler ----------
const koc2 = env.authenticatedContext('u6', { telefon: '+906' }).firestore();
await env.withSecurityRulesDisabled(async (c) => {
  const d = c.firestore();
  await setDoc(doc(d, 'kullanicilar', '+906'), { rol: 'koc', ekYetkiler: ['kisiEkle', 'grupOdeme', 'ozelFiyat', 'grupYonet'] });
  await setDoc(doc(d, 'gruplar', 'gY'), { ad: 'G', kocIds: ['+906'], uyeIds: ['k6'] });
  await setDoc(doc(d, 'kisiler', 'k6'), { ad: 'F', kocIds: [], grupKocIds: ['+906'] });
  await setDoc(doc(d, 'satilanPaketler', 'g_gY_2026-11-03_k6'), { kisiId: 'k6', tur: 'grup', grupId: 'gY', listeFiyati: 100, uygulananFiyat: 100, durum: 'aktif' });
});
await t('yetkisiz koç kişi ekleyemez', assertFails(addDoc(collection(koc, 'kisiler'), { ad: 'Y', kocIds: ['+902'], aktif: true })));
await t('kişi ekleme yetkili koç kendine atanmış kişi ekler', assertSucceeds(addDoc(collection(koc2, 'kisiler'), { ad: 'Y', kocIds: ['+906'], aktif: true })));
await t('yetkili koç başkasına atanmış kişi ekleyemez', assertFails(addDoc(collection(koc2, 'kisiler'), { ad: 'Y', kocIds: ['+902'], aktif: true })));
await t('grupOdeme yetkili koç kendi grubunda dönem kaydı açar', assertSucceeds(setDoc(doc(koc2, 'satilanPaketler', 'g_gY_2026-12-01_k6'), { kisiId: 'k6', tur: 'grup', grupId: 'gY', listeFiyati: 100, uygulananFiyat: 60 })));
await t('yetkisiz koç grup kaydı açamaz', assertFails(setDoc(doc(koc, 'satilanPaketler', 'g_gY_2026-12-01_k1'), { kisiId: 'k1', tur: 'grup', grupId: 'gY', listeFiyati: 100, uygulananFiyat: 100 })));
await t('grupOdeme yetkili koç dönemi "dahil değil" yapar', assertSucceeds(updateDoc(doc(koc2, 'satilanPaketler', 'g_gY_2026-11-03_k6'), { durum: 'iptal', fiyatNotu: 'Bu döneme dahil değil' })));
await t('grupOdeme yetkili koç katılım tarihi yazar', assertSucceeds(updateDoc(doc(koc2, 'gruplar', 'gY'), { 'uyeKatilim.k6': '2026-11-10' })));
await t('yetkili koç grubun üyelerini doğrudan değiştiremez (sunucudan)', assertFails(updateDoc(doc(koc2, 'gruplar', 'gY'), { uyeIds: ['k6', 'k2'] })));
await t('özel fiyat yetkili koç indirimli paket atar', assertSucceeds(addDoc(collection(koc2, 'satilanPaketler'), { kisiId: 'k6', tur: 'bireysel', listeFiyati: 100, uygulananFiyat: 80 })));
await t('özel fiyat yetkili koç gruba kişiye özel ücret yazar', assertSucceeds(updateDoc(doc(koc2, 'gruplar', 'gY'), { 'ozelFiyatlar.k6': { fiyat: 80, not: '' } })));
// ---------- Veli/öğrenci başka çocuğu göremez (kapsamlı) ----------
await env.withSecurityRulesDisabled(async (c) => {
  const d = c.firestore();
  for (const alt of ['testSonuclari', 'antrenmanKayitlari', 'wellness', 'evProgrami', 'evYapilan', 'raporlar', 'ozel', 'sakatliklar', 'posturDegerlendirmeleri']) {
    await setDoc(doc(d, 'kisiler', 'k2', alt, 'x'), { tarih: '2026-11-10', dolduran: '+9xx' });
  }
  await setDoc(doc(d, 'odemeler', 'o2'), { kisiId: 'k2', tutar: 100 });
  await setDoc(doc(d, 'gruplar', 'gV'), { ad: 'G', kocIds: [], uyeIds: ['k1', 'k2'] });
  await setDoc(doc(d, 'programlar', 'pr2'), { sahipTip: 'kisi', sahipId: 'k2' });
  await setDoc(doc(d, 'etkinlikler', 'e2'), { tarih: '2026-11-20', kisiIds: ['k2'] });
  await setDoc(doc(d, 'dersDegisiklik', 'k2__2026-11-20'), { sahipId: 'k2' });
  await setDoc(doc(d, 'gunOzel', 'z2'), { sahipId: 'k2' });
  await setDoc(doc(d, 'seanslar', 's2'), { kocIds: [] });
  await setDoc(doc(d, 'bildirimler', 'b2'), { aliciKullaniciId: '+999' });
  await setDoc(doc(d, 'kullanicilar', '+999'), { rol: 'veli', bagliKisiler: ['k2'] });
  await setDoc(doc(d, 'kurumlar', 'fitkon'), { portal: { gelisim: true }, tahsilat: { gizliKoclar: ['+902'] } });
});
for (const [kim, db_] of [['veli', veli], ['öğrenci', ogr]]) {
  await t(`${kim} başka çocuğun kartını okuyamaz`, assertFails(getDoc(doc(db_, 'kisiler', 'k2'))));
  await t(`${kim} kişi listesini sorgulayamaz`, assertFails(getDocs(collection(db_, 'kisiler'))));
  for (const alt of ['testSonuclari', 'antrenmanKayitlari', 'wellness', 'evProgrami', 'evYapilan', 'raporlar', 'ozel', 'sakatliklar', 'posturDegerlendirmeleri']) {
    await t(`${kim} başka çocuğun ${alt} kaydını okuyamaz`, assertFails(getDoc(doc(db_, 'kisiler', 'k2', alt, 'x'))));
    await t(`${kim} başka çocuğun ${alt} listesini okuyamaz`, assertFails(getDocs(collection(db_, 'kisiler', 'k2', alt))));
  }
  await t(`${kim} tüm test sonuçlarını toplu sorgulayamaz`, assertFails(getDocs(collectionGroup(db_, 'testSonuclari'))));
  await t(`${kim} tüm antrenman kayıtlarını toplu sorgulayamaz`, assertFails(getDocs(collectionGroup(db_, 'antrenmanKayitlari'))));
  await t(`${kim} başka çocuğun ödemesini okuyamaz`, assertFails(getDoc(doc(db_, 'odemeler', 'o2'))));
  await t(`${kim} ödeme listesini sorgulayamaz`, assertFails(getDocs(collection(db_, 'odemeler'))));
  await t(`${kim} başka çocuğun paketini okuyamaz`, assertFails(getDoc(doc(db_, 'satilanPaketler', 'p2'))));
  await t(`${kim} grup üye listesini okuyamaz`, assertFails(getDoc(doc(db_, 'gruplar', 'gV'))));
  for (const [kol, id] of [['programlar', 'pr2'], ['etkinlikler', 'e2'], ['dersDegisiklik', 'k2__2026-11-20'], ['gunOzel', 'z2'], ['seanslar', 's2'], ['islemGecmisi', 'x'], ['grupDonemleri', 'x'], ['paketTanimlari', 'x']]) {
    await t(`${kim} ${kol} okuyamaz`, assertFails(getDoc(doc(db_, kol, id))));
  }
  await t(`${kim} başka velinin hesabını okuyamaz`, assertFails(getDoc(doc(db_, 'kullanicilar', '+999'))));
  await t(`${kim} başkasının bildirimini okuyamaz`, assertFails(getDoc(doc(db_, 'bildirimler', 'b2'))));
  await t(`${kim} kurum ayarlarını okuyamaz`, assertFails(getDoc(doc(db_, 'kurumlar', 'fitkon'))));
  await t(`${kim} kendine çocuk bağlayamaz`, assertFails(updateDoc(doc(db_, 'kullanicilar', kim === 'veli' ? '+903' : '+904'), { bagliKisiler: ['k1', 'k2'] })));
  await t(`${kim} başka çocuğa ev programı işareti giremez`, assertFails(setDoc(doc(db_, 'kisiler', 'k2', 'evYapilan', '2026-11-19'), { dolduran: kim === 'veli' ? '+903' : '+904' })));
}
await t('veli kendi çocuğunun kartını okur', assertSucceeds(getDoc(doc(veli, 'kisiler', 'k1'))));
await t('koç kurum ayarlarını okur', assertSucceeds(getDoc(doc(koc, 'kurumlar', 'fitkon'))));
await env.cleanup();
if (hata) process.exit(1);
