// Kurumun test başlangıç tarihleri (1., 2., 3. test…) ve 3 aylık dönem başlangıcı (yedek) — kurumlar/{KURUM_ID}
import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from '../firebase';
import { KURUM_ID } from '../config/marka';
import { useOturum } from '../auth/OturumContext';
import { bugun } from '../program/model';

export function useTestOturumAyari() {
  const { durum } = useOturum();
  const yonetici = durum?.kullanici?.rol === 'yonetici';
  const [ayar, setAyar] = useState(null);
  const yukle = () =>
    getDoc(doc(db, 'kurumlar', KURUM_ID))
      .then((s) => {
        const d = s.data() || {};
        setAyar({ baslangiclar: [...(d.testBaslangiclari || [])].sort(), capa: d.testDonemiBaslangic || `${bugun().slice(0, 4)}-01-01`, yonetici });
      })
      .catch(() => setAyar({ baslangiclar: [], capa: `${bugun().slice(0, 4)}-01-01`, yonetici }));
  useEffect(() => {
    yukle();
  }, []);
  const ekle = async (t) => {
    await setDoc(doc(db, 'kurumlar', KURUM_ID), { testBaslangiclari: arrayUnion(t) }, { merge: true });
    await yukle();
  };
  const sil = async (t) => {
    if (!window.confirm('Bu test başlangıcı kaldırılsın mı? Ölçümler silinmez, yalnızca testlerin gruplanması değişir.')) return;
    await setDoc(doc(db, 'kurumlar', KURUM_ID), { testBaslangiclari: arrayRemove(t) }, { merge: true });
    await yukle();
  };
  return [ayar, ekle, sil];
}
