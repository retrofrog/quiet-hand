/* node alat/uji-coba.js : memeriksa semua kombinasi pilihan di level Ujian Diam. */
const N = require('../uji-coba/rencana.js'), ids = Object.keys(N.UBAH), semua = [[]]; let gagal = 0, tiga = 0;
for (let i = 0; i < ids.length; i++) { semua.push([ids[i]]); for (let j = i + 1; j < ids.length; j++) semua.push([ids[i], ids[j]]); }
const buruk = /\b(nggak|gak|tak|cuma|gimana|kasih|bikin|aja|udah|banget|kayak|mikir|bilang|ngobrol|nih|tuh|dong|sih|deh|kok|lho|tapi|kalo|soal|terlanjur)\b|[\u2013\u2014]/;
for (const p of semua) {
  const R = N.susun(p), A = N.hitung(R.langkah), B = N.hitung(R.langkah, true), s = N.segelDari(R), n = s.reduce((a, b) => a + b, 0); if (n === 3) tiga++;
  const toby = N.berlaku(R.langkah).filter(x => /u/i.test(x[0]) && x[1] === 'Toby').length, teks = [...R.langkah.filter(x => /[nuU]/.test(x[0])).map(x => x[0] === 'n' ? x[1] : x[2]), ...R.jejak, ...R.korban, R.gagal, R.catatan, ...R.rantai.map(x => x[1])];
  const salah = [toby < 1 && 'Toby tidak berbicara di ramalan', B[4] <= A[4] && 'kenyataan tidak berbeda', A[4] > A[1] && B[4] <= B[1] && 'menang menjadi kalah', R.rantai.length < 2 && 'rantai terlalu pendek', ...teks.filter(t => buruk.test(t)).map(t => 'bahasa: ' + t)].filter(Boolean);
  if (salah.length) { gagal++; console.log('GAGAL', p.join('+'), salah); }
  console.log((p.join('+') || '(tanpa perubahan)').padEnd(18), `ramalan ${A[4]}:${A[1]}`.padEnd(15), `nyata ${B[4]}:${B[1]}`.padEnd(13), A[4] > A[1] ? `menang, ${n} segel` : 'kalah');
}
for (const t of [...Object.values(N.SIFAT), ...Object.values(N.UBAH).flatMap(u => [u.nama, u.ket])]) if (buruk.test(t)) { gagal++; console.log('GAGAL bahasa:', t); }
if (tiga !== 1) { gagal++; console.log('GAGAL: harus ada tepat satu cara untuk tiga segel, ada', tiga); }
console.log(gagal ? `${gagal} kegagalan.` : 'Semua kombinasi lulus.'); process.exit(gagal ? 1 : 0);
