// Grup > Üyeler: gruba doğrudan yeni öğrenci ekle (kişi kartı açılır). Başlangıç tarihi hem kişinin başlangıcı
// hem gruba katılım tarihi olur; o tarihin dönemi (katılım haftasına göre orantılı) ve sonrası şu anki döneme kadar açılır.
import { useState } from 'react';
import { hataMesaji } from '../auth/hesap';
import { bugun, kisaTarih } from '../program/model';
import { kisiEkle } from '../veri';
import { grupKaydet } from './veri';
import { grupKaydiOlustur, grupDonemKayitlari } from '../paket/veri';
import { donemBul, donemNo } from '../paket/model';

export default function YeniOgrenciEkle({ grup, tanim, kisiler, benim, onEklendi }) {
  const [acik, setAcik] = useState(false);
  const [f, setF] = useState({ ad: '', dogumYili: '', baslangic: bugun() });
  const [hata, setHata] = useState('');
  const [bilgi, setBilgi] = useState('');
  const [bekliyor, setBekliyor] = useState(false);
  const aralar = grup.donemAralari || [];
  const donem = grup.donemBaslangic && f.baslangic >= grup.donemBaslangic ? donemBul(grup.donemBaslangic, f.baslangic, aralar) : null;
  const ayniAd = f.ad.trim() && kisiler.find((k) => k.ad.trim().toLocaleLowerCase('tr') === f.ad.trim().toLocaleLowerCase('tr'));

  async function ekle(e) {
    e.preventDefault();
    const ad = f.ad.trim();
    if (!ad || bekliyor) return;
    if (!f.baslangic) return setHata('Başlangıç tarihi seçin.');
    if (ayniAd && !window.confirm(`"${ayniAd.ad}" adında bir kişi zaten var. Yine de yeni kişi olarak eklensin mi?\n\nMevcut kişiyi gruba eklemek için "Grubu düzenle"yi kullanın.`)) return;
    setHata('');
    setBilgi('');
    setBekliyor(true);
    try {
      const dy = Number(f.dogumYili);
      const id = await kisiEkle(
        {
          ad,
          tip: grup.cimnastik ? 'cimnastik' : 'sporcu',
          baslangicTarihi: f.baslangic,
          ...(dy > 1900 ? { dogumYili: dy } : {}),
          subeIds: grup.subeId ? [grup.subeId] : [],
          kocIds: [],
        },
        benim
      );
      const uyeIds = [...(grup.uyeIds || []), id];
      const uyeKatilim = { ...(grup.uyeKatilim || {}), [id]: f.baslangic };
      await grupKaydet(grup, { uyeIds, uyeKatilim }, benim);
      // Başlangıcın dönemi ve şu anki döneme kadar sonrakiler
      let acilan = 0;
      if (tanim && grup.donemBaslangic) {
        const g2 = { ...grup, uyeIds, uyeKatilim };
        const ilk = donemBul(grup.donemBaslangic, f.baslangic >= grup.donemBaslangic ? f.baslangic : grup.donemBaslangic, aralar);
        const simdi = donemBul(grup.donemBaslangic, bugun(), aralar);
        const son = Math.max(ilk?.no ?? 0, simdi?.no ?? 0);
        for (let n = ilk?.no ?? 0; n <= son; n++) {
          const d = donemNo(grup.donemBaslangic, n, aralar);
          const mevcut = await grupDonemKayitlari({ ...g2, uyeIds: [id] }, d);
          if (!mevcut[id]) {
            await grupKaydiOlustur(g2, d, tanim, id, benim);
            acilan++;
          }
        }
      }
      setBilgi(`${ad} eklendi${acilan ? ` · ${acilan} dönem kaydı açıldı` : ''}. Telefon, veli gibi bilgileri kişi kartından tamamlayabilirsiniz.`);
      setF({ ad: '', dogumYili: '', baslangic: f.baslangic });
      await onEklendi?.();
    } catch (err) {
      setHata(hataMesaji(err));
    }
    setBekliyor(false);
  }

  if (!acik) {
    return (
      <>
        {bilgi && <p className="bilgi">{bilgi}</p>}
        <button className="birincil kucuk" onClick={() => setAcik(true)}>+ Yeni öğrenci ekle</button>
      </>
    );
  }
  return (
    <form className="kart-form ic-form" onSubmit={ekle}>
      <strong>Gruba yeni öğrenci ekle</strong>
      <div className="form-izgara">
        <label className="alan">
          <span>Ad soyad</span>
          <input value={f.ad} onChange={(e) => setF({ ...f, ad: e.target.value })} autoFocus />
          {ayniAd && <small className="uyari-yazi">Bu isimde bir kişi zaten var.</small>}
        </label>
        <label className="alan">
          <span>Doğum yılı (isteğe bağlı)</span>
          <input type="number" min="1950" max={new Date().getFullYear()} value={f.dogumYili} onChange={(e) => setF({ ...f, dogumYili: e.target.value })} />
        </label>
        <label className="alan">
          <span>Başlangıç tarihi</span>
          <input type="date" value={f.baslangic} onChange={(e) => setF({ ...f, baslangic: e.target.value })} />
        </label>
      </div>
      <small className="ipucu">
        {grup.cimnastik ? 'Cimnastik' : 'Sporcu'} kartı açılır ve gruba eklenir.
        {donem && tanim
          ? ` ${donem.no + 1}. dönemden (${kisaTarih(donem.bas)} – ${kisaTarih(donem.bit)}) itibaren ödemeye dahil olur; ${f.baslangic > donem.bas ? 'bu dönemin ücreti kalan haftalara göre hesaplanır.' : 'dönem ücreti tam.'}`
          : !tanim
            ? ' Grubun dönem ücreti tanımlı olmadığı için dönem kaydı açılmaz.'
            : ''}
      </small>
      {hata && <p className="hata">{hata}</p>}
      {bilgi && <p className="bilgi">{bilgi}</p>}
      <div className="dugme-satiri">
        <button className="birincil kucuk" disabled={!f.ad.trim() || bekliyor}>{bekliyor ? 'Ekleniyor…' : 'Ekle'}</button>
        <button type="button" className="metin" onClick={() => { setAcik(false); setHata(''); }}>Kapat</button>
      </div>
    </form>
  );
}
