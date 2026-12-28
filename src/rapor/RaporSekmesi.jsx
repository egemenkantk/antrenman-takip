// Gelişim raporu: sporcu ya da PT danışanı için, veliye ya da kişinin kendisine hitaben.
import { useEffect, useMemo, useRef, useState } from 'react';
import { collection, doc, getDoc, getDocs, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { KURUM_ID, MARKA } from '../config/marka';
import { TIP_ADI, HEDEF_ADI, yasHesapla } from '../veri';
import { TARAF_ADI, sayiGoster, degerGoster } from '../testler/tanimlar';
import { testSatirlari, testTarihleri, testOturumlari, grafikNoktalari, antrenmanOzeti, degisimMetni, TEST_ACIKLAMA } from './model';
import { useTestOturumAyari } from './testOturumAyari';
import { notOnerisi } from './notOnerisi';
import { normDegerlendir, normMetni, KAYNAKLAR, elitKiyas, elitMetni } from '../testler/normlar';
import { bugun, gunEkle, gunFarki } from '../program/model';
import { posturleriGetir } from '../postur/PosturSekmesi';
import { BULGU, POSTUR, bulguMetni, egilim } from '../postur/tanimlar';

const altListe = async (kisiId, ad) =>
  (await getDocs(collection(db, 'kisiler', kisiId, ad))).docs.map((d) => ({ id: d.id, ...d.data() }));
const uzun = (t) => (t ? new Date(t + 'T00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const kisa = (t) => (t ? new Date(t + 'T00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }) : '');

function MiniGrafik({ baslik, noktalar }) {
  if (noktalar.length < 2) return null;
  const W = 220, H = 90, L = 8, R = 8, T = 16, B = 16;
  const v = noktalar.map((p) => p.deger);
  let lo = Math.min(...v), hi = Math.max(...v);
  if (lo === hi) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.15;
  lo -= pad; hi += pad;
  const x = (i) => L + (i / (noktalar.length - 1)) * (W - L - R);
  const y = (d) => T + (1 - (d - lo) / (hi - lo)) * (H - T - B);
  return (
    <div className="r-grafik">
      <b>{baslik}</b>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`${baslik} gelişimi`}>
        <polyline points={noktalar.map((p, i) => `${x(i)},${y(p.deger)}`).join(' ')} fill="none" stroke="#2347D8" strokeWidth="2" />
        {noktalar.map((p, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(p.deger)} r="3" fill="#fff" stroke="#2347D8" strokeWidth="2" />
            <text x={x(i)} y={y(p.deger) - 6} fontSize="9.5" textAnchor={i === 0 ? 'start' : i === noktalar.length - 1 ? 'end' : 'middle'} fill="#18212C">
              {sayiGoster(p.deger)}
            </text>
          </g>
        ))}
        <text x={L} y={H - 3} fontSize="9" fill="#5D6B7B">{kisa(noktalar[0].tarih)}</text>
        <text x={W - R} y={H - 3} fontSize="9" textAnchor="end" fill="#5D6B7B">{kisa(noktalar[noktalar.length - 1].tarih)}</text>
      </svg>
    </div>
  );
}

export default function RaporSekmesi({ kisi, yapan }) {
  const sporcu = kisi.tip !== 'pt';
  const [veri, setVeri] = useState(null);
  const [marka, setMarka] = useState({ ad: MARKA.ad, koc: '', logo: null });
  const [kime, setKime] = useState(() => {
    const yas = yasHesapla(kisi.dogumTarihi, kisi.dogumYili);
    return sporcu && (yas == null || yas < 18) ? 'veli' : 'kisi';
  });
  const [mod, setMod] = useState(sporcu ? 'test' : 'donem'); // test: iki test günü · donem: tarih aralığı
  const [A, setA] = useState('');
  const [B, setB] = useState('');
  const [bolum, setBolum] = useState({ testler: sporcu, norm: sporcu, grafikler: sporcu, antrenman: true, postur: true, vucut: true, yorum: true });
  // Yağ oranı: küçük yaşta (12 altı) varsayılan gizli
  const [yagGoster, setYagGoster] = useState(() => {
    const y = yasHesapla(kisi.dogumTarihi, kisi.dogumYili);
    return y == null || y >= 12;
  });
  const [yorum, setYorum] = useState({ degerlendirme: '', hedefler: '' });
  // Antrenör notları: her rapor dönemi için ayrı belge (raporlar/not_<mod>_<A>_<B>); eski tek not "taslak"
  const [notlar, setNotlar] = useState([]);
  const [kirli, setKirli] = useState(false);
  const acilacak = useRef(null); // geçmişten açılan notun tarihleri (varsayılan tarih seçimini ezer)
  const [durum, setDurum] = useState('');
  const sayfa = useRef(null);

  useEffect(() => {
    Promise.all([
      altListe(kisi.id, 'testSonuclari'),
      altListe(kisi.id, 'antrenmanKayitlari'),
      altListe(kisi.id, 'wellness'),
      getDocs(collection(db, 'kisiler', kisi.id, 'raporlar')).catch(() => ({ docs: [] })),
      getDoc(doc(db, 'kurumlar', KURUM_ID)).catch(() => null),
      getDoc(doc(db, 'aktarim', 'sporcu-karti')).catch(() => null),
      posturleriGetir(kisi.id).catch(() => []),
    ]).then(([testler, kayitlar, wellness, taslak, kurum, eski, posturler]) => {
      setVeri({ testler: testler.filter((t) => typeof t.deger === 'number'), kayitlar, wellness, posturler, cihaz: (kurum?.exists() && kurum.data().cihazDegisimi) || {} });
      setNotlar(taslak.docs.map((d) => ({ id: d.id, ...d.data() })).filter((n) => n.degerlendirme || n.hedefler));
      const k = kurum?.exists() ? kurum.data().rapor || {} : {};
      setMarka({ ad: k.ad || MARKA.ad, koc: k.koc || '', logo: k.logo || (eski?.exists() ? eski.data().logo : null) || null });
    });
  }, [kisi.id]);

  const tarihler = useMemo(() => (veri ? testTarihleri(veri.testler) : []), [veri]);
  // Aynı test oturumundaki (ör. 10 ve 24 Kasım) ölçümler tek test: seçimler oturumun son ölçüm tarihi
  const [oturumAyari, oturumBaslangicEkle, oturumBaslangicSil] = useTestOturumAyari();
  const oturumlar = useMemo(() => (oturumAyari ? testOturumlari(tarihler, oturumAyari.baslangiclar, oturumAyari.capa) : []), [tarihler, oturumAyari]);
  const oturumAdi = (o) => {
    const aralik = o.ilk === o.son ? kisa(o.son) : `${kisa(o.ilk)} – ${kisa(o.son)}`;
    return o.ad ? `${o.ad} · ${aralik}` : aralik;
  };
  const oturumOf = (t) => oturumlar.find((o) => o.son === t);
  // Tablo başlığı için kısa ad: "3. test" ya da "10 Kas – 24 Kas 2026"
  const oturumKisa = (t) => {
    const o = oturumOf(t);
    if (!o) return kisa(t);
    if (o.ad) return o.ad;
    return o.ilk === o.son ? kisa(o.son) : `${new Date(o.ilk + 'T00:00').toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' })} – ${kisa(o.son)}`;
  };
  const [yeniBas, setYeniBas] = useState('');
  // Varsayılan tarihler
  useEffect(() => {
    if (!veri || !oturumAyari) return;
    if (acilacak.current && acilacak.current.mod === mod) {
      setA(acilacak.current.A || '');
      setB(acilacak.current.B || '');
      acilacak.current = null;
      return;
    }
    if (mod === 'test') {
      setB(oturumlar[oturumlar.length - 1]?.son || '');
      setA(oturumlar.length > 1 ? oturumlar[oturumlar.length - 2].son : '');
    } else {
      setB(bugun());
      setA(gunEkle(bugun(), -28));
    }
  }, [veri, mod, oturumlar]);

  const notId = `not_${mod}_${A || 'x'}_${B || 'x'}`;
  // Seçili dönemin kayıtlı notu (yoksa boş); yazılmakta olan not dönem değişince korunur
  useEffect(() => {
    if (kirli) return;
    const n = notlar.find((x) => x.id === notId);
    setYorum({ degerlendirme: n?.degerlendirme || '', hedefler: n?.hedefler || '' });
  }, [notId, notlar]);

  if (!veri) return <p className="aciklama">Yükleniyor…</p>;

  const testGruplari = B ? testSatirlari(veri.testler, mod === 'test' ? A : '', B, { vucut: bolum.vucut, cihaz: veri.cihaz }) : [];
  // Dünya normlarına göre değerlendirme (yaş ve cinsiyet gerekir)
  const normSatirlari = testGruplari
    .filter((g) => g.kat !== 'Antropometri')
    .flatMap((g) => g.satirlar)
    .filter((r) => r.yeni)
    .map((r) => ({ r, n: normDegerlendir(r.test, r.son.deger, kisi, r.son.tarih), e: elitKiyas(r.test, r.son.deger, kisi, r.son.tarih) }))
    .filter((x) => x.n || x.e);
  const normKaynaklari = [...new Set(normSatirlari.flatMap((x) => [x.n?.kaynak, x.e && 'elit']).filter(Boolean))];
  const elitVar = normSatirlari.some((x) => x.e);
  const satirlar = testGruplari.flatMap((g) => g.satirlar);
  const kiyas = satirlar.filter((r) => r.iyi != null);
  const ozetBas = A || (mod === 'test' ? tarihler[0] : '');
  const ozet = ozetBas && B ? antrenmanOzeti(veri.kayitlar, veri.wellness, ozetBas, B) : null;
  // Sporcu raporunda yalnızca boy, kilo, yağ oranı (nötr); PT raporunda bütün antropometri (bel/yağ düşüşü olumlu)
  const SPORCU_VUCUT = ['Boy (cm)', 'Vücut ağırlığı (kg)', 'Yağ oranı (%)'];
  const vucut = B
    ? testSatirlari(veri.testler, A, B, { vucut: true })
        .flatMap((g) => g.satirlar)
        .filter((r) => r.bilgi.kat === 'Antropometri' && (!sporcu || SPORCU_VUCUT.includes(r.test)) && (yagGoster || r.test !== 'Yağ oranı (%)'))
    : [];
  const kartOlculeri = [
    ['Boy (cm)', kisi.boy],
    ['Vücut ağırlığı (kg)', kisi.kilo],
  ].filter(([t, v]) => v != null && !vucut.some((r) => r.test === t));
  const yas = yasHesapla(kisi.dogumTarihi, kisi.dogumYili);
  const hitap = kime === 'veli' ? 'Bu rapor sporcu ve ailesi için hazırlanmıştır.' : 'Bu rapor yalnızca kişinin kendisi için hazırlanmıştır.';
  const baslik = sporcu ? 'Sporcu Gelişim Raporu' : 'Gelişim Raporu';

  async function yorumKaydet() {
    setDurum('Kaydediliyor…');
    try {
      const v = { ...yorum, mod, A: A || '', B: B || '', kurumId: KURUM_ID, kaydeden: yapan };
      await setDoc(doc(db, 'kisiler', kisi.id, 'raporlar', notId), { ...v, guncelleme: serverTimestamp() });
      setNotlar((l) => [...l.filter((x) => x.id !== notId), { id: notId, ...v, guncelleme: { toDate: () => new Date() } }]);
      setKirli(false);
      setDurum('Not kaydedildi.');
    } catch {
      setDurum('Kaydedilemedi.');
    }
  }
  async function markaKaydet() {
    setDurum('Kaydediliyor…');
    try {
      await setDoc(doc(db, 'kurumlar', KURUM_ID), { rapor: marka }, { merge: true });
      setDurum('Rapor başlığı kaydedildi.');
    } catch {
      setDurum('Kaydedilemedi (yalnızca yönetici değiştirebilir).');
    }
  }
  async function logoSec(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    const img = new Image();
    img.onload = () => {
      const olcek = Math.min(1, 320 / img.width, 160 / img.height);
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * olcek);
      c.height = Math.round(img.height * olcek);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      setMarka((m) => ({ ...m, logo: c.toDataURL('image/png') }));
      URL.revokeObjectURL(img.src);
    };
    img.src = URL.createObjectURL(f);
  }
  async function pdfIndir() {
    setDurum('PDF hazırlanıyor…');
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const ad = `${kisi.ad} - ${baslik} - ${B}.pdf`;
      await html2pdf()
        .set({
          margin: [8, 0, 8, 0],
          filename: ad,
          image: { type: 'jpeg', quality: 0.95 },
          html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff', scrollX: 0, scrollY: 0 },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['css', 'legacy'], avoid: ['.r-bas', '.r-kisi', '.r-ozet', '.r-tablo tr', '.r-grafikler', '.r-kpi', '.r-metin', '.r-bolum > h3'] },
        })
        .from(sayfa.current)
        .save();
      await setDoc(doc(collection(db, 'kisiler', kisi.id, 'raporlar')), {
        tarih: bugun(), A: A || null, B, kime, mod, kurumId: KURUM_ID, olusturan: yapan, olusturma: serverTimestamp(),
      }).catch(() => {});
      setDurum('PDF indirildi.');
    } catch {
      setDurum('PDF oluşturulamadı. "Yazdır" ile PDF olarak kaydetmeyi deneyebilirsin.');
    }
  }

  const fmtFark = (r) => {
    const yuzde = r.onceki ? (r.fark / r.onceki) * 100 : 0;
    return `${r.fark > 0 ? '+' : ''}${sayiGoster(r.fark)} (${yuzde > 0 ? '+' : ''}${yuzde.toFixed(1).replace('.', ',')}%)`;
  };

  return (
    <div className="rapor-yerlesim">
      <div className="rapor-secenek">
        <fieldset>
          <legend>Kime</legend>
          <label className="onay-kutusu"><input type="radio" checked={kime === 'veli'} onChange={() => setKime('veli')} /> <span>Veliye</span></label>
          <label className="onay-kutusu"><input type="radio" checked={kime === 'kisi'} onChange={() => setKime('kisi')} /> <span>{sporcu ? 'Sporcunun kendisine' : 'Danışanın kendisine'}</span></label>
        </fieldset>

        <fieldset>
          <legend>Dönem</legend>
          {sporcu && (
            <>
              <label className="onay-kutusu"><input type="radio" checked={mod === 'test'} onChange={() => setMod('test')} /> <span>İki testi karşılaştır</span></label>
              <label className="onay-kutusu"><input type="radio" checked={mod === 'donem'} onChange={() => setMod('donem')} /> <span>Tarih aralığı</span></label>
            </>
          )}
          {mod === 'test' ? (
            <>
              <label className="alan">
                <span>Önceki test</span>
                <select value={A} onChange={(e) => setA(e.target.value)}>
                  <option value="">— (karşılaştırma yok)</option>
                  {oturumlar.filter((o) => o.son < B).map((o) => <option key={o.k} value={o.son}>{oturumAdi(o)}</option>)}
                </select>
              </label>
              <label className="alan">
                <span>Son test</span>
                <select value={B} onChange={(e) => setB(e.target.value)}>
                  {oturumlar.map((o) => <option key={o.k} value={o.son}>{oturumAdi(o)}</option>)}
                </select>
              </label>
              <small className="ipucu">
                {oturumAyari?.baslangiclar.length
                  ? 'Test başlangıçları arasındaki ölçümler tek test sayılır; her testin o aralıktaki son ölçümü kullanılır.'
                  : '3 aylık test dönemindeki ölçümler tek test sayılır. Kendi test başlangıçlarınızı aşağıdan ekleyebilirsiniz.'}
              </small>
              {oturumAyari?.yonetici && (
                <details className="oturum-ayari">
                  <summary>Test başlangıçları ({oturumAyari?.baslangiclar.length || 0})</summary>
                  <ul className="sade-liste">
                    {(oturumAyari?.baslangiclar || []).map((t, i) => (
                      <li key={t}>
                        <strong>{i + 1}. test</strong> · {kisa(t)} başlangıç{' '}
                        <button type="button" className="metin" onClick={() => oturumBaslangicSil(t)}>kaldır</button>
                      </li>
                    ))}
                  </ul>
                  <div className="dugme-satiri">
                    <input type="date" value={yeniBas} onChange={(e) => setYeniBas(e.target.value)} aria-label="Yeni test başlangıcı" />
                    <button type="button" className="ikincil kucuk" disabled={!yeniBas} onClick={async () => { await oturumBaslangicEkle(yeniBas); setYeniBas(''); }}>
                      Yeni test başlangıcı ekle
                    </button>
                  </div>
                  <small className="ipucu">Bütün sporcular için geçerlidir. Örn. 10 Kasım'ı 3. test başlangıcı yaparsanız 10 Kasım ve sonrasındaki ölçümler (bir sonraki başlangıca kadar) 3. test olur.</small>
                </details>
              )}
            </>
          ) : (
            <>
              <label className="alan"><span>Başlangıç</span><input type="date" value={A} onChange={(e) => setA(e.target.value)} /></label>
              <label className="alan"><span>Bitiş</span><input type="date" value={B} onChange={(e) => setB(e.target.value)} /></label>
            </>
          )}
        </fieldset>

        <fieldset>
          <legend>Bölümler</legend>
          {[
            ...(sporcu ? [['testler', 'Test sonuçları ve açıklamalar'], ['norm', 'Dünya normlarına göre değerlendirme'], ['grafikler', 'Gelişim grafikleri']] : []),
            ['antrenman', 'Antrenman özeti'],
            ['postur', 'Postür özeti'],
            ['vucut', 'Vücut ölçüleri'],
            ['yorum', 'Antrenör notu ve hedefler'],
          ].map(([k, ad]) => (
            <label key={k} className="onay-kutusu">
              <input type="checkbox" checked={!!bolum[k]} onChange={(e) => setBolum({ ...bolum, [k]: e.target.checked })} />
              <span>{ad}</span>
            </label>
          ))}
          {bolum.vucut && (
            <label className="onay-kutusu ic-secenek">
              <input type="checkbox" checked={yagGoster} onChange={(e) => setYagGoster(e.target.checked)} />
              <span>Yağ oranını göster</span>
            </label>
          )}
        </fieldset>

        {bolum.yorum && (
          <fieldset>
            <legend>Antrenör notu</legend>
            <button
              type="button"
              className="ikincil kucuk"
              disabled={!B}
              onClick={() => {
                if ((yorum.degerlendirme || yorum.hedefler) && !window.confirm('Yazdığın notun yerine öneri konsun mu?')) return;
                const aralik = mod === 'test' && A ? `${oturumKisa(A)} ile ${oturumKisa(B)}` : '';
                setYorum(notOnerisi({ kiyas, normSatirlari, ozet, aralik }));
                setKirli(true);
              }}
            >
              Öneri oluştur
            </button>
            <p className="aciklama kucuk-yazi">Öneri yalnızca ölçümlerden hazırlanır; düzenleyip kaydet.</p>
            <label className="alan">
              <span>Antrenör notu</span>
              <textarea rows={6} value={yorum.degerlendirme} onChange={(e) => { setYorum({ ...yorum, degerlendirme: e.target.value }); setKirli(true); }} placeholder="Bu dönemde neler gelişti, nelere odaklandık…" />
            </label>
            <label className="alan">
              <span>Sonraki dönem hedefleri</span>
              <textarea rows={5} value={yorum.hedefler} onChange={(e) => { setYorum({ ...yorum, hedefler: e.target.value }); setKirli(true); }} />
            </label>
            <button type="button" className="ikincil kucuk" onClick={yorumKaydet}>Notu kaydet</button>
            {notlar.length > 0 && (
              <details className="not-gecmisi">
                <summary>Not geçmişi ({notlar.length})</summary>
                <ul className="sade-liste">
                  {[...notlar]
                    .sort((a, b) => (b.B || '').localeCompare(a.B || '') || (b.guncelleme?.toDate?.() || 0) - (a.guncelleme?.toDate?.() || 0))
                    .map((n) => (
                      <li key={n.id}>
                        <b>{n.B ? (n.A ? `${kisa(n.A)} – ${kisa(n.B)}` : kisa(n.B)) : 'Tarihsiz (eski not)'}</b>
                        {n.mod && <span className="aciklama kucuk-yazi"> · {n.mod === 'test' ? 'test karşılaştırması' : 'dönem raporu'}</span>}
                        <span className="aciklama kucuk-yazi not-ozet">{(n.degerlendirme || n.hedefler).slice(0, 90)}{(n.degerlendirme || n.hedefler).length > 90 ? '…' : ''}</span>
                        <button
                          type="button"
                          className="metin"
                          onClick={() => {
                            setKirli(false);
                            if (n.B) {
                              acilacak.current = { mod: n.mod || mod, A: n.A, B: n.B };
                              if ((n.mod || mod) === mod) { setA(n.A || ''); setB(n.B); acilacak.current = null; } else setMod(n.mod);
                            } else {
                              setYorum({ degerlendirme: n.degerlendirme || '', hedefler: n.hedefler || '' });
                              setKirli(true);
                            }
                          }}
                        >
                          Aç
                        </button>
                      </li>
                    ))}
                </ul>
              </details>
            )}
          </fieldset>
        )}

        <details>
          <summary>Rapor başlığı (salon adı, koç, logo)</summary>
          <div className="ic-form">
            <label className="alan"><span>Salon / kulüp adı</span><input value={marka.ad} onChange={(e) => setMarka({ ...marka, ad: e.target.value })} /></label>
            <label className="alan"><span>Koç adı</span><input value={marka.koc} onChange={(e) => setMarka({ ...marka, koc: e.target.value })} /></label>
            <label className="alan"><span>Logo</span><input type="file" accept="image/*" onChange={logoSec} /></label>
            {marka.logo && (
              <div className="dugme-satiri">
                <img src={marka.logo} alt="Logo" className="logo-onizleme" />
                <button type="button" className="metin tehlike" onClick={() => setMarka({ ...marka, logo: null })}>Logoyu kaldır</button>
              </div>
            )}
            <button type="button" className="ikincil kucuk" onClick={markaKaydet}>Başlığı kaydet</button>
          </div>
        </details>

        <button className="birincil" onClick={pdfIndir} disabled={!B}>PDF olarak indir</button>
        <button className="ikincil" onClick={() => window.print()} disabled={!B}>Yazdır</button>
        {durum && <p className="aciklama kucuk-yazi" aria-live="polite">{durum}</p>}
      </div>

      <div className="rapor-sahne">
        <div className="rapor-sayfa" ref={sayfa}>
          <div className="r-bas">
            <div className="r-marka">
              {marka.logo && <img src={marka.logo} alt="" />}
              <div>
                <b>{marka.ad}</b>
                {marka.koc && <span>Koç: {marka.koc}</span>}
              </div>
            </div>
            <div className="r-baslik">
              <h1>{baslik}</h1>
              <p>Rapor tarihi: {uzun(bugun())}</p>
            </div>
          </div>

          <div className="r-kisi">
            {kisi.foto && <img className="r-foto" src={kisi.foto} alt="" />}
            <h2>{kisi.ad}</h2>
            {sporcu && kisi.brans && <span>Branş <b>{kisi.brans}{kisi.pozisyon ? ' · ' + kisi.pozisyon : ''}</b></span>}
            {!sporcu && kisi.hedef && <span>Hedef <b>{HEDEF_ADI[kisi.hedef]}</b></span>}
            {yas != null && <span>Yaş <b>{yas}</b></span>}
            {B && (
              <span>
                {mod === 'test' ? 'Karşılaştırma' : 'Dönem'}{' '}
                <b>{mod === 'test' ? `${A && oturumOf(A) ? `${oturumAdi(oturumOf(A))} → ` : ''}${oturumOf(B) ? oturumAdi(oturumOf(B)) : kisa(B)}` : `${A ? `${kisa(A)} → ` : ''}${kisa(B)}`}</b>
              </span>
            )}
          </div>

          {!B && <p>Bu dönem için veri yok.</p>}

          {B && sporcu && mod === 'test' && A && (
            <div className="r-ozet">
              <div><b>{kiyas.filter((r) => r.iyi).length}/{kiyas.length}</b><span>ölçümde gelişme</span></div>
              <div><b>{satirlar.filter((r) => r.rekor).length}</b><span>yeni kişisel rekor</span></div>
              <div>
                <b>{gunFarki(A, B) >= 28 ? Math.round(gunFarki(A, B) / 7) + ' hafta' : gunFarki(A, B) + ' gün'}</b>
                <span>iki test arasındaki süre</span>
              </div>
            </div>
          )}

          {B && bolum.testler && sporcu && testGruplari.filter((g) => g.kat !== 'Antropometri').length > 0 && (
            <div className="r-bolum">
              <h3>Test sonuçları</h3>
              <table className="r-tablo">
                <thead>
                  <tr>
                    <th>Test</th>
                    {mod === 'test' && A && <th>{oturumKisa(A)}</th>}
                    <th>{mod === 'test' ? oturumKisa(B) : kisa(B)}</th>
                    {mod === 'test' && A && <th>Değişim</th>}
                  </tr>
                </thead>
                {testGruplari.filter((g) => g.kat !== 'Antropometri').map((g) => (
                  <tbody key={g.kat}>
                    <tr className="r-kat"><td colSpan={mod === 'test' && A ? 4 : 2}>{g.kat}</td></tr>
                    {g.satirlar.map((r) => (
                      <tr key={r.anahtar}>
                        <td>
                          <b>{r.test}{r.taraf ? ` · ${TARAF_ADI[r.taraf]}` : ''}</b>
                          {TEST_ACIKLAMA[r.test] && <span className="r-acik">{TEST_ACIKLAMA[r.test]}</span>}
                        </td>
                        {mod === 'test' && A && <td className="r-sayi">{r.onceki != null ? degerGoster(r.test, r.onceki) : '—'}</td>}
                        <td className="r-sayi">
                          {degerGoster(r.test, r.son.deger)}
                          {r.rekor && <span className="r-rekor">Rekor</span>}
                          {r.son.normSeviye && <span className="r-acik">{r.son.normSeviye}</span>}
                          {!r.yeni && <span className="r-acik">bu dönem ölçülmedi</span>}
                        </td>
                        {mod === 'test' && A && (
                          <td>
                            {r.cihazDegisti ? (
                              <>
                                <span className="r-esit">Ölçüm cihazı değişti</span>
                                <span className="r-acik">
                                  {(() => {
                                    const n = normDegerlendir(r.test, r.son.deger, kisi, r.son.tarih);
                                    return n ? `Dünya normuna göre: ${normMetni(n)}` : 'Önceki ölçümle karşılaştırılamaz.';
                                  })()}
                                </span>
                              </>
                            ) : r.fark == null ? (
                              <span className="r-esit">—</span>
                            ) : Math.abs(r.fark) < 1e-9 ? (
                              <span className="r-esit">değişim yok</span>
                            ) : (
                              <>
                                <span className={r.iyi ? 'r-artı' : 'r-eksi'}>{r.iyi ? '▲ ' : '▼ '}{fmtFark(r)}</span>
                                <span className="r-acik">{degisimMetni(r.bilgi.iyi, r.onceki, r.son.deger)}</span>
                              </>
                            )}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
              <p className="r-not">Süre ile ölçülen testlerde düşük değer daha iyidir. Yeşil gelişmeyi, kırmızı gerilemeyi gösterir.</p>
            </div>
          )}

          {B && bolum.norm && sporcu && (
            <div className="r-bolum">
              <h3>Dünya normlarına göre değerlendirme</h3>
              {kisi.cinsiyet !== 'K' && kisi.cinsiyet !== 'E' ? (
                <p className="r-not">Cinsiyet girilmediği için norm değerlendirmesi yapılamadı.</p>
              ) : !kisi.dogumTarihi && !kisi.dogumYili ? (
                <p className="r-not">Doğum tarihi girilmediği için norm değerlendirmesi yapılamadı.</p>
              ) : normSatirlari.length === 0 ? (
                <p className="r-not">Bu rapordaki testler için sporcunun yaşına uygun dünya normu bulunmuyor.</p>
              ) : (
                <>
                  {elitVar && (
                    <p className="r-not r-kutu">
                      Her test iki grupla karşılaştırılır. <b>Yaşıtlarının ortalaması (genel nüfus)</b>: aynı yaş ve cinsiyetteki, spor yapan ve yapmayan
                      bütün çocukların ortalaması. <b>Elit genç sporcu ortalaması</b>: Almanya'da elit spor okullarında haftada 10 saatten fazla antrenman
                      yapan, aynı yaştaki sporcuların ortalaması. Elit kıyas bir eksikliği değil, uzun vadeli hedefe ne kadar yaklaşıldığını gösterir.
                    </p>
                  )}
                  <table className="r-tablo">
                    <thead>
                      <tr>
                        <th>Test</th><th>Sonuç</th><th>Yaşıtlarının ortalaması (genel nüfus)</th><th>Değerlendirme</th>
                        {elitVar && <th>Elit genç sporcu ortalaması</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {normSatirlari.map(({ r, n, e }) => (
                        <tr key={r.anahtar}>
                          <td><b>{r.test}{r.taraf ? ` · ${TARAF_ADI[r.taraf]}` : ''}</b><span className="r-acik">{(n || e).yas} yaş{n ? ` · ${KAYNAKLAR[n.kaynak].kisa}` : ''}</span></td>
                          <td className="r-sayi">{degerGoster(r.test, r.son.deger)}</td>
                          <td className="r-sayi">{n?.ortalama != null ? degerGoster(r.test, Math.round(n.ortalama * 100) / 100) : '—'}</td>
                          <td>
                            {n ? (
                              <>
                                <span className={'r-seviye s' + n.seviyeNo}>{n.seviye}</span>
                                <span className="r-acik">{normMetni(n).split(' · ')[1]}</span>
                              </>
                            ) : (
                              <span className="r-acik">Bu test için genel nüfus normu yok</span>
                            )}
                          </td>
                          {elitVar && (
                            <td className="r-sayi">
                              {e ? (
                                <>
                                  {degerGoster(r.test, e.ortalama)}
                                  <span className="r-elit">{elitMetni(e)}</span>
                                  <span className="r-elit-cubuk" aria-hidden="true"><span style={{ width: `${Math.min(100, e.oran)}%` }} /></span>
                                </>
                              ) : '—'}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="r-not">
                    Değerlendirme, aynı yaş ve cinsiyetteki çocukların sonuçlarına göre yapılır.
                    {elitVar && ' Elit genç sporcu ortalaması yalnızca 12–15 yaş ve kaynağı olan testlerde gösterilir.'} Kaynaklar:{' '}
                    {normKaynaklari.map((k) => KAYNAKLAR[k].uzun).join(' · ')}.
                    {normKaynaklari.includes('tenis') && ' Tenisçi ortalamaları farklı çalışmaların ortalamasıdır; yön göstermek içindir.'}
                  </p>
                </>
              )}
            </div>
          )}

          {B && bolum.grafikler && sporcu && (() => {
            const g = satirlar
              .filter((r) => r.bilgi.kat !== 'Antropometri')
              .map((r) => ({ r, n: grafikNoktalari(veri.testler, r.anahtar, B, veri.cihaz) }))
              .filter((x) => x.n.length > 1);
            return g.length ? (
              <div className="r-bolum">
                <h3>Gelişim grafikleri</h3>
                <div className="r-grafikler">
                  {g.map(({ r, n }) => <MiniGrafik key={r.anahtar} baslik={r.test + (r.taraf ? ` · ${TARAF_ADI[r.taraf]}` : '')} noktalar={n} />)}
                </div>
              </div>
            ) : null;
          })()}

          {B && bolum.antrenman && ozet && (
            <div className="r-bolum">
              <h3>Antrenman özeti <small>{kisa(ozetBas)} – {kisa(B)}</small></h3>
              <div className="r-kpi">
                <div><b>{ozet.seans}</b><span>tamamlanan seans</span></div>
                <div><b>{ozet.katilim == null ? '–' : '%' + Math.round(ozet.katilim * 100)}</b><span>katılım oranı</span></div>
                <div><b>{ozet.dakika || '–'}</b><span>toplam antrenman dakikası</span></div>
                <div><b>{ozet.ortRpe == null ? '–' : sayiGoster(ozet.ortRpe, 1)}</b><span>ortalama zorluk (RPE, 1–10)</span></div>
                {ozet.ortWellness != null && <div><b>{sayiGoster(ozet.ortWellness, 1)}/5</b><span>ortalama hazır oluş</span></div>}
              </div>
            </div>
          )}

          {B && bolum.postur && (() => {
            const ps = (veri.posturler || []).filter((p) => p.tarih <= B);
            const pc = ps[0], pp = ps[1];
            if (!pc) return null;
            const ks = Object.keys(BULGU).filter((k) => pc.bulgular?.[k]?.sev || pp?.bulgular?.[k]?.sev);
            return (
              <div className="r-bolum">
                <h3>Postür değerlendirmesi <small>{kisa(pc.tarih)}{pp ? ` · önceki: ${kisa(pp.tarih)}` : ''}</small></h3>
                {!ks.length ? (
                  <p>Değerlendirmede belirgin bir postür bulgusu saptanmadı.</p>
                ) : (
                  <>
                    <ul className="r-liste">
                      {POSTUR.flatMap((g) => g.ogeler.map(([k]) => k)).filter((k) => ks.includes(k)).map((k) => {
                        const f = pc.bulgular?.[k];
                        const e = egilim(f, pp?.bulgular?.[k]);
                        return (
                          <li key={k}>
                            <b>{BULGU[k].ad}</b>: {f?.sev ? bulguMetni(f).toLocaleLowerCase('tr') : 'normal'}
                            {e === 'duzeldi' && <span className="r-artı"> — düzelme var</span>}
                            {(e === 'artti' || e === 'yeni') && <span className="r-eksi"> — takip ediliyor</span>}
                          </li>
                        );
                      })}
                    </ul>
                    <p className="r-not">Bulgulara yönelik düzeltici egzersizler antrenman programına eklenmektedir.</p>
                  </>
                )}
              </div>
            );
          })()}

          {B && bolum.vucut && (vucut.length > 0 || kartOlculeri.length > 0) && (
            <div className="r-bolum">
              <h3>Vücut ölçüleri</h3>
              <table className="r-tablo">
                <tbody>
                  {vucut.map((r) => (
                    <tr key={r.anahtar}>
                      <td><b>{r.test}</b></td>
                      <td className="r-sayi">
                        {r.onceki != null ? `${degerGoster(r.test, r.onceki)} → ` : ''}
                        {degerGoster(r.test, r.son.deger)}
                        {/* Yön simgesi ve değişim miktarı; iyi/kötü yorumu yok (nötr renk) */}
                        {r.onceki != null && Math.abs(r.son.deger - r.onceki) > 1e-9 && (
                          <span className="r-notr">
                            {' '}
                            {r.son.deger > r.onceki ? '▲' : '▼'} {sayiGoster(Math.abs(Math.round((r.son.deger - r.onceki) * 10) / 10))}
                          </span>
                        )}
                        {r.onceki != null && Math.abs(r.son.deger - r.onceki) <= 1e-9 && <span className="r-notr"> =</span>}
                      </td>
                    </tr>
                  ))}
                  {kartOlculeri.map(([t, v]) => (
                    <tr key={t}>
                      <td><b>{t}</b></td>
                      <td className="r-sayi">{sayiGoster(v)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {B && bolum.yorum && (
            <div className="r-bolum">
              <h3>Antrenör notu</h3>
              <div className="r-metin">{yorum.degerlendirme || <span className="r-yer">Değerlendirmeyi soldaki alana yaz.</span>}</div>
              <h3 style={{ marginTop: 14 }}>Sonraki dönem hedefleri</h3>
              <div className="r-metin">{yorum.hedefler || <span className="r-yer">Hedefleri soldaki alana yaz.</span>}</div>
            </div>
          )}

          <div className="r-alt">
            <span>{marka.ad}{marka.koc ? ' · ' + marka.koc : ''}</span>
            <span>{hitap}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
