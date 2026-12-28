// Dünya / uluslararası normlar. Değerlendirme: kişinin test günündeki yaşı ve cinsiyetine göre.
// Kaynaklar (yalnızca açık erişimli tablolardan aktarıldı):
//  FITBACK – Ortega FB, Leskošek B, Blagus R ve ark. European fitness landscape for children and adolescents: updated
//            reference values, fitness maps and country rankings based on nearly 8 million test results from 34 countries
//            gathered by the FitBack network. Br J Sports Med 2023;57:299–310. 6–18 yaş; ALPHA bataryası testleri.
//            (Durarak uzun atlama, kavrama kuvveti = iki elin en iyilerinin ortalaması, 20 m mekik = tamamlanan kademe)
//  EUROFIT – Tomkinson GR ve ark. European normative values for physical fitness in children and adolescents
//            aged 9–17 years (2 779 165 Eurofit performansı, 30 ülke). Br J Sports Med 2018;52:1445–56.
//  ABD     – ABD okul nüfusu fitness normları (President's Challenge / NSPFS), 6–17 yaş; ExRx Youth Fitness Norms.
//  DMT     – Deutscher Motorik-Test 6-18 (Bös ve ark.), fotoselli 20 m sprint normları, FoSS Karlsruhe 2014.
//  (Genç tenisçi ortalamaları Aralık 2026'da kaldırıldı: sporcu ortalaması, genel norm değil.)
import { BEEP_TEST } from './tanimlar.js';

export const KAYNAKLAR = {
  dmt: { kisa: 'Alman motorik test normu (DMT 6-18)', uzun: 'Deutscher Motorik-Test 6-18, fotoselli 20 m sprint normları – Bös ve ark., Karlsruhe Teknoloji Enstitüsü (FoSS) 2014; 6–18 yaş' },
  fitback: { kisa: 'Avrupa normu (FitBack 2023)', uzun: 'Ortega ve ark., Br J Sports Med 2023 – 34 Avrupa ülkesi, yaklaşık 8 milyon ölçüm, 6–18 yaş (ALPHA test bataryası)' },
  eurofit: { kisa: 'Avrupa normu (Eurofit)', uzun: 'Tomkinson ve ark., Br J Sports Med 2018 – 30 Avrupa ülkesi, yaklaşık 2,8 milyon ölçüm, 9–17 yaş' },
  abd: { kisa: 'ABD okul normu', uzun: 'ABD okul nüfusu fitness normları (President\'s Challenge), 6–17 yaş' },  elit: { kisa: 'Elit genç sporcu (Almanya)', uzun: 'Lesinski ve ark., PLOS ONE 2020 – Alman elit spor okullarında haftada en az 10 saat antrenman yapan 12–15 yaş sporcular (CMJ eller belde, T-test)' },
};

// Yüzdelik tabloları: yaş → [P20, P40, P50, P60, P80] (Eurofit) ya da [P5, P25, P50, P75, P95] (ABD)
const P_EUROFIT = [20, 40, 50, 60, 80];
const P_FITBACK = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95];
// DMT 6-18 (Deutscher Motorik-Test) 20 m sprint, fotoselle ölçüm normları: Bös, Schlenker, Roth, Seidel, FoSS Karlsruhe 2014
// (Motorischer Test NRW). Z değeri 80/90/95/100/105/110/120 → yüzdelik 2/16/31/50/69/84/98. 17 ve 18 yaş aynı sütun.
// Kurulum: duruş startı, çizgi fotoselin 1 m gerisinde, fotosel 60 cm yükseklikte. Süre: düşük olan iyi.
const P_DMT = [2, 16, 31, 50, 69, 84, 98];
const DMT = {
  '20 m sürat (sn)': {
    E: { 6: [5.23, 4.76, 4.52, 4.3, 4.06, 3.85, 3.41], 7: [5.1, 4.64, 4.41, 4.19, 3.97, 3.75, 3.33], 8: [4.97, 4.52, 4.3, 4.08, 3.87, 3.66, 3.24], 9: [4.64, 4.3, 4.13, 3.96, 3.8, 3.63, 3.31], 10: [4.51, 4.18, 4.02, 3.86, 3.7, 3.54, 3.23], 11: [4.39, 4.07, 3.91, 3.76, 3.61, 3.46, 3.14], 12: [4.27, 3.95, 3.8, 3.64, 3.5, 3.34, 3.02], 13: [4.14, 3.84, 3.69, 3.54, 3.4, 3.24, 2.93], 14: [4.02, 3.72, 3.59, 3.44, 3.3, 3.15, 2.84], 15: [3.88, 3.61, 3.47, 3.33, 3.19, 3.04, 2.74], 16: [3.76, 3.5, 3.36, 3.23, 3.08, 2.94, 2.65], 17: [3.64, 3.39, 3.25, 3.12, 2.98, 2.84, 2.56], 18: [3.64, 3.39, 3.25, 3.12, 2.98, 2.84, 2.56] },
    K: { 6: [5.54, 5.04, 4.79, 4.54, 4.3, 4.05, 3.59], 7: [5.34, 4.86, 4.62, 4.38, 4.15, 3.92, 3.48], 8: [5.16, 4.69, 4.45, 4.23, 4.0, 3.78, 3.35], 9: [4.77, 4.41, 4.24, 4.06, 3.89, 3.72, 3.4], 10: [4.59, 4.25, 4.08, 3.91, 3.75, 3.59, 3.26], 11: [4.42, 4.09, 3.93, 3.77, 3.62, 3.45, 3.13], 12: [4.24, 3.93, 3.78, 3.63, 3.49, 3.34, 3.03], 13: [4.08, 3.79, 3.65, 3.51, 3.37, 3.22, 2.91], 14: [4.06, 3.77, 3.63, 3.49, 3.35, 3.2, 2.89], 15: [4.06, 3.77, 3.63, 3.49, 3.35, 3.2, 2.89], 16: [4.06, 3.77, 3.63, 3.49, 3.35, 3.2, 2.89], 17: [4.06, 3.77, 3.63, 3.49, 3.35, 3.2, 2.89], 18: [4.06, 3.77, 3.63, 3.49, 3.35, 3.2, 2.89] },
  },
};


// FitBack 2023: yaş → [P5, P10, P20, P30, P40, P50, P60, P70, P80, P90, P95] (6–18 yaş)
const FITBACK = {
  'Durarak uzun atlama (cm)': {
    E: { 6: [69.3, 77.8, 87.4, 94.1, 99.6, 104.6, 109.6, 114.9, 121.1, 129.7, 137.0], 7: [78.2, 87.0, 96.9, 103.8, 109.5, 114.7, 119.9, 125.5, 131.9, 141.1, 148.8], 8: [86.9, 95.9, 106.1, 113.2, 119.1, 124.6, 130.0, 135.7, 142.5, 152.1, 160.2], 9: [94.7, 103.9, 114.4, 121.7, 127.8, 133.4, 139.0, 145.0, 152.0, 162.0, 170.5], 10: [101.1, 110.7, 121.5, 129.1, 135.3, 141.1, 146.9, 153.1, 160.4, 170.7, 179.6], 11: [107.5, 117.6, 129.0, 136.9, 143.5, 149.5, 155.6, 162.0, 169.7, 180.5, 189.8], 12: [115.1, 125.9, 138.1, 146.4, 153.4, 159.8, 166.2, 173.0, 181.1, 192.5, 202.4], 13: [125.0, 136.8, 150.0, 159.0, 166.5, 173.3, 180.1, 187.4, 196.0, 208.2, 218.7], 14: [135.4, 148.0, 162.1, 171.7, 179.6, 186.9, 194.0, 201.7, 210.7, 223.4, 234.4], 15: [143.6, 156.9, 171.5, 181.4, 189.6, 197.0, 204.4, 212.2, 221.4, 234.4, 245.5], 16: [149.1, 162.8, 177.7, 187.7, 195.9, 203.4, 210.8, 218.6, 227.8, 240.7, 251.8], 17: [153.4, 167.2, 182.2, 192.2, 200.4, 207.8, 215.1, 222.8, 231.8, 244.5, 255.4], 18: [157.1, 170.9, 185.8, 195.6, 203.7, 210.9, 218.0, 225.6, 234.4, 246.8, 257.4] },
    K: { 6: [63.3, 71.1, 80.2, 86.5, 91.9, 96.8, 101.6, 106.9, 113.0, 121.5, 128.8], 7: [71.1, 79.0, 88.3, 94.8, 100.3, 105.5, 110.6, 116.0, 122.5, 131.6, 139.3], 8: [79.1, 87.2, 96.7, 103.4, 109.0, 114.3, 119.5, 125.2, 131.9, 141.4, 149.6], 9: [87.0, 95.1, 104.8, 111.6, 117.3, 122.7, 128.1, 134.0, 140.9, 150.8, 159.2], 10: [93.8, 102.3, 112.2, 119.2, 125.2, 130.8, 136.4, 142.5, 149.7, 160.0, 168.9], 11: [100.6, 109.6, 120.1, 127.6, 133.9, 139.9, 145.8, 152.3, 159.9, 170.9, 180.4], 12: [106.2, 115.7, 126.9, 134.8, 141.6, 147.8, 154.1, 161.0, 169.1, 180.7, 190.7], 13: [110.1, 120.1, 131.9, 140.2, 147.2, 153.7, 160.3, 167.4, 175.8, 187.9, 198.3], 14: [112.0, 122.3, 134.4, 142.9, 150.1, 156.8, 163.5, 170.8, 179.4, 191.6, 202.2], 15: [112.0, 122.5, 134.8, 143.3, 150.5, 157.2, 163.9, 171.2, 179.7, 191.8, 202.3], 16: [111.4, 121.9, 134.2, 142.7, 149.8, 156.5, 163.1, 170.2, 178.6, 190.5, 200.7], 17: [111.8, 122.4, 134.7, 143.1, 150.3, 156.8, 163.3, 170.3, 178.6, 190.3, 200.3], 18: [113.3, 124.0, 136.2, 144.6, 151.6, 158.1, 164.6, 171.5, 179.6, 191.0, 200.8] },
  },
  'Kavrama kuvveti (kg)': {
    E: { 6: [6.4, 7.1, 8.0, 8.7, 9.2, 9.8, 10.3, 11.0, 11.7, 13.0, 14.1], 7: [7.3, 8.3, 9.4, 10.2, 10.9, 11.5, 12.2, 13.0, 13.9, 15.4, 16.8], 8: [8.5, 9.6, 10.9, 11.9, 12.7, 13.5, 14.3, 15.3, 16.4, 18.2, 19.9], 9: [9.5, 10.8, 12.4, 13.5, 14.5, 15.4, 16.4, 17.5, 18.8, 20.9, 22.8], 10: [10.7, 12.1, 13.9, 15.2, 16.3, 17.4, 18.5, 19.7, 21.3, 23.6, 25.8], 11: [12.2, 13.9, 15.9, 17.4, 18.7, 20.0, 21.2, 22.7, 24.4, 27.1, 29.6], 12: [14.1, 16.1, 18.5, 20.3, 21.8, 23.3, 24.8, 26.5, 28.5, 31.7, 34.6], 13: [16.9, 19.3, 22.2, 24.4, 26.2, 28.0, 29.8, 31.8, 34.3, 38.0, 41.4], 14: [20.3, 23.2, 26.7, 29.2, 31.4, 33.5, 35.6, 37.9, 40.8, 45.1, 49.0], 15: [23.8, 27.0, 30.9, 33.6, 36.0, 38.3, 40.6, 43.2, 46.3, 50.9, 55.0], 16: [26.7, 30.1, 34.1, 37.0, 39.5, 41.9, 44.3, 46.9, 50.1, 54.8, 58.9], 17: [29.1, 32.6, 36.7, 39.7, 42.2, 44.6, 47.0, 49.7, 52.9, 57.5, 61.6], 18: [31.2, 34.8, 39.0, 42.0, 44.5, 46.9, 49.4, 52.0, 55.2, 59.7, 63.7] },
    K: { 6: [5.6, 6.3, 7.2, 7.8, 8.3, 8.8, 9.3, 9.9, 10.7, 11.8, 12.9], 7: [6.4, 7.3, 8.4, 9.1, 9.7, 10.4, 11.0, 11.7, 12.6, 13.9, 15.3], 8: [7.4, 8.5, 9.8, 10.7, 11.4, 12.2, 13.0, 13.8, 14.9, 16.6, 18.1], 9: [8.4, 9.7, 11.3, 12.3, 13.3, 14.1, 15.1, 16.1, 17.3, 19.3, 21.1], 10: [9.7, 11.3, 13.0, 14.3, 15.3, 16.3, 17.4, 18.5, 20.0, 22.2, 24.3], 11: [11.6, 13.3, 15.3, 16.8, 18.0, 19.1, 20.3, 21.6, 23.2, 25.7, 28.1], 12: [13.6, 15.5, 17.8, 19.3, 20.7, 21.9, 23.2, 24.6, 26.4, 29.1, 31.6], 13: [15.5, 17.7, 20.0, 21.7, 23.1, 24.5, 25.8, 27.3, 29.2, 32.0, 34.7], 14: [17.1, 19.3, 21.8, 23.5, 25.0, 26.4, 27.8, 29.3, 31.2, 34.1, 36.9], 15: [18.0, 20.2, 22.8, 24.6, 26.0, 27.4, 28.8, 30.4, 32.3, 35.2, 38.0], 16: [18.4, 20.8, 23.4, 25.1, 26.6, 28.0, 29.4, 31.0, 32.9, 35.8, 38.6], 17: [18.9, 21.3, 23.9, 25.7, 27.2, 28.6, 30.0, 31.5, 33.4, 36.3, 39.1], 18: [19.6, 22.0, 24.6, 26.4, 27.9, 29.2, 30.6, 32.2, 34.1, 37.0, 39.7] },
  },
  [BEEP_TEST]: {
    E: { 6: [0.8, 0.9, 1.2, 1.4, 1.7, 2.0, 2.4, 2.9, 3.4, 4.2, 5.0], 7: [0.9, 1.1, 1.4, 1.7, 2.1, 2.5, 2.9, 3.4, 4.0, 4.9, 5.7], 8: [1.0, 1.2, 1.7, 2.1, 2.5, 3.0, 3.5, 4.1, 4.8, 5.8, 6.7], 9: [1.1, 1.5, 2.0, 2.6, 3.1, 3.6, 4.2, 4.9, 5.7, 6.8, 7.7], 10: [1.3, 1.7, 2.4, 3.0, 3.6, 4.2, 4.8, 5.5, 6.4, 7.5, 8.5], 11: [1.4, 2.0, 2.7, 3.4, 4.0, 4.6, 5.3, 6.0, 6.8, 8.0, 9.0], 12: [1.6, 2.2, 3.1, 3.8, 4.4, 5.0, 5.7, 6.4, 7.3, 8.5, 9.4], 13: [1.9, 2.6, 3.5, 4.2, 4.9, 5.5, 6.2, 7.0, 7.8, 9.0, 9.9], 14: [2.2, 2.9, 3.9, 4.7, 5.4, 6.1, 6.8, 7.5, 8.4, 9.6, 10.5], 15: [2.4, 3.2, 4.3, 5.1, 5.8, 6.5, 7.2, 7.9, 8.8, 10.0, 11.0], 16: [2.5, 3.4, 4.4, 5.2, 6.0, 6.7, 7.3, 8.1, 8.9, 10.1, 11.1], 17: [2.5, 3.4, 4.5, 5.3, 6.0, 6.6, 7.3, 8.0, 8.8, 10.0, 10.9], 18: [2.5, 3.3, 4.4, 5.2, 5.9, 6.5, 7.2, 7.8, 8.6, 9.7, 10.6] },
    K: { 6: [0.8, 0.9, 1.1, 1.4, 1.6, 1.8, 2.1, 2.4, 2.8, 3.4, 4.1], 7: [0.8, 1.0, 1.3, 1.5, 1.8, 2.1, 2.4, 2.7, 3.2, 3.9, 4.6], 8: [0.9, 1.1, 1.5, 1.8, 2.1, 2.4, 2.8, 3.2, 3.7, 4.5, 5.3], 9: [1.0, 1.3, 1.7, 2.1, 2.5, 2.9, 3.3, 3.7, 4.4, 5.3, 6.1], 10: [1.1, 1.4, 2.0, 2.4, 2.8, 3.3, 3.7, 4.3, 4.9, 5.9, 6.9], 11: [1.2, 1.6, 2.2, 2.7, 3.1, 3.6, 4.1, 4.6, 5.3, 6.4, 7.3], 12: [1.4, 1.8, 2.4, 2.9, 3.4, 3.8, 4.3, 4.9, 5.6, 6.6, 7.5], 13: [1.4, 1.9, 2.5, 3.0, 3.4, 3.9, 4.4, 4.9, 5.6, 6.6, 7.5], 14: [1.5, 1.9, 2.5, 3.0, 3.5, 3.9, 4.4, 5.0, 5.6, 6.6, 7.5], 15: [1.5, 1.9, 2.5, 3.0, 3.5, 3.9, 4.4, 5.0, 5.6, 6.6, 7.5], 16: [1.4, 1.9, 2.5, 3.0, 3.5, 3.9, 4.4, 4.9, 5.6, 6.6, 7.4], 17: [1.4, 1.9, 2.5, 3.0, 3.4, 3.8, 4.3, 4.8, 5.5, 6.4, 7.3], 18: [1.4, 1.8, 2.4, 2.9, 3.3, 3.8, 4.2, 4.7, 5.4, 6.3, 7.1] },
  },
};
const P_ABD = [5, 25, 50, 75, 95];
const P_ABD_SINAV = [10, 30, 50, 70, 90]; // şınav tablosu 10/30/50/70/90 derecelendirmesiyle verilir

// Eurofit (Tomkinson 2018): uzun atlama, kavrama ve 20 m mekik için FitBack 2023 kullanılıyor; burada yalnızca otur-uzan
const EUROFIT = {
  // Eurofit kutusunda ayak tabanı 15 cm'dir
  'Otur-uzan (cm)': {
    E: { 9: [10.7, 14.4, 16.0, 17.6, 21.4], 10: [10.8, 14.4, 16.1, 17.7, 21.5], 11: [10.8, 14.4, 16.1, 17.7, 21.5], 12: [10.8, 14.5, 16.1, 17.8, 21.7], 13: [11.1, 14.8, 16.5, 18.2, 22.2], 14: [12.1, 16.2, 18.0, 19.9, 24.2], 15: [13.7, 18.3, 20.3, 22.4, 27.2], 16: [14.6, 19.3, 21.4, 23.6, 28.6], 17: [15.5, 20.4, 22.6, 24.8, 30.0] },
    K: { 9: [13.1, 16.9, 18.6, 20.3, 24.2], 10: [13.7, 17.5, 19.2, 20.9, 24.8], 11: [14.5, 18.4, 20.1, 21.7, 25.6], 12: [15.8, 19.7, 21.4, 23.1, 27.1], 13: [17.3, 21.3, 23.1, 24.8, 28.9], 14: [18.6, 22.7, 24.5, 26.3, 30.4], 15: [19.5, 23.6, 25.4, 27.2, 31.3], 16: [20.0, 24.1, 25.9, 27.6, 31.8], 17: [20.3, 24.4, 26.1, 27.9, 32.1] },
  },
};

const ABD = {
  // President's Challenge curl-up: 1 dk, dizler bükülü (topuk–kalça ~30 cm), ayaklar partnerce tutulur,
  // kollar göğüste çapraz (eller karşı omuzlarda); dirsekler uyluklara değer, kürek kemikleri yere değer
  'Mekik (tekrar)': {
    E: { 6: [6, 15, 20, 26, 36], 7: [10, 19, 26, 33, 42], 8: [14, 25, 30, 37, 47], 9: [15, 26, 32, 38, 48], 10: [16, 27, 34, 40, 50], 11: [17, 29, 36, 41, 51], 12: [19, 31, 39, 46, 56], 13: [25, 35, 41, 48, 58], 14: [27, 36, 42, 49, 59], 15: [28, 38, 44, 50, 60], 16: [28, 38, 45, 51, 61], 17: [25, 38, 46, 52, 62] },
    K: { 6: [6, 14, 22, 28, 35], 7: [10, 20, 25, 31, 40], 8: [12, 22, 29, 35, 44], 9: [14, 23, 30, 36, 45], 10: [15, 25, 32, 39, 47], 11: [19, 28, 34, 40, 50], 12: [19, 30, 36, 41, 52], 13: [19, 30, 35, 41, 51], 14: [20, 30, 35, 42, 51], 15: [20, 30, 37, 43, 56], 16: [20, 30, 37, 43, 54], 17: [20, 31, 37, 44, 54] },
  },
  // Barfiks: yalnızca erkekler (kızlarda bükülü kol asılma kullanılır)
  'Barfiks (tekrar)': {
    E: { 10: [0, 0, 1, 3, 9], 11: [0, 0, 2, 4, 9], 12: [0, 0, 2, 4, 9], 13: [0, 1, 3, 5, 10], 14: [0, 2, 4, 7, 12], 15: [0, 3, 6, 9, 15], 16: [1, 4, 7, 10, 15], 17: [1, 4, 7, 10, 15] },
  },
  // ABD kutusu: ayak tabanı 23 cm
  'Otur-uzan (cm)': {
    E: { 6: [16, 22, 25, 29, 33], 7: [16, 22, 25, 29, 33], 8: [16, 22, 25, 29, 34] },
    K: { 6: [18, 23, 27, 30, 34], 7: [17, 24, 27, 31, 34], 8: [17, 23, 28, 31, 35] },
  },
};
const ABD_SINAV = {
  'Şınav (tekrar)': {
    E: { 6: [2, 4, 7, 7, 11], 7: [3, 5, 8, 11, 17], 8: [4, 7, 9, 13, 19], 9: [5, 8, 12, 15, 20], 10: [7, 11, 14, 18, 25], 11: [3, 10, 15, 23, 30], 12: [7, 13, 18, 25, 34], 13: [9, 16, 23, 30, 40], 14: [11, 18, 25, 32, 42], 15: [15, 25, 30, 35, 44], 16: [18, 27, 32, 37, 46], 17: [22, 30, 36, 45, 55] },
    K: { 6: [2, 4, 6, 7, 11], 7: [3, 5, 8, 11, 17], 8: [4, 7, 9, 13, 19], 9: [5, 8, 12, 15, 20], 10: [4, 9, 13, 17, 20], 11: [3, 8, 12, 16, 20], 12: [3, 7, 11, 15, 21], 13: [3, 6, 11, 15, 22], 14: [3, 6, 11, 15, 22], 15: [4, 9, 15, 17, 23], 16: [4, 10, 15, 18, 26], 17: [5, 12, 16, 19, 28] },
  },
};


// Léger 20 m mekik koşusunda kademe başına mekik sayısı
const MEKIK_SAYISI = [0, 7, 8, 8, 9, 9, 10, 10, 11, 11, 11, 12, 12, 13, 13, 13, 14, 14, 15, 15, 16, 16];
const beepDakika = (v) => {
  const L = Math.floor(v);
  const s = Math.round((v - L) * 100);
  return Math.max(0, L - 1) + s / (MEKIK_SAYISI[L] || 12);
};

// Kendi otur-uzan kutumuzda ayak tabanı 22 cm
const BIZIM_OTUR_UZAN_AYAK = 22;

export const SEVIYELER = ['Geliştirilmeli', 'Ortalamanın altında', 'Ortalama', 'Ortalamanın üstünde', 'Çok iyi'];
const yuzdelikSeviye = (p) => (p < 20 ? 0 : p < 40 ? 1 : p < 60 ? 2 : p < 80 ? 3 : 4);

// Test günündeki yaş (tam yıl)
export function testYasi(kisi, tarih) {
  if (kisi?.dogumTarihi) {
    const [y, m, g] = kisi.dogumTarihi.split('-').map(Number);
    const [ty, tm, tg] = tarih.split('-').map(Number);
    return ty - y - (tm < m || (tm === m && tg < g) ? 1 : 0);
  }
  if (kisi?.dogumYili) return Number(tarih.slice(0, 4)) - Number(kisi.dogumYili) - (Number(tarih.slice(5, 7)) < 7 ? 1 : 0);
  return null;
}

// Değeri yüzdelik noktalarına göre yerleştir (doğrusal ara değer)
function yuzdelikBul(deger, noktalar, yuzdelikler, dusukIyi) {
  const v = dusukIyi ? -deger : deger;
  const n = noktalar.map((x) => (dusukIyi ? -x : x));
  if (v <= n[0]) return { p: yuzdelikler[0], kenar: v < n[0] ? 'alt' : null };
  if (v >= n[n.length - 1]) return { p: yuzdelikler[yuzdelikler.length - 1], kenar: v > n[n.length - 1] ? 'ust' : null };
  for (let i = 1; i < n.length; i++) {
    if (v <= n[i]) {
      if (n[i] === n[i - 1]) return { p: yuzdelikler[i], kenar: null };
      const t = (v - n[i - 1]) / (n[i] - n[i - 1]);
      return { p: Math.round(yuzdelikler[i - 1] + t * (yuzdelikler[i] - yuzdelikler[i - 1])), kenar: null };
    }
  }
  return null;
}

export const normVarMi = (test) => !!(FITBACK[test] || DMT[test] || EUROFIT[test] || ABD[test] || ABD_SINAV[test]);

/**
 * Test sonucunu norma göre değerlendirir.
 * @returns {null | { kaynak, yas, seviye, seviyeNo, yuzdelik?, kenar?, ortalama, farkYuzde?, tur: 'yuzdelik'|'ortalama' }}
 */
export function normDegerlendir(test, deger, kisi, tarih) {
  if (deger == null || !kisi) return null;
  const cins = kisi.cinsiyet === 'K' || kisi.cinsiyet === 'E' ? kisi.cinsiyet : null;
  if (!cins) return null;
  const yas = testYasi(kisi, tarih);
  if (yas == null) return null;

  // Yüzdelik tabloları
  const adaylar = [
    [FITBACK[test], P_FITBACK, 'fitback'],
    [DMT[test], P_DMT, 'dmt'],
    [EUROFIT[test], P_EUROFIT, 'eurofit'],
    [ABD[test], P_ABD, 'abd'],
    [ABD_SINAV[test], P_ABD_SINAV, 'abd'],
  ];
  const dusukIyi = /\(sn\)/.test(test);
  for (const [tablo, yuzdelikler, kaynak] of adaylar) {
    const satir = tablo?.[cins]?.[yas];
    if (!satir) continue;
    let v = deger;
    if (test === BEEP_TEST) v = beepDakika(deger);
    if (test === 'Otur-uzan (cm)') v = deger - BIZIM_OTUR_UZAN_AYAK + (kaynak === 'eurofit' ? 15 : 23);
    const r = yuzdelikBul(v, satir, yuzdelikler, dusukIyi);
    if (!r) continue;
    const no = r.kenar === 'alt' ? 0 : yuzdelikSeviye(r.p);
    // Ortalama (P50), kendi ölçeğimizde gösterilir
    const i50 = yuzdelikler.indexOf(50);
    let ort = satir[i50];
    ort = dusukIyi ? Math.round(ort * 100) / 100 : Math.round(ort * 10) / 10;
    if (test === 'Otur-uzan (cm)') ort = Math.round((ort + BIZIM_OTUR_UZAN_AYAK - (kaynak === 'eurofit' ? 15 : 23)) * 10) / 10;
    if (test === BEEP_TEST) {
      // P50 dakikasını seviye/mekik sayısına çevir (8/5 → 8,05)
      const L = Math.floor(satir[i50]) + 1;
      ort = L + Math.round((satir[i50] - Math.floor(satir[i50])) * (MEKIK_SAYISI[L] || 12)) / 100;
    }
    return { tur: 'yuzdelik', kaynak, yas, yuzdelik: r.p, kenar: r.kenar, ustunde: r.p > 50, seviyeNo: no, seviye: SEVIYELER[no], ortalama: ort };
  }

  return null;
}

export function normMetni(n) {
  if (!n) return '';
  if (n.tur === 'yuzdelik') {
    const p = n.kenar === 'alt' ? `<${n.yuzdelik}` : n.kenar === 'ust' ? `${n.yuzdelik}+` : String(n.yuzdelik);
    return `${n.seviye} · yüzdelik dilim: ${p}`;
  }
  const f = Math.abs(n.farkYuzde).toLocaleString('tr-TR', { maximumFractionDigits: 1 });
  if (n.farkYuzde === 0) return `${n.seviye} · ortalamayla aynı`;
  const yon = n.sure ? (n.farkYuzde > 0 ? 'yavaş' : 'hızlı') : n.farkYuzde > 0 ? 'yüksek' : 'düşük';
  return `${n.seviye} · ortalamadan %${f} daha ${yon}`;
}

// ---------- Norm tablolarını göstermek için ----------
const dakikaBeep = (m) => {
  const L = Math.floor(m) + 1;
  const s = Math.round((m - Math.floor(m)) * (MEKIK_SAYISI[L] || 12));
  return s ? `${L}/${s}` : String(L);
};
// Tablo değerini bizim ölçeğimizde gösterilecek metne çevirir
function gosterimDegeri(test, kaynak, v) {
  if (test === BEEP_TEST) return dakikaBeep(v);
  if (test === 'Otur-uzan (cm)') v = v + BIZIM_OTUR_UZAN_AYAK - (kaynak === 'eurofit' ? 15 : 23);
  return (Math.round(v * 100) / 100).toLocaleString('tr-TR');
}

export const NORMLU_TESTLER = [...new Set([...Object.keys(FITBACK), ...Object.keys(EUROFIT), ...Object.keys(ABD), ...Object.keys(ABD_SINAV), ...Object.keys(DMT)])];

// Bir test için tüm norm tabloları: [{ kaynak, tur, basliklar, satirlar: { E: [[yas, [..]]], K: [...] } }]
export function normTablolari(test) {
  const l = [];
  for (const [tablo, yuzdelikler, kaynak] of [
    [FITBACK[test], P_FITBACK, 'fitback'],
    [DMT[test], P_DMT, 'dmt'],
    [EUROFIT[test], P_EUROFIT, 'eurofit'],
    [ABD[test], P_ABD, 'abd'],
    [ABD_SINAV[test], P_ABD_SINAV, 'abd'],
  ]) {
    if (!tablo) continue;
    const satirlar = {};
    for (const c of ['E', 'K']) {
      satirlar[c] = Object.entries(tablo[c] || {})
        .map(([yas, d]) => [Number(yas), d.map((v) => gosterimDegeri(test, kaynak, v))])
        .sort((a, b) => a[0] - b[0]);
    }
    l.push({ kaynak, tur: 'yuzdelik', basliklar: yuzdelikler.map((p) => `P${p}`), yuzdelikler, satirlar });
  }
  return l;
}

// ---------- Elit genç sporcu kıyası ----------
// Lesinski ve ark. 2020 (PLOS ONE 15:e0237423), Tablo 3: P50 (ortanca) değerleri, 12–15 yaş.
// CMJ: eller belde, 3 deneme, en iyisi (Optojump). Yalnızca ortanca kullanılır: raporda yüzdelik değil
// "elit ortalamanın %X'i" gösterilir (sporcuyu elitler arasında sıralamaz).
const ELIT = {
  'CMJ (cm)': { E: { 12: 24.8, 13: 27.4, 14: 28.5, 15: 34.4 }, K: { 12: 23.5, 13: 25.3, 14: 26.7, 15: 26.4 } },
  'T-test (sn)': { E: { 12: 11.86, 13: 10.93, 14: 10.71, 15: 9.99 }, K: { 12: 12.32, 13: 11.84, 14: 11.09, 15: 10.71 } },
};
export const elitVarMi = (test) => !!ELIT[test];
/** @returns {null | { yas, ortalama, oran, ustunde }} oran: elit ortalamanın yüzde kaçı (süre testlerinde ters) */
export function elitKiyas(test, deger, kisi, tarih) {
  const t = ELIT[test];
  if (!t || deger == null || !kisi) return null;
  const cins = kisi.cinsiyet === 'K' || kisi.cinsiyet === 'E' ? kisi.cinsiyet : null;
  const yas = cins ? testYasi(kisi, tarih) : null;
  const ort = yas != null ? t[cins]?.[yas] : null;
  if (!ort || !(Number(deger) > 0)) return null;
  const oran = /\(sn\)/.test(test) ? ort / Number(deger) : Number(deger) / ort;
  return { yas, ortalama: ort, oran: Math.round(oran * 100), ustunde: oran >= 1 };
}
export const elitMetni = (e) => (!e ? '' : e.ustunde ? 'Elit ortalamanın üzerinde' : `Elit ortalamaya ulaşma: %${e.oran}`);
