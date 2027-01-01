/* node alat/baca.js POLA : mencetak naskah sesuai urutan yang dilihat pemain.
   POLA berisi 11 angka, 0 untuk pilihan pertama dan 1 untuk pilihan kedua. Contoh: node alat/baca.js 00000000000 */
const N = require('../naskah.js'), pola = process.argv[2] || '00000000000', p = console.log; let i = 0, s = 7919; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
N.jalankan({
  simpan: async () => {}, adegan: async (l, t, o) => p(`\n[${l}, ${o || ''}]\n${t.trim()}`), efek: async a => a.length && p(`  >> ${a.join(' | ')}`), petunjuk: async (a, b) => p(`\n  PETUNJUK, ${a}: ${b}`),
  hub: async (G, a) => { p(`\n--- Hari ${G.hari}, ${N.WAKTU[G.hari][G.slot]} | kecurigaan ${G.curiga} | menemui ${a[0]} ---`); return a[0]; }, pilih: async o => { const k = +pola[i++] || 0; o.forEach((x, j) => p(`  ${j === k ? '=>' : '  '} ${x.t} / ${x.b}`)); return o[k].id; }, tebak: async G => p('\nCATATAN\n' + G.catatan.join('\n')),
  hasil: async (b, m) => p('\nHASIL\n' + b.map(x => `${x[0]}: ${x[1] ? 'menang' : 'kalah'}`).join('\n') + `\nMenang ${m} dari 3`), kilas: async a => p('\nYANG TIDAK DILIHAT SIAPA PUN\n' + a.map(x => `Hari ${x.h}: ${x.t}`).join('\n')), akhir: async (id, a) => p(`\nAKHIR CERITA: ${a.judul} (${a.petunjuk})`),
}, N.baru(r));
