import { collection, doc, getDocs, addDoc, updateDoc, deleteDoc, writeBatch, serverTimestamp, deleteField } from 'firebase/firestore';
import { db } from '../firebase';
import { KURUM_ID } from '../config/marka';

const listele = (snap) => snap.docs.map((d) => ({ id: d.id, ...d.data() }));
const sirala = (l) => l.sort((a, b) => (a.ad || '').localeCompare(b.ad || '', 'tr'));

// ---------- Egzersizler ----------
// Egzersiz bir niteliğe (kuvvet, power…) bağlı değildir; bunu set/tekrar, yük ve hız belirler.
// Hareket kalıbı yalnızca kütüphanede bulmayı kolaylaştırmak için, isteğe bağlı.
export const KALIPLAR = [
  ['squat', 'Squat'],
  ['mentese', 'Kalça menteşe (hinge)'],
  ['tekbacak', 'Tek bacak / lunge'],
  ['adduktor', 'Kalça addüktörleri'],
  ['abduktor', 'Kalça abdüktörleri (gluteus medius / minimus)'],
  ['ayakbilegi', 'Ayak bileği kompleksi (plantar fleksör / dorsifleksör)'],
  ['dizeks', 'Diz ekstansiyonu (quadriceps izolasyonu)'],
  ['dizfleks', 'Diz fleksiyonu (hamstring izolasyonu)'],
  ['itme', 'Üst vücut itme'],
  ['cekme', 'Üst vücut çekme'],
  ['core', 'Core / gövde'],
  ['sicrama', 'Sıçrama / pliometri'],
  ['sprint', 'Sprint / çeviklik'],
  ['tasima', 'Taşıma'],
  ['mobilite', 'Mobilite / esneme'],
  ['denge', 'Denge'],
  ['kardiyo', 'Kardiyo'],
  ['diger', 'Diğer'],
];
export const KALIP_ADI = Object.fromEntries(KALIPLAR);

// Ana gruplar: kütüphanede hareketleri itiş / çekiş / diz baskın / kalça baskın / core diye ayırmak için.
// Grup kalıptan gelir; bir egzersizde farklıysa (örn. tek bacak RDL) egzersizin kendi "grup" alanı geçerlidir.
export const GRUPLAR = [
  ['itis', 'İtiş'],
  ['cekis', 'Çekiş'],
  ['diz', 'Diz baskın'],
  ['kalca', 'Kalça baskın'],
  ['core', 'Core'],
  ['diger', 'Diğer'],
];
export const GRUP_ADI = Object.fromEntries(GRUPLAR);
export const KALIP_GRUBU = {
  itme: 'itis',
  cekme: 'cekis',
  squat: 'diz',
  tekbacak: 'diz',
  dizeks: 'diz',
  mentese: 'kalca',
  dizfleks: 'kalca',
  abduktor: 'kalca',
  adduktor: 'kalca',
  core: 'core',
  sicrama: 'diger',
  sprint: 'diger',
  tasima: 'diger',
  mobilite: 'diger',
  denge: 'diger',
  kardiyo: 'diger',
  ayakbilegi: 'diger',
  diger: 'diger',
};
export const grubuOf = (e) => e?.grup || KALIP_GRUBU[e?.kalip] || '';

let onbellek = null;
export async function egzersizleriGetir(tazele = false) {
  if (onbellek && !tazele) return onbellek;
  onbellek = sirala(listele(await getDocs(collection(db, 'egzersizler'))));
  return onbellek;
}
export async function egzersizKaydet(eski, veri, yapan) {
  onbellek = null;
  if (eski?.id) return updateDoc(doc(db, 'egzersizler', eski.id), { ...veri, bolum: deleteField(), guncelleyen: yapan, guncelleme: serverTimestamp() });
  return addDoc(collection(db, 'egzersizler'), { ...veri, kurumId: KURUM_ID, olusturan: yapan, olusturma: serverTimestamp() });
}
export async function egzersizSil(id) {
  onbellek = null;
  return deleteDoc(doc(db, 'egzersizler', id));
}
export async function egzersizleriTopluSil(idler) {
  onbellek = null;
  for (let i = 0; i < idler.length; i += 400) {
    const b = writeBatch(db);
    idler.slice(i, i + 400).forEach((id) => b.delete(doc(db, 'egzersizler', id)));
    await b.commit();
  }
}
export async function egzersizleriTopluEkle(liste, yapan) {
  onbellek = null;
  for (let i = 0; i < liste.length; i += 400) {
    const b = writeBatch(db);
    for (const e of liste.slice(i, i + 400)) {
      b.set(doc(collection(db, 'egzersizler')), { ...e, kurumId: KURUM_ID, olusturan: yapan, olusturma: serverTimestamp() });
    }
    await b.commit();
  }
}

// Program satırından egzersiz adını ayıkla: "Back squat 4×5 @%80", "Goblet squat — 3×10" → "Back squat", "Goblet squat"
export function satirdanAd(satir) {
  let s = String(satir || '').trim();
  s = s.replace(/\s+[—–-]\s+.*$/, '');
  s = s.replace(/\s+\d+\s*[×x*]\s*\d.*$/i, '');
  s = s.replace(/\s+\d+(\s*(sn|dk|m|tekrar|temas))\b.*$/i, '');
  s = s.replace(/\s*\(.*\)\s*$/, '');
  return s.trim();
}
export const normal = (s) => String(s || '').toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();

// Satırın kütüphanedeki karşılığı (ad eşleşmesi)
export function egzersizBul(satir, kutuphane) {
  if (!kutuphane?.length) return null;
  const ad = normal(satirdanAd(satir));
  if (!ad) return null;
  return kutuphane.find((e) => normal(e.ad) === ad) || null;
}

// ---------- Program şablonları ----------
export async function sablonlariGetir() {
  return sirala(listele(await getDocs(collection(db, 'programSablonlari'))));
}
export function sablonKaydet(blok, ad, yapan) {
  const { id, sahipTip, sahipId, baslangic, olusturan, olusturma, guncelleyen, guncelleme, kaynak, kurumId, ...icerik } = blok;
  return addDoc(collection(db, 'programSablonlari'), {
    ...icerik,
    ad,
    kurumId: KURUM_ID,
    olusturan: yapan,
    olusturma: serverTimestamp(),
  });
}
export function sablonGuncelle(id, veri) {
  return updateDoc(doc(db, 'programSablonlari', id), veri);
}
export function sablonSil(id) {
  return deleteDoc(doc(db, 'programSablonlari', id));
}
