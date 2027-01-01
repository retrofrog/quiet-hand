/* node alat/uji.js : mencoba SEMUA kombinasi pilihan, lalu memeriksa alur, keadilan, dan bahasa. */
const fs = require('fs'), path = require('path'), N = require('../naskah.js');
let gagal = 0; const lihat = new Set(), cek = (b, t) => { if (b) return; gagal++; if (!lihat.has(t) && lihat.size < 30) { lihat.add(t); console.log('GAGAL:', t); } };
const acak = s => () => (s = (s * 16807) % 2147483647) / 2147483647, ORANG = ['Noah', 'Bu Hale', 'Crane', ...N.LAWAN, ...N.KAWAN], LATAR = ['kota', 'kelas', 'danau', 'kemah', 'kemah1', 'hutan', 'pos', 'pospagi', 'api', 'lomba', 'fajar'], teks = new Set(), T = t => teks.add(t);
(async () => {
  const n = {}; let pilihan = 0, langkah = 0, total = 0;
  for (let k = 0; k < 2048; k++) {
    const r = acak(k * 31 + 7), G = N.baru(r); let i = 0, j = 0, tahu = '';
    const ui = {
      simpan: async g => cek(JSON.stringify(JSON.parse(JSON.stringify(g))) === JSON.stringify(g), 'simpanan berubah'),
      adegan: async (l, t, s) => { cek(LATAR.includes(l), 'latar ' + l); cek(!s || ORANG.includes(s), 'tokoh ' + s); cek(!/undefined|NaN|\[object|null|\n\n/.test(t.trim()), 'teks rusak: ' + t); t.trim().split('\n').forEach(b => { j++; T(b.trim()); cek(b.length < 175, 'kalimat terlalu panjang: ' + b); const m = b.match(/^([A-Z]\w+(?: [A-Z]\w+)?)(?:\[(\w+)\])?: /); if (m) { cek(ORANG.includes(m[1]), 'pembicara ' + b); cek(!m[2] || ['senang', 'sedih', 'marah', 'kaget'].includes(m[2]), 'ekspresi ' + b); } }); },
      efek: async a => a.forEach(t => { cek(t, 'efek kosong'); T(t); if (/^Kelas Satu (mengira|tahu)/.test(t)) tahu = t.split(' ').pop(); }), petunjuk: async (a, b) => { T(a); T(b); }, hasil: async b => b.forEach(x => T(x[0])), kilas: async a => a.forEach(x => T(x.t)), akhir: async (id, a) => { T(a.judul); T(a.petunjuk); },
      hub: async (g, a) => { cek(a.length === 3 - g.slot, 'jumlah kartu'); return a[Math.floor(r() * a.length)]; },
      pilih: async p => { cek(p.length === 2, 'harus dua pilihan'); p.forEach(x => { T(x.t); T(x.b); }); pilihan++; return p[(k >> i++) & 1].id; },
      tebak: async g => cek(N.LAWAN.every(x => g.tanda[x]) && g.catatan.length === 4, 'keempat nama harus tercoret'),
    };
    await N.jalankan(ui, G); cek(i === 11, 'jumlah pilihan ' + i); langkah += j; total++; n[G.akhir] = (n[G.akhir] || 0) + 1; const h = N.hitung(G); cek((tahu === 'Ivy') === h.aman, 'kabar tentang ketua tidak cocok dengan hasil');
    const tulus = h.tulus === 7, semua = tulus && G.lomba && h.aman && G.tebakan === N.KETUA && !G.kanan; cek((G.akhir === 'limapuluh') === (semua && G.curiga < N.BATAS), 'syarat akhir terbaik');
  }
  console.log(`${total} kombinasi, 11 pilihan dan sekitar ${Math.round(langkah / total)} baris per permainan.`); console.log('Akhir cerita:', Object.entries(n).map(([k, v]) => `${k} ${(v / total * 100).toFixed(1)}%`).join(', ')); cek(Object.keys(n).length === 4, 'akhir cerita tidak lengkap');
  const buruk = /\b(nggak|gak|ga|tak|cuma|gimana|kasih|bikin|aja|udah|banget|kayak|mikir|jualan|bilang|ngobrol|gue|lo|nih|tuh|dong|sih|deh|kok|lho|tapi|ngerti|pengen|bareng|kalo|abis|resiko|praktek|analisa|merubah|terlanjur|Damar|Sekar|Jojo|Tama|Wulan|Arsen|Livia|Bima|Merrowe|Nadin|Ratri|Adiwidya)\b/, B = t => buruk.test(t.replace(/terima kasih/gi, '')) || /[\u2013\u2014]/.test(t);
  for (const t of teks) cek(!B(t), 'bahasa: ' + t);
  for (const f of ['naskah.js', 'game.js', 'suara.js', 'tokoh.js', 'latar.js', 'index.html', 'README.md']) { const t = fs.readFileSync(path.join(__dirname, '..', f), 'utf8'); cek(!/[\u2013\u2014]/.test(t), 'tanda pisah panjang: ' + f); if (/game|html|README/.test(f)) t.split('\n').forEach(b => cek(!B(b.replace(/<[^>]*>/g, ' ')), f + ': ' + b.slice(0, 120))); }
  console.log(`${teks.size} teks diperiksa.`, gagal ? `${gagal} kegagalan.` : 'Semua uji lulus.'); process.exit(gagal ? 1 : 0);
})();
