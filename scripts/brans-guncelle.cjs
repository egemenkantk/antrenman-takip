// Branş profilini ya da sakatlık rehberini kod içindeki taslaktan günceller.
// BRANS env: branş adı (örn. "Kayak") ya da TUR=sakatlik ise sakatlık kodu (örn. "on-capraz-bag").
// Mevcut belge önce brans_yedekleri koleksiyonuna yedeklenir; yeni içerik "taslak" olarak yazılır,
// yönetici Kütüphaneler → Branş'ta okuyup onaylar.
const path = require('path');
const { pathToFileURL } = require('url');
const admin = require('../functions/node_modules/firebase-admin');
const { PROJE } = require('../functions/ortak');
const kimlik = (ad) => ad.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-');
async function main() {
  const { BRANS_TASLAKLARI, SAKATLIK_TASLAKLARI } = await import(pathToFileURL(path.join(__dirname, '../src/saglik/taslaklar.js')).href);
  const sakatlik = process.env.TUR === 'sakatlik';
  const ad = String(process.env.BRANS || '');
  const t = sakatlik ? SAKATLIK_TASLAKLARI.find((x) => x.kod === ad || x.ad === ad) : BRANS_TASLAKLARI.find((x) => x.ad === ad);
  if (!t) throw new Error('Taslak bulunamadı: ' + ad);
  admin.initializeApp({ projectId: PROJE });
  const db = admin.firestore();
  const id = sakatlik ? t.kod : kimlik(ad);
  const ref = db.collection(sakatlik ? 'sakatlikTipleri' : 'branslar').doc(id);
  const s = await ref.get();
  const ts = admin.firestore.FieldValue.serverTimestamp();
  if (s.exists) {
    await db.collection('brans_yedekleri').add({ tur: sakatlik ? 'sakatlik' : 'brans', bransId: id, veri: s.data(), yedekleme: ts });
    console.log('Yedeklendi. Eski alanlar:', Object.keys(s.data()).join(', '));
  }
  await ref.set({ ...t, taslak: true, kurumId: 'fitkon', guncelleyen: 'bakim', guncelleme: ts });
  console.log('Yazıldı:', id, 'alanlar:', Object.keys(t).join(', '));
}
main().then(() => process.exit(0), (e) => { console.error(e.message); process.exit(1); });
