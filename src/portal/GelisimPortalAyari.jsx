// Kişi bazında Gelişim sayfası (test sonuçları) istisnası: genel ayara uy / bu kişiye aç / bu kişiye kapat.
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { KURUM_ID } from '../config/marka';
import { kisiGuncelle } from '../veri';
import { hataMesaji } from '../auth/hesap';

export default function GelisimPortalAyari({ kisi, onDegisti }) {
  const [genelAcik, setGenelAcik] = useState(null);
  const [hata, setHata] = useState('');
  const [bekle, setBekle] = useState(false);
  useEffect(() => {
    getDoc(doc(db, 'kurumlar', KURUM_ID))
      .then((s) => setGenelAcik(s.data()?.portal?.gelisim !== false))
      .catch(() => setGenelAcik(true));
  }, []);
  if (genelAcik === null || kisi.tip === 'cimnastik') return null;
  const deger = kisi.gelisimPortal === true ? 'acik' : kisi.gelisimPortal === false ? 'kapali' : 'genel';
  const gorunur = deger === 'acik' || (deger === 'genel' && genelAcik);
  async function degistir(v) {
    setHata('');
    setBekle(true);
    try {
      await kisiGuncelle(kisi.id, { gelisimPortal: v === 'acik' ? true : v === 'kapali' ? false : null });
      await onDegisti?.();
    } catch (e) {
      setHata(hataMesaji(e));
    } finally {
      setBekle(false);
    }
  }
  return (
    <div className="gelisim-portal-ayari">
      <label className="alan satir-alan">
        <span>Öğrenci ve veli Gelişim sayfasını</span>
        <select value={deger} disabled={bekle} onChange={(e) => degistir(e.target.value)}>
          <option value="genel">Genel ayara göre ({genelAcik ? 'açık' : 'kapalı'})</option>
          <option value="acik">Bu kişiye açık</option>
          <option value="kapali">Bu kişiye kapalı</option>
        </select>
      </label>
      <span className={'gp-durum' + (gorunur ? ' acik' : '')}>{gorunur ? 'Test sonuçlarını görüyor' : 'Test sonuçlarını görmüyor'}</span>
      {hata && <p className="hata">{hata}</p>}
    </div>
  );
}
