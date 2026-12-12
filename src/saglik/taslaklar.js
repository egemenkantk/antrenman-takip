// Sakatlık ve branş kütüphanesi için başlangıç taslakları.
// Bunlar koçun antrenman tarafını düzenlemesine yardım eden genel çerçevelerdir; tanı ve tedavi değildir.
// Kişinin fizyoterapistinin/hekiminin talimatı her zaman önce gelir. İçerik son kontrolü yöneticidedir.
// Kalıp kodları: kutuphane/veri.js → KALIPLAR

export const ASAMA_ADLARI = ['Koruma', 'Kuvvet ve hareket açıklığı', 'Sahaya dönüş hazırlığı', 'Performansa dönüş'];

const a = (ad, hedefler, kriterler, kacinilacaklar, kacinilacakKaliplar, koc) => ({
  ad,
  hedefler,
  kriterler,
  kacinilacaklar,
  kacinilacakKaliplar,
  koc,
});

export const SAKATLIK_TASLAKLARI = [
  {
    kod: 'on-capraz-bag',
    ad: 'Ön çapraz bağ (ÖÇB) — ameliyat sonrası',
    bolge: 'Diz',
    aciklama:
      'Ameliyat sonrası süreci cerrah ve fizyoterapist yönetir; koç onların verdiği sınırlar içinde antrenmanı planlar. Aşamalar takvime göre değil kriterlere göre geçilir, ama greftin korunması ve iyileşmesi için gereken en kısa süreler de gözetilir. Haftalar yalnızca yaklaşık bir çerçevedir. ' +
      'Spora dönüşte iki kural yeniden sakatlanmayı belirgin azaltır: ameliyattan en az 9 ay geçmesi ve ön uyluk kuvvetinin sağlam bacağın en az %90\'ı olması (9. aya kadar her ay beklemek riski yaklaşık yarıya indiriyor). ' +
      'Sadece iki bacağı karşılaştırmak yanıltabilir, çünkü sağlam bacak da zayıflamış olabilir; mümkünse sakatlık öncesi test değerleriyle de karşılaştır. ' +
      'Çocuk ve ergenlerde (büyüme plakaları açıkken) cerrahi teknik ve süreler farklıdır, süreç genellikle daha uzun ve daha temkinlidir; çocuğun ve velinin karara katılması önemlidir.',
    testler: ['Tek ayak CMJ (cm)', 'Tek ayak denge (sn)', 'Denge (puan)', 'Drop jump RSI', '505 çeviklik (sn)', 'Squat 1RM (kg)'],
    asamalar: [
      a(
        'Koruma (yaklaşık 0–6. hafta)',
        [
          'Şişliği ve ağrıyı azaltmak',
          'Tam diz düzlüğüne (ekstansiyon) erken ulaşmak',
          'Diz bükmeyi kademeli artırmak (yaklaşık 120°\'ye doğru)',
          'Ön uyluğu (quadriceps) yeniden çalıştırmak: düz bacak kaldırma, izometrik kasma',
          'Koltuk değneksiz, topallamadan yürümek',
          'Sağlam bacak, gövde ve üst vücut kondisyonunu korumak',
        ],
        [
          'Şişlik yok ya da çok az',
          'Tam diz düzlüğü var, diz bükme yaklaşık 120° ve artıyor',
          'Düz bacak kaldırırken diz bükülmüyor',
          'Destek almadan, topallamadan yürüyüş',
          'Fizyoterapist onayı',
        ],
        [
          'Sıçrama ve iniş',
          'Koşu, sprint, yön değişimi',
          'Oturarak diz uzatma (leg extension) fizyoterapistin izin verdiği hafta ve açıdan önce',
          'Ertesi gün şişliği artıran her egzersiz',
        ],
        ['sicrama', 'sprint', 'dizeks'],
        [
          'Üst vücut, gövde ve sağlam bacak kuvvet antrenmanı (sağlam bacağı çalıştırmak ameliyatlı bacaktaki kuvvet kaybını da biraz azaltabilir)',
          'Fizyoterapistin verdiği ev egzersizlerine eşlik etmek ve takip etmek',
          'Sabit bisiklet yalnızca fizyoterapist izin verdiyse ve diz yeterince bükülüyorsa',
          'Kan akımı kısıtlamalı (BFR) hafif yükle çalışma yalnızca fizyoterapist uyguluyor ya da yönlendiriyorsa',
          'Her derste ağrıyı (0–10) ve şişliği sor, not et',
        ]
      ),
      a(
        'Kuvvet ve hareket açıklığı (yaklaşık 6–12/16. hafta)',
        [
          'Tam hareket açıklığı',
          'Ön ve arka uyluk kuvveti; kalça ve baldır kuvveti',
          'Tek bacak kontrolü ve denge (diz–ayak hizası)',
          'Kuvvet antrenmanında hafif yükten ağır ve düşük tekrara kademeli geçiş',
          'Aşamanın sonunda koşuya hazırlık: düşük şiddetli, çift bacak, kontrollü sıçramalar',
        ],
        [
          'Koşuya başlama kriterleri:',
          'Ağrı yok ya da 2/10\'un altında, şişlik yok',
          'Tam hareket açıklığı (ya da sağlam dizin %95\'inden fazlası)',
          'Ön uyluk kuvveti sağlam bacağın en az %70–80\'i',
          'Tek bacak squat ve basamaktan inişte diz içe kaçmıyor',
          'Ameliyattan bu yana genellikle en az ~12 hafta',
          'Fizyoterapist onayı',
        ],
        [
          'Kriterler sağlanmadan koşu',
          'Tek bacak ve yüksek şiddetli sıçramalar, ani yön değişimi',
          'Ağrılı ya da ertesi gün şişlik yapan yükleme',
        ],
        ['sicrama', 'sprint'],
        [
          'Haftada 2–3 kuvvet seansı: squat, leg press, kalça menteşe, split squat, step-up ve tek bacak çalışmaları',
          'Arka uyluk greftinde (hamstring) ağır arka uyluk yüklemesinin zamanını fizyoterapistle belirle',
          'Denge ve tek bacak kontrol çalışmaları (gözler açık → kapalı, sabit → hareketli zemin)',
          'Her seans sonrası ve ertesi gün ağrı ve şişliği kontrol et; artış varsa yükü bir adım geri al',
          'Kondisyonu sağlam bacak, üst vücut ve izin verilen kardiyo ile koru',
        ]
      ),
      a(
        'Sahaya dönüş hazırlığı (yaklaşık 3–6/9. ay)',
        [
          'Koşu progresyonu: düz koşu → tempo artışı → kıvrımlı koşu → yön değişimi',
          'Sıçramada sıra: çift bacak → tek bacak; dikey → ileri → yana',
          'Yavaşlama (frenleme) ve iniş kontrolü',
          'Planlı yön değişiminden reaktif çevikliğe, kontrolden kaosa doğru branşa özgü hareketler',
          'Maksimal kuvvet ve güç geliştirme',
        ],
        [
          'Ön ve arka uyluk kuvvet simetrisi en az %90',
          'Tek ayak sıçrama testlerinde (tek ayak CMJ gibi) simetri en az %90',
          'Ağrı ve şişlik yok',
          'İniş ve yön değişiminde diz içe çökmüyor',
          'Sporcu kendini hazır hissediyor, yeniden sakatlanma korkusu belirgin değil',
          'Cerrah ve fizyoterapist onayı',
        ],
        [
          'Temaslı oyun ve maç',
          'Erken dönemde kontrolsüz, beklenmedik reaktif çalışmalar',
          'Yorgunken yüksek şiddetli iniş ve sıçrama',
        ],
        [],
        [
          'Kademeli pliometrik program: düşük şiddetten yükseğe, çift bacaktan tek bacağa',
          'Sprint mekaniği ve hızlanma–yavaşlama çalışmaları',
          'Planlı çeviklikten reaktif çevikliğe geçiş',
          'Aralıklı koşularla kondisyon',
          'Tek ayak CMJ, denge ve 505 testleriyle düzenli izleme; sakatlık öncesi değerlerle karşılaştırma',
        ]
      ),
      a(
        'Performansa dönüş (genellikle 9. aydan sonra)',
        [
          'Önce takım antrenmanına katılım, sonra maç, sonra eski performans',
          'Branşa özgü tam yük',
          'Yeniden sakatlanmayı önlemek (aynı diz ve diğer diz)',
        ],
        [
          'Ameliyattan en az 9 ay geçmiş',
          'Ön uyluk kuvveti sağlam bacağın en az %90\'ı',
          'Sıçrama testleri simetrik ve sakatlık öncesi değerlere yakın',
          'Takım antrenmanını ağrısız ve şişliksiz tamamlıyor',
          'Cerrah ve fizyoterapist onayı',
        ],
        ['Maç dakikasında ve antrenman yükünde ani artış'],
        [],
        [
          'Maç süresini ve yükü kademeli artır',
          'Isınmada sakatlık önleme programına devam et (iniş, denge, kuvvet; örn. FIFA 11+)',
          'Kuvvet antrenmanını sezon boyunca bırakma',
          'Testleri düzenli tekrarla, düşüş varsa yükü ayarla',
        ]
      ),
    ],
    kaynaklar: [
      { ad: 'Kotsifaki R. ve ark. (2023) Aspetar ÖÇB ameliyatı sonrası rehabilitasyon klinik rehberi, Br J Sports Med 57:500', url: 'https://bjsm.bmj.com/content/57/9/500' },
      { ad: 'van Melick N. ve ark. (2016) ÖÇB rehabilitasyonu klinik rehberi, Br J Sports Med 50:1506', url: 'https://bjsm.bmj.com/content/50/24/1506' },
      { ad: 'Grindem H. ve ark. (2016) Basit karar kuralları ÖÇB sonrası yeniden sakatlanmayı azaltır (Delaware-Oslo), Br J Sports Med 50:804', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4912389' },
      { ad: 'Rambaud A. ve ark. (2018) ÖÇB ameliyatı sonrası koşuya dönüş kriterleri, Br J Sports Med 52:1437', url: 'https://pubmed.ncbi.nlm.nih.gov/29720478/' },
      { ad: 'Buckthorpe M., Della Villa F. (2021) ÖÇB sonrası pliometrik antrenman önerileri, Int J Sports Phys Ther', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8169025' },
      { ad: 'Wellsandt E. ve ark. (2017) Bacaklar arası simetri indeksi diz fonksiyonunu olduğundan iyi gösterebilir, J Orthop Sports Phys Ther', url: 'https://pubmed.ncbi.nlm.nih.gov/28355978/' },
      { ad: 'Ardern C. ve ark. (2016) Spora dönüş uzlaşı bildirgesi (Bern), Br J Sports Med 50:853', url: 'https://research.regionh.dk/en/publications/2016-consensus-statement-on-return-to-sport-from-the-first-world-/' },
      { ad: 'Ardern C. ve ark. (2018) IOC çocuklarda ÖÇB sakatlığı uzlaşı bildirgesi, Br J Sports Med 52:422', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5867447/' },
    ],
  },
  {
    kod: 'ayak-bilegi-burkulmasi',
    ad: 'Ayak bileği burkulması (dış bağlar)',
    bolge: 'Ayak bileği',
    aciklama:
      'Kırık şüphesi (kemiğe basınca ağrı, basamama) varsa önce hekim. Egzersiz tedavisi ve fonksiyonel destek (bant/ateli) öne çıkar; tam istirahat önerilmez.',
    testler: ['Denge (puan)', 'Tek ayak CMJ (cm)', '505 çeviklik (sn)'],
    asamalar: [
      a(
        'Koruma',
        ['Şişliği azaltmak', 'Tolere edildiği kadar yük vermek', 'Ağrısız hareket'],
        ['Ağrısız yürüyüş', 'Şişlik belirgin azalmış'],
        ['Sıçrama', 'Koşu ve yön değişimi'],
        ['sicrama', 'sprint'],
        ['Üst vücut ve gövde', 'Ağrısız ayak bileği hareketleri', 'Destek (bant/ateli) fizyoterapistin önerisine göre']
      ),
      a(
        'Kuvvet ve hareket açıklığı',
        ['Ayak bileği yukarı bükme (dorsifleksiyon) açıklığı', 'Baldır ve dış bacak (peroneal) kuvveti', 'Tek bacak denge'],
        ['Dorsifleksiyon (diz-duvar) iki tarafta benzer', '30 sn tek bacak denge', 'Tek bacak parmak ucu kalkışında simetri'],
        ['Yüksek şiddette sıçrama', 'Ani yön değişimi'],
        ['sicrama'],
        ['Denge çalışmaları (sert zemin → yumuşak zemin)', 'Baldır ve kalça kuvveti']
      ),
      a(
        'Sahaya dönüş hazırlığı',
        ['Sıçrama-iniş', 'Yön değişimi', 'Reaktif denge'],
        ['Tek ayak sıçrama testlerinde simetri ≥ %90', 'Denge testinde simetri', 'Ağrısız çeviklik'],
        ['Maç'],
        [],
        ['Kademeli pliometri', 'Planlıdan reaktife çeviklik']
      ),
      a(
        'Performansa dönüş',
        ['Tam antrenman', 'Tekrar burkulmayı önleme'],
        ['Tam antrenmanı ağrısız tamamlıyor'],
        [],
        [],
        ['Denge/propriosepsiyon çalışmasına aylarca devam', 'Destek kullanımı fizyoterapistle konuşulur']
      ),
    ],
    kaynaklar: [
      { ad: 'Vuurberg G. ve ark. (2018) Ayak bileği burkulması tanı, tedavi ve önleme rehberi, Br J Sports Med 52:956', url: 'https://pubmed.ncbi.nlm.nih.gov/29514819/' },
    ],
  },
  {
    kod: 'hamstring',
    ad: 'Arka uyluk (hamstring) zorlanması',
    bolge: 'Uyluk',
    aciklama:
      'Sprint sırasında oluşan ve uzama sırasında oluşan zorlanmalar farklı seyreder. Kas uzunken yük veren egzersizler (ör. Askling L-protokolü) dönüş süresini kısaltabilir.',
    testler: ['10 m sürat (sn)', '20 m sürat (sn)'],
    asamalar: [
      a(
        'Koruma',
        ['Ağrısız yürüyüş', 'Ağrısız izometrik kasılma'],
        ['Ağrısız yürüyüş ve hafif tempolu hareket', 'Ağrısız izometrik arka uyluk kasılması'],
        ['Sprint ve hızlı koşu', 'Ağır kalça menteşe (deadlift vb.)', 'Zorlayıcı germe'],
        ['sprint', 'mentese', 'sicrama'],
        ['Üst vücut, gövde ve sağlam bacak', 'Ağrısız izometrikler']
      ),
      a(
        'Kuvvet ve hareket açıklığı',
        ['Kası uzunken yükleme (L-protokolü: extender, diver, glider)', 'Kalça ve gövde kontrolü'],
        ['Ağrısız tam hareket açıklığı', 'Arka uyluk kuvveti sağlam tarafa yakın'],
        ['Maksimal sprint'],
        ['sprint'],
        ['Kademeli kalça menteşe', 'Tempolu koşu (%50–70) fizyoterapist onayıyla']
      ),
      a(
        'Sahaya dönüş hazırlığı',
        ['Koşu hızı progresyonu (%70 → %90)', 'Eksantrik kuvvet (Nordic vb.)'],
        ['%90+ hızda ağrısız sprint', 'Esneme sırasında güvensizlik hissi yok', 'Kuvvet simetrisi ≥ %90'],
        ['Maç'],
        [],
        ['Sprint mekaniği', 'Yön değişimi', 'Sprint sürelerini sakatlık öncesiyle karşılaştır']
      ),
      a(
        'Performansa dönüş',
        ['Maksimal sprint ve tam antrenman', 'Tekrarı önleme'],
        ['Tam antrenmanı ağrısız tamamlıyor'],
        [],
        [],
        ['Haftada 1–2 eksantrik arka uyluk çalışmasıyla bakım']
      ),
    ],
    kaynaklar: [
      { ad: 'Askling C. ve ark. (2013) Akut hamstring sakatlıklarında iki rehabilitasyon protokolü, Br J Sports Med 47:953', url: 'https://bjsm.bmj.com/content/47/15/953' },
      { ad: 'Ardern C. ve ark. (2016) Spora dönüş uzlaşı bildirgesi (Bern), Br J Sports Med 50:853', url: 'https://research.regionh.dk/en/publications/2016-consensus-statement-on-return-to-sport-from-the-first-world-/' },
    ],
  },
  {
    kod: 'patellar-tendinopati',
    ad: 'Patellar tendinopati (atlayıcı dizi)',
    bolge: 'Diz',
    aciklama:
      'Tam dinlenme yerine ağrı izlenerek kademeli tendon yüklemesi önerilir. Egzersiz sırasında ağrı ≤ 3/10 kabul edilebilir; ertesi sabah ağrı artmamalı.',
    testler: ['CMJ (cm)', 'Tek ayak CMJ (cm)', 'Drop jump RSI'],
    asamalar: [
      a(
        'Koruma',
        ['Ağrıyı azaltmak (izometrik yükleme)', 'Yükü düzenlemek'],
        ['İzometriklerde ağrı ≤ 3/10', 'Ertesi gün ağrı artmıyor'],
        ['Sıçrama ve iniş', 'Ağrıyı belirgin artıran derin squat'],
        ['sicrama'],
        ['Ağrı izleyerek izometrik bacak itişi/duvar oturuşu', 'Üst vücut ve gövde']
      ),
      a(
        'Kuvvet ve hareket açıklığı',
        ['Yavaş ve ağır izotonik yükleme (squat, bacak itiş)', 'Kalça ve baldır kuvveti'],
        ['Tek bacak yüklemede ağrı ≤ 3/10', 'Kuvvet sağlam tarafa yakın'],
        ['Yüksek şiddette sıçrama'],
        ['sicrama'],
        ['Tempoyu yavaş tut (3 sn iniş, 3 sn kalkış)', 'Ağrıyı her derste kaydet']
      ),
      a(
        'Sahaya dönüş hazırlığı',
        ['Enerji depolama: kademeli pliometri', 'Branşa özgü sıçrama ve iniş'],
        ['Pliometride ağrı ≤ 3/10 ve ertesi gün artmıyor', 'Sıçrama değerleri sakatlık öncesine yakın'],
        ['Ani yük artışı'],
        [],
        ['Sıçrama sayısını kademeli artır', 'Haftalık sıçrama yükünü takip et']
      ),
      a(
        'Performansa dönüş',
        ['Tam antrenman ve maç', 'Tendon sağlığını korumak'],
        ['Tam antrenmanı ağrı artışı olmadan tamamlıyor'],
        [],
        [],
        ['Haftada 2 ağır tendon yüklemesiyle bakım', 'Yoğun dönemlerde sıçrama yükünü dengele']
      ),
    ],
    kaynaklar: [
      { ad: 'Breda S. ve ark. (2021) Patellar tendinopatide kademeli tendon yükleme, Br J Sports Med 55:501', url: 'https://bjsm.bmj.com/content/early/2020/12/23/bjsports-2020-103403' },
    ],
  },
  {
    kod: 'omuz',
    ad: 'Omuz ağrısı (aşırı kullanım, sıkışma, kürek kemiği kontrolü)',
    bolge: 'Omuz',
    aciklama:
      'Çıkık ya da ameliyat sonrası süreç farklıdır ve fizyoterapist protokolüyle yürür. Baş üstü sporcularda (tenis, voleybol) kürek kemiği kontrolü ve rotator manşet kuvveti öne çıkar.',
    testler: ['Kavrama kuvveti (kg)'],
    asamalar: [
      a(
        'Koruma',
        ['Ağrıyı artıran baş üstü yükten kaçınmak', 'Kürek kemiği kontrolü', 'Ağrısız izometrik rotator manşet'],
        ['Günlük hareketlerde ağrı yok', 'Ağrısız izometrikler'],
        ['Baş üstü itme ve ağrıyı artıran itme hareketleri', 'Servis/smaç/atış'],
        ['itme'],
        ['Alt vücut ve gövde antrenmanı', 'Kürek kemiği çalışmaları (fizyoterapist önerisiyle)']
      ),
      a(
        'Kuvvet ve hareket açıklığı',
        ['Dış rotasyon ve kürek kemiği kasları kuvveti (alt trapez, serratus)', 'Hareket açıklığı (iç rotasyon kaybı varsa arka kapsül)'],
        ['Ağrısız tam hareket açıklığı', 'Dış/iç rotasyon kuvvet dengesi fizyoterapistin hedefinde'],
        ['Ağır baş üstü itme', 'Maksimal atış/servis'],
        ['itme'],
        ['Lastikle dış rotasyon, çekme hareketleri', 'Kinetik zincir: kalça ve gövde']
      ),
      a(
        'Sahaya dönüş hazırlığı',
        ['Üst vücut pliometrisi', 'Aralıklı atış/servis programı'],
        ['Aralıklı programı ağrısız tamamlıyor', 'Kuvvet simetrisi uygun'],
        ['Maç yükünde servis/smaç'],
        [],
        ['Top atma progresyonu', 'Atış/servis sayısını kaydet']
      ),
      a(
        'Performansa dönüş',
        ['Tam antrenman ve maç'],
        ['Tam antrenmanı ağrısız tamamlıyor'],
        [],
        [],
        ['Haftada 2–3 rotator manşet ve kürek kemiği bakım çalışması']
      ),
    ],
    kaynaklar: [
      { ad: 'Cools A. ve ark. (2014) Kürek kemiği diskinezisinde rehabilitasyon, Br J Sports Med 48:692', url: 'https://pubmed.ncbi.nlm.nih.gov/23687006/' },
      { ad: 'Ardern C. ve ark. (2016) Spora dönüş uzlaşı bildirgesi (Bern), Br J Sports Med 50:853', url: 'https://research.regionh.dk/en/publications/2016-consensus-statement-on-return-to-sport-from-the-first-world-/' },
    ],
  },
  {
    kod: 'bel-agrisi',
    ad: 'Bel ağrısı (özgül olmayan)',
    bolge: 'Bel',
    aciklama:
      'Bacağa yayılan uyuşma/güç kaybı, idrar ya da dışkı kontrolünde sorun, gece geçmeyen ağrı, ateş ya da düşme sonrası ağrı varsa antrenmanı durdur ve hekime yönlendir. Diğer durumlarda yatak istirahati değil, aktif kalmak ve egzersiz önerilir.',
    testler: ['Otur-uzan (cm)'],
    asamalar: [
      a(
        'Koruma',
        ['Ağrıyı sakinleştirmek', 'Aktif kalmak'],
        ['Günlük hareketlerde ağrı azalmış', 'Kırmızı bayrak yok'],
        ['Ağrıyı belirgin artıran ağır kalça menteşe ve yüklü öne eğilme', 'Sıçrama'],
        ['mentese', 'sicrama'],
        ['Yürüyüş, hafif kardiyo', 'Ağrısız gövde ve kalça hareketleri']
      ),
      a(
        'Kuvvet ve hareket açıklığı',
        ['Kademeli yükleme', 'Gövde ve kalça kuvveti', 'Hareket güveni'],
        ['Ağrı ≤ 3/10 ve ertesi gün artmıyor', 'Temel hareketlerde güven'],
        ['Ağır ve hızlı yüklü öne eğilme'],
        [],
        ['Kalça menteşeyi hafif başlat, tekniği önceliklendir', 'Gövde dayanıklılığı']
      ),
      a(
        'Sahaya dönüş hazırlığı',
        ['Branşa özgü rotasyon, sıçrama ve iniş'],
        ['Branş hareketlerinde ağrı yok ya da hafif ve artmıyor'],
        [],
        [],
        ['Rotasyon ve sıçrama yükünü kademeli artır']
      ),
      a(
        'Performansa dönüş',
        ['Tam antrenman'],
        ['Tam antrenmanı ağrı artışı olmadan tamamlıyor'],
        [],
        [],
        ['Gövde ve kalça kuvvetiyle bakım']
      ),
    ],
    kaynaklar: [
      { ad: 'NICE NG59 (2016) Bel ağrısı ve siyatik: değerlendirme ve yönetim', url: 'https://www.nice.org.uk/guidance/ng59' },
    ],
  },
];

// ---------- Branş profilleri ----------
export const BRANS_TASLAKLARI = [
  {
    ad: 'Kayak',
    anaKaslar:
      'Ön uyluk (quadriceps), arka uyluk (hamstring), kalça kasları (özellikle orta kalça ve kalçanın dış rotatorları), iç uyluk (addüktörler), gövde (karın, bel, yan karın), baldır ve ayak bileği çevresi.',
    kasCalismaSekli:
      '• Dönüşlerde dizler bükülüyken uzun süreli izometrik ve eksantrik (frenleyici) kasılma; yük yavaş ama çok kuvvetli.\n' +
      '• Yükün büyük kısmı dış bacakta: tek bacakta kuvvet üretirken kalça–diz–ayak eksenini korumak gerekir.\n' +
      '• Gövde, titreşim altında öne eğilme, yana eğilme ve dönmenin bir arada olduğu yükleri taşır; bacaklar çalışırken gövde sabit kalmalı.\n' +
      '• Slalomda hızlı ritim ve reaktif kuvvet; hız disiplinlerinde (iniş, süper G) yüksek kuvvet altında uzun süre pozisyon koruma.',
    enerjiSistemleri:
      'Bir iniş genellikle 40 sn – 2,5 dk sürer: anaerobik glikolitik sistem ağırlıklı. Aerobik kapasite yarış sonucunu tek başına belirlemez, ama inişler arası toparlanma, günde çok iniş ve antrenman yükünü kaldırmak için temeldir.',
    sikSakatliklar:
      '• Travmatik: en sık diz (ön çapraz bağ, iç yan bağ), sonra omuz (düşme). Ön çapraz bağ mekanizmaları: kayağın iç kenara takılıp dizin içe çökmesi, geriye ağırlıkla yere iniş, kar sabanı pozisyonunda düşme; botun kaval kemiğini öne itmesi. Kayakta kızlarla erkekler arasında ön çapraz bağ riski belirgin farklı değil.\n' +
      '• Aşırı kullanım: en sık diz (patellar tendon; büyüme döneminde Osgood-Schlatter), sonra bel ve kalça. 13–15 yaş İsviçreli kayakçıların yaklaşık yarısında son bir yılda dize bağlı aşırı kullanım şikâyeti görülmüş.\n' +
      '• Geç olgunlaşan çocuklarda daha ağır sakatlıklar görülebiliyor.',
    sakatlikOnleme:
      '• Haftada en az 1 kez ~20 dk önleme bloğu (İsviçre ISPAInt programı; U16 kayakçılarda diz ve bel şikâyetlerini azalttı): Nordic hamstring ve dinamik köprü (eksantrik arka uyluk), tek bacak derin squat (diz–kalça ekseni), dinamik plank ve deadbug köprüsü (gövde).\n' +
      '• İniş ve tek bacak kontrolü: diz içe çökmeden tek ayak iniş, yana sıçrayıp tutma, tek bacakta denge.\n' +
      '• Gövde kuvveti ve öne–arkaya dengesi: yetersiz ya da dengesiz gövde kuvveti genç kayakçılarda ön çapraz bağ sakatlığıyla ilişkili bulunmuş.\n' +
      '• Drop jump\'ta kısa temas süresi ve yüksek RSI, genç kayakçılarda daha düşük sakatlık riskiyle ilişkili; reaktif kuvvet hem performans hem korunma için.\n' +
      '• Büyüme atağında diz ve bel şikâyetini düzenli sor; o dönemde sıçrama hacmini ve yükü ayarla.',
    oncelikliTestler: [
      'CMJ (cm)',
      'Drop jump RSI',
      'Tek ayak CMJ (cm)',
      'Durarak uzun atlama (cm)',
      'Bosco skoru (cm)',
      'Bosco · yorgunluk indeksi (%)',
      'Denge (puan)',
      'Squat 1RM (kg)',
      'Boy (cm)',
      'Vücut ağırlığı (kg)',
    ],
    sezonYapisi:
      '• Kış yarış sezonu (yaklaşık Aralık–Mart/Nisan).\n' +
      '• Sezon sonu: 2–4 hafta aktif dinlenme ve sezon sonrası test.\n' +
      '• Yaz–sonbahar hazırlık: önce genel kuvvet ve kapasite, sonra maksimal ve eksantrik kuvvet, güç ve tekrarlı sıçrama dayanıklılığı.\n' +
      '• Kar kampları başlayınca kuru antrenman hacmi düşer; sezon boyunca haftada 1–2 kısa bakım kuvveti ve önleme bloğu sürer.\n' +
      '• Test: en az sezon öncesi (sonbahar) ve sezon sonrası. İsviçre Kayak Federasyonu U16 kayakçılarını her yıl aynı test bataryasıyla ölçüyor.',
    oncelikler:
      '1. Maksimal ve eksantrik bacak kuvveti (squat, tek bacak çalışmaları, Nordic hamstring).\n' +
      '2. Dizler bükülüyken izometrik dayanıklılık (duvar oturuşu, uzun tutuşlu split squat).\n' +
      '3. Reaktif kuvvet ve tekrarlı sıçrama dayanıklılığı (drop jump, 60–90 sn sıçrama serileri; İsviçre testinde 90 sn kutu sıçraması var).\n' +
      '4. Tek bacak denge ve iniş kontrolü.\n' +
      '5. Gövde kuvveti: öne ve arkaya dengeli, dönmeye karşı direnç.\n' +
      '6. Koordinasyon ve çeviklik (özellikle U12–U14).',
    yasNotlari:
      '• Kayak geç uzmanlaşılan bir branş: zirve performans kadınlarda ~26, erkeklerde ~28 yaş. Küçük yaşta çok yönlü gelişim öncelikli.\n' +
      '• U12 (≈9–11 yaş): koordinasyon, çeviklik, sıçrama becerisi, farklı sporlar; vücut ağırlığıyla kuvvet ve doğru teknik.\n' +
      '• U14 (12–13 yaş): temel kuvvet hareketlerinde (squat, kalça menteşe, tek bacak) teknik ve iniş mekaniği. Büyüme atağını izlemek için boyu 2–3 ayda bir ölç.\n' +
      '• Büyüme atağı (kızlarda ~12, erkeklerde ~13,5–14 yaş): sinir-kas kontrolü geçici olarak bozulabilir, diz ve bel şikâyetleri artar. Sıçrama hacmini ve yükü ayarla. Test sonuçlarını yaşın yanında olgunlaşmaya göre de yorumla; geç olgunlaşan çocuk geride görünebilir. İsviçre verilerinde her yaş grubunda göreli yaş etkisi var (yılın başında doğanlar öne çıkıyor).\n' +
      '• U16–U18 (14–17 yaş): maksimal ve eksantrik kuvvet, güç ve anaerobik dayanıklılık belirgin gelişir; dirençli antrenman yükü kademeli artırılır.\n' +
      '• U21: yetişkin programına geçiş; ağır eksantrik ve maksimal kuvvet çalışmaları.',
    kaynaklar: [
      { ad: 'Gorski T. ve ark. (2014) Genç İsviçreli alp kayakçılarının antropometrik ve fiziksel profili (2004–2011), Int J Sports Physiol Perform 9:108', url: 'https://boris.unibe.ch/62444' },
      { ad: 'Müller L. ve ark. (2017) Genç alp kayakçılarında fiziksel uygunluk, olgunlaşma ve sakatlık, Front Physiol 8:656', url: 'https://www.frontiersin.org/articles/10.3389/fphys.2017.00656/full' },
      { ad: 'Schoeb T. ve ark. (2022) ISPAInt: U16 kayakçılar için sakatlık önleme programı, Front Physiol 13:826212', url: 'https://www.frontiersin.org/articles/10.3389/fphys.2022.826212/full' },
      { ad: '13–15 yaş alp kayakçılarında dize bağlı aşırı kullanım şikâyetleri ve MR bulguları (108 sporcu)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7264838' },
      { ad: 'Alp kayak yarışında sakatlıklar: epidemiyoloji, mekanizmalar ve önleme (derleme)', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6537318' },
      { ad: 'Steidl-Müller L. ve ark. (2021) 10–18 yaş kayakçılarda gövde fleksiyon/ekstansiyon kuvvet oranı referansları', url: 'https://link.springer.com/article/10.1007/s42978-021-00114-4' },
      { ad: 'Swiss-Ski Power Test (2024) test tanımı', url: 'https://swiss-ski.ch/fileadmin/user_upload/www.swiss-ski.ch/landingpages/power_test/2024_Testbeschreibung_Swiss-Ski_Power-Test_SkiAlpin_DE.pdf' },
      { ad: 'Turnbull J. ve ark. (2009) Alp disiplini kayağın fizyolojisi, Scand J Med Sci Sports', url: 'https://research.bond.edu.au/en/publications/physiology-of-alpine-skiing/' },
      { ad: 'Hydren J. ve ark. (2013) Alp disiplini kayak yarışı için kuvvet ve kondisyon, Strength Cond J', url: 'https://www.bisp-surf.de/Record/PU201304003003' },
    ],
  },
  {
    ad: 'Basketbol',
    anaKaslar: 'Kalça, ön ve arka uyluk, baldır, gövde, omuz',
    kasCalismaSekli: 'Tekrarlı sıçrama-iniş, ani hızlanma-yavaşlama ve yön değişimi; yüksek eksantrik yük.',
    enerjiSistemleri: 'Aralıklı: kısa yüksek şiddetli eforlar (fosfojen, glikolitik) ve aralarda aerobik toparlanma.',
    sikSakatliklar: 'Ayak bileği burkulması, diz (patellar tendinopati, ön çapraz bağ), parmak',
    oncelikliTestler: ['CMJ (cm)', 'Drop jump RSI', '10 m sürat (sn)', '505 çeviklik (sn)', 'T-test (sn)', 'Yo-Yo IR1 (m)'],
    sezonYapisi: 'Sonbahar-bahar lig sezonu; yaz hazırlık; sezon içi haftada 1–2 kuvvet bakımı.',
    oncelikler: 'Sıçrama ve reaktif kuvvet, yavaşlama ve yön değişimi, iniş tekniği, tekrarlı sprint kapasitesi, ayak bileği denge.',
    yasNotlari: '',
    kaynaklar: [
      { ad: 'Stojanović E. ve ark. (2018) Basketbol maçlarında aktivite ve fizyolojik yanıtlar, Sports Med 48:111', url: 'https://pubmed.ncbi.nlm.nih.gov/29039018/' },
    ],
  },
  {
    ad: 'Futbol',
    anaKaslar: 'Arka uyluk, kalça, ön uyluk, kasık (adduktor), baldır, gövde',
    kasCalismaSekli: 'Sprint, hızlanma-yavaşlama, yön değişimi, şut ve ikili mücadele; arka uyluğa yüksek eksantrik yük.',
    enerjiSistemleri: 'Maç boyunca aerobik ağırlıklı, belirleyici anlar yüksek şiddetli sprintler (tekrarlı sprint kapasitesi).',
    sikSakatliklar: 'Hamstring zorlanması, kasık, ayak bileği burkulması, diz bağları',
    oncelikliTestler: ['10 m sürat (sn)', '30 m sürat (sn)', 'CMJ (cm)', '505 çeviklik (sn)', 'Yo-Yo IR1 (m)'],
    sezonYapisi: 'Uzun sezon; yaz hazırlık; maç gününe göre (MD) haftalık planlama.',
    oncelikler: 'Sprint ve hızlanma, eksantrik arka uyluk (Nordic), kasık kuvveti, yön değişimi, aerobik ve tekrarlı sprint kapasitesi, ısınmada sakatlık önleme (FIFA 11+).',
    yasNotlari: '',
    kaynaklar: [
      { ad: 'Soligard T. ve ark. (2008) Genç futbolcularda FIFA 11+ ısınma programı, BMJ 337:a2469', url: 'https://www.sciencedaily.com/releases/2008/12/081209221703.htm' },
      { ad: 'Askling C. ve ark. (2013) Akut hamstring sakatlıkları, Br J Sports Med 47:953', url: 'https://bjsm.bmj.com/content/47/15/953' },
    ],
  },
  {
    ad: 'Voleybol',
    anaKaslar: 'Kalça, ön uyluk, baldır, gövde, omuz ve kürek kemiği kasları',
    kasCalismaSekli: 'Tekrarlı dikey sıçrama (smaç, blok), iniş, baş üstü vuruş; kısa çevik hareketler.',
    enerjiSistemleri: 'Kısa yüksek şiddetli rallyeler (fosfojen ağırlıklı), aralarda toparlanma; aerobik kapasite set boyunca toparlanmayı destekler.',
    sikSakatliklar: 'Ayak bileği burkulması (blokta iniş), patellar tendinopati, omuz',
    oncelikliTestler: ['CMJ (cm)', 'Squat jump (cm)', 'Drop jump RSI', 'Bosco skoru (cm)', '505 çeviklik (sn)'],
    sezonYapisi: 'Sonbahar-bahar sezonu; sıçrama yükü haftalık takip edilmeli.',
    oncelikler: 'Dikey sıçrama ve reaktif kuvvet, iniş tekniği, tendon yük yönetimi, omuz bakım (rotator manşet, kürek kemiği), ayak bileği denge.',
    yasNotlari: '',
    kaynaklar: [
      { ad: 'Lidor R., Ziv G. (2010) Kadın voleybolcuların fiziksel ve fizyolojik özellikleri, J Strength Cond Res', url: 'https://www.scribd.com/document/470204247/lidor2010' },
      { ad: 'Cools A. ve ark. (2014) Kürek kemiği diskinezisinde rehabilitasyon, Br J Sports Med 48:692', url: 'https://pubmed.ncbi.nlm.nih.gov/23687006/' },
    ],
  },
  {
    ad: 'Tenis',
    anaKaslar: 'Kalça, bacaklar, gövde (rotasyon), omuz ve kürek kemiği kasları, ön kol',
    kasCalismaSekli: 'Kısa çok yönlü hızlanma-yavaşlama, gövde rotasyonu, baş üstü servis; asimetrik yük (vuruş kolu).',
    enerjiSistemleri: 'Puanlar kısa (çoğunlukla < 10 sn), maç uzun: fosfojen ağırlıklı eforlar ve güçlü aerobik toparlanma.',
    sikSakatliklar: 'Omuz, dirsek (tenisçi dirseği), bel, ayak bileği',
    oncelikliTestler: ['5 m sürat (sn)', '10 m sürat (sn)', '505 çeviklik (sn)', 'CMJ (cm)', 'Kavrama kuvveti (kg)'],
    sezonYapisi: 'Turnuva takvimine göre bloklar; turnuva haftalarında yük azaltılır.',
    oncelikler: 'İlk adım hızı ve yön değişimi, rotasyonel güç, omuz bakım (dış rotasyon, kürek kemiği), asimetri dengeleme, aerobik kapasite.',
    yasNotlari: '',
    kaynaklar: [
      { ad: 'Cools A. ve ark. (2008) Tenisçide iç sıkışma: rehabilitasyon önerileri, Br J Sports Med', url: 'https://oliverfinlay.com/assets/pdf/cools%20et%20al%20(2008)%20internal%20impingement%20in%20the%20tennis%20player%20-%20rehabilitation%20guidelines.pdf' },
    ],
  },
  {
    ad: 'Karting',
    anaKaslar: 'Boyun, gövde, omuz ve kollar, ön kol (kavrama), bacaklar (pedal)',
    kasCalismaSekli: 'Virajlarda yanal kuvvetlere karşı boyun ve gövdeyi izometrik sabitleme; direksiyonda tekrarlı kol ve kavrama kuvveti; titreşim.',
    enerjiSistemleri: 'Yarış boyunca yüksek kalp atımı (ısı ve stres dahil): aerobik dayanıklılık ve ısıya tolerans önemli.',
    sikSakatliklar: 'Kaburga ve gövde (koltuk teması), boyun, el-bilek ve ön kol aşırı kullanım',
    oncelikliTestler: ['Kavrama kuvveti (kg)', 'Denge (puan)', 'Yo-Yo IR1 (m)'],
    sezonYapisi: 'Yarış takvimine göre; yarış haftasında yük azaltma.',
    oncelikler: 'Boyun kuvveti (izometrik, dört yön), gövde dayanıklılığı, kavrama ve ön kol dayanıklılığı, aerobik kapasite, reaksiyon ve odak.',
    yasNotlari:
      'Çocuk (8–12): genel motor beceri, koordinasyon ve oyun temelli kondisyon; boyun için vücut ağırlığıyla hafif izometrik. Genç (13–15): teknik öncelikli kuvvet, kademeli boyun ve gövde. 16+: yapılandırılmış kuvvet ve dayanıklılık.',
    kaynaklar: [
      { ad: 'Karting özelinde araştırma sınırlı; içerik motor sporları genel bulguları ve koçluk deneyimine dayanır, kontrol edilmeli.', url: '' },
    ],
  },
  {
    ad: 'Cimnastik',
    anaKaslar: 'Omuz ve kürek kemiği, gövde, kalça, bilekler',
    kasCalismaSekli: 'Vücut ağırlığına göre yüksek göreceli kuvvet, izometrik tutuşlar, patlayıcı sıçrama-iniş, uç hareket açıklıkları.',
    enerjiSistemleri: 'Kısa yüksek şiddetli seriler (fosfojen, glikolitik).',
    sikSakatliklar: 'Bilek, bel (tekrarlı geriye bükülme), ayak bileği, omuz',
    oncelikliTestler: ['CMJ (cm)', 'Durarak uzun atlama (cm)', 'Otur-uzan (cm)', 'Denge (puan)'],
    sezonYapisi: 'Yarışma takvimine göre; çocuk gruplarında yıl boyu gelişim.',
    oncelikler: 'Göreceli kuvvet, gövde kontrolü, esneklik ile kuvvet dengesi, iniş tekniği; çocuklarda büyüme dönemlerinde yük takibi.',
    yasNotlari: 'Çocuk gruplarında oyun temelli, beceri ve koordinasyon öncelikli; büyüme atağı döneminde (ani boy uzaması) tekrarlı bel bükülmesi ve iniş yükü azaltılır.',
    kaynaklar: [{ ad: 'Kaynak eklenmeli.', url: '' }],
  },
];
