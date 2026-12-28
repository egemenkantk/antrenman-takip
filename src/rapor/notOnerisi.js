// Rapor verisinden antrenör notu için taslak: yalnızca ölçümlerden üretilir, antrenör düzenleyip kaydeder.
import { degerGoster } from '../testler/tanimlar';

const ad = (r) => r.test.replace(/\s*\(.*?\)\s*$/, '');
const birim = (t) => (t.match(/\(([^)]*)\)\s*$/)?.[1] || '').replace(/^%$/, '%');
const dg = (t, v) => `${degerGoster(t, v)}${birim(t) && !/\//.test(birim(t)) ? ' ' + birim(t) : ''}`;
const liste = (l) => (l.length <= 1 ? l.join('') : `${l.slice(0, -1).join(', ')} ve ${l[l.length - 1]}`);

/**
 * @param {{ kiyas: any[], normSatirlari: {r:any,n:any,e:any}[], ozet: any, aralik: string }} v
 * @returns {{ degerlendirme: string, hedefler: string }}
 */
export function notOnerisi({ kiyas, normSatirlari, ozet, aralik }) {
  const d = [];
  const gelisen = kiyas
    .filter((r) => r.iyi && r.onceki)
    .sort((a, b) => Math.abs(b.fark / b.onceki) - Math.abs(a.fark / a.onceki))
    .slice(0, 4);
  if (gelisen.length) {
    d.push(`${aralik ? aralik + ' karşılaştırmasında' : 'Bu dönemde'} en çok gelişme gösterilen testler:`);
    for (const r of gelisen) d.push(`• ${ad(r)}: ${dg(r.test, r.onceki)} → ${dg(r.test, r.son.deger)}`);
  }
  const rekor = kiyas.filter((r) => r.rekor).map(ad);
  if (rekor.length) d.push(`Kişisel rekor: ${liste(rekor)}.`);
  const yasitUstu = normSatirlari.filter((x) => x.n?.ustunde).map((x) => ad(x.r));
  if (yasitUstu.length) d.push(`Yaşıt ortalamasının üzerinde: ${liste(yasitUstu)}.`);
  const elitUstu = normSatirlari.filter((x) => x.e?.ustunde).map((x) => ad(x.r));
  if (elitUstu.length) d.push(`Elit genç sporcu ortalamasının üzerinde: ${liste(elitUstu)}.`);
  const elitYakin = normSatirlari.filter((x) => x.e && !x.e.ustunde && x.e.oran >= 90).map((x) => `${ad(x.r)} (%${x.e.oran})`);
  if (elitYakin.length) d.push(`Elit ortalamaya çok yakın: ${liste(elitYakin)}.`);
  if (ozet?.seans) d.push(`Bu dönemde ${ozet.seans} antrenman tamamlandı${ozet.katilim != null ? `, katılım %${Math.round(ozet.katilim * 100)}` : ''}.`);

  const h = [];
  const odak = [];
  for (const r of kiyas.filter((x) => x.iyi === false)) odak.push(`• ${ad(r)}: önceki seviyesini (${dg(r.test, r.onceki)}) yeniden yakalamak`);
  for (const x of normSatirlari) {
    if (x.n && !x.n.ustunde && x.n.ortalama != null && !odak.some((o) => o.startsWith(`• ${ad(x.r)}:`)))
      odak.push(`• ${ad(x.r)}: yaşıt ortalamasına (${dg(x.r.test, x.n.ortalama)}) ulaşmak`);
  }
  for (const x of normSatirlari) {
    if (x.e && !x.e.ustunde && !odak.some((o) => o.startsWith(`• ${ad(x.r)}:`)))
      odak.push(`• ${ad(x.r)}: elit ortalamaya (${dg(x.r.test, x.e.ortalama)}) yaklaşmak`);
  }
  if (odak.length) h.push('Sonraki dönemde odaklanacağımız alanlar:', ...odak.slice(0, 5));
  if (ozet?.katilim != null) h.push(ozet.katilim >= 0.85 ? '• Düzenli katılımı sürdürmek' : `• Antrenman katılımını artırmak (şu an %${Math.round(ozet.katilim * 100)})`);
  return { degerlendirme: d.join('\n'), hedefler: h.join('\n') };
}
