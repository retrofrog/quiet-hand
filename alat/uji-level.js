/* node alat/uji-level.js : memeriksa semua kombinasi pilihan di keempat level, beserta bahasa teksnya. */
const N = require('../rencana.js'); let gagal = 0;
const buruk = /\b(nggak|gak|tak|cuma|gimana|kasih|bikin|aja|udah|banget|kayak|mikir|bilang|ngobrol|nih|tuh|dong|sih|deh|kok|lho|tapi|kalo|barusan|terlanjur|duluan|mempercayai)\b|[\u2013\u2014]/;
const HARAP = { ujian: [6, 1], lelang: [7, 3], bendera: [7, 4], mahkota: [1, 0] };   // [jumlah cara menang, jumlah cara tiga segel]
for (const A of Object.values(N.ATURAN)) {
  const ids = Object.keys(A.UBAH), semua = [[]]; let menang = 0, tiga = 0; console.log(`\n== ${A.nama} ==`);
  for (let i = 0; i < ids.length; i++) { semua.push([ids[i]]); for (let j = i + 1; j < ids.length; j++) semua.push([ids[i], ids[j]]); }
  for (const p of semua) {
    const R = A.susun(p), P = N.hitungUmum(A, R.langkah), Q = N.hitungUmum(A, R.langkah, true), s = N.segelUmum(A, R), n = s.reduce((a, b) => a + b, 0), wP = A.menang(P), wQ = A.menang(Q); if (n) menang++; if (n === 3) tiga++;
    const teks = [...R.langkah.filter(x => /[nuUB]/.test(x[0])).map(x => /[nB]/.test(x[0]) ? x[1] : x[2]), ...R.jejak, ...R.korban, R.gagal, R.catatan, ...R.rantai.map(x => x[1])];
    const salah = [R.buta && !wQ && 'jalan buta harus menang di kenyataan', !R.buta && wP && !wQ && 'menang menjadi kalah', !R.buta && !wP && !R.gagal && 'kalah tanpa penjelasan', !R.buta && !wP && wQ && !A.kataMahal && 'ramalan kalah, kenyataan menang', R.rantai.length < 2 && 'rantai terlalu pendek', n > A.maks && 'segel melebihi batas', ...teks.filter(t => buruk.test(t)).map(t => 'bahasa: ' + t), ...R.langkah.filter(x => /[juUepq]/.test(x[0]) && !(x[1] in N.KELAS)).map(x => 'tokoh tidak dikenal: ' + x[1])].filter(Boolean);
    if (A.kataMahal) { const toby = N.berlaku(R.langkah).filter(x => /u/i.test(x[0]) && x[1] === 'Toby').length; if (toby < 1) salah.push('Toby tidak berbicara di ramalan'); if (Q[4] <= P[4]) salah.push('kenyataan tidak berbeda'); }
    if (salah.length) { gagal++; console.log('GAGAL', p.join('+'), salah); }
    console.log((p.join('+') || '(tanpa perubahan)').padEnd(18), (R.buta ? 'ramalan ?' : `ramalan ${P[4]}:${P[1]}`).padEnd(15), `nyata ${Q[4]}:${Q[1]}`.padEnd(13), n ? `menang, ${n} segel` : 'kalah');
  }
  for (const t of [...Object.values(A.SIFAT), ...Object.values(A.UBAH).flatMap(u => [u.nama, u.ket])]) if (buruk.test(t)) { gagal++; console.log('GAGAL bahasa:', t); }
  const [hm, ht] = HARAP[A.id]; if (menang !== hm || tiga !== ht) { gagal++; console.log(`GAGAL: ${A.nama} harus punya ${hm} cara menang dan ${ht} cara tiga segel, ada ${menang} dan ${tiga}`); }
}
console.log(gagal ? `\n${gagal} kegagalan.` : '\nSemua kombinasi lulus.'); process.exit(gagal ? 1 : 0);
