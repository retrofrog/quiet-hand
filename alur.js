/* Alur utama: urutan chapter, layar judul, pilihan chapter, dan ulangan level. */
const BAB = { 1: bab1, 2: bab2, 3: bab3, 4: bab4, 5: bab5, 6: bab6, 7: bab7, 8: bab8, 9: bab9, 10: bab10, 11: bab11, 12: bab12, 13: bab13, 14: bab14 };
const JUDUL_BAB = ['', 'Pintu Putih', 'Nilai Tengah', 'Ujian Diam', 'Lelang', 'Teka-Teki', 'Bangku Kosong', 'Surat', 'Mata-Mata', 'Dua Serangan', 'Jebakan', 'Mahkota', 'Toby', 'Orang di Seberang Dinding', 'Daftar'];
const KAMAR_SESUDAH = new Set([2, 3, 4, 5, 7, 8, 9]);   /* sesudah chapter ini, pemain bebas di Kamar 12 sebelum tidur */
async function jalankan() { for (; ;) { const b = S.bab; await BAB[b](); if (b === 14) return; S.bab = b + 1; simpan(); if (KAMAR_SESUDAH.has(b)) await hub(); } }
function lembar(judul, isi) { const h = el('div', `<h2>${judul}</h2>`, 'halaman'); h.append(...isi, tombol('Kembali', 'lain', pembuka)); tutup.className = 'buku'; tutup.replaceChildren(h); tutup.hidden = false; tutup.scrollTop = 0; }
function pilihBab() { const d = el('div', '', 'daftarbab'); for (let i = 1; i <= 14; i++) d.append(tombol(`Chapter ${i}<span>${JUDUL_BAB[i]}</span>`, '', () => { S.bab = i; simpan(); tutup.hidden = true; jalankan(); })); lembar('Pilih Chapter', [el('p', 'Cerita akan berlanjut dari chapter yang kamu pilih. Pilihanmu yang baru menggantikan pilihan yang lama.', 'kecil'), d]); }
function ulangLevel() {
  const d = el('div', '', 'daftarbab');
  for (const id in NAMA_LEVEL) if (S.lv[id]) { const k = S.lv[id].n, b = tombol(`${NAMA_LEVEL[id]}<span>${k} dari 3 segel</span>`, '', async () => { tutup.hidden = true; absen.clear(); if (id === 'bendera' || id === 'mahkota') absen.add('Marcus'); const H = await Level.main(id, berkas), n = H.segel.reduce((a, c) => a + c, 0); S.lv[id].n = Math.max(S.lv[id].n, n); simpan(); pembuka(); }); d.append(b); }
  lembar('Ulangi level', [el('p', 'Kamu bisa mengejar segel yang belum kamu dapat. Cerita tidak berubah.', 'kecil'), d]);
}
function pembuka() {
  app.className = 'cerita'; mode(''); tulis(''); aksi.replaceChildren(); hasil.hidden = true; const lama = S.bab > 1 || S.catatan.length, d = el('div', '<h1>Quiet Hand</h1><p>Mereka menyebutku mahakarya. Aku hanya ingin menjadi murid biasa.</p>', 'judul'), b = el('div', '', 'baris');
  const mulai = e => { e.currentTarget.disabled = true; tutup.hidden = true; jalankan(); };
  if (lama) {
    b.append(tombol(S.tamat && S.bab === 14 ? 'Kembali ke sidang' : `Lanjutkan Chapter ${S.bab}`, 'utama', e => { if (S.tamat && S.bab === 14) { tutup.hidden = true; diam(bab14(true)); } else mulai(e); }));
    if (S.tamat) b.append(tombol('Pilih Chapter', 'lain', pilihBab)); if (Object.keys(S.lv).length) b.append(tombol('Ulangi level', 'lain', ulangLevel));
    b.append(tombol('Mulai dari awal', 'lain', e => { if (e.currentTarget.dataset.yakin) { S = BARU(); simpan(); mulai(e); } else { e.currentTarget.dataset.yakin = 1; e.currentTarget.textContent = 'Hapus progres?'; } }));
  } else b.append(tombol('Mulai', 'utama', mulai));
  if (jumlahSegel()) d.append(el('p', `Segel: ${jumlahSegel()} dari 12${S.tamat ? `. Akhir cerita: ${Object.keys(S.akhir).length} dari 4.` : ''}`, 'kecil'));
  kepala('Noah').then(([w]) => { const c = salin(w); c.style.cssText = ''; c.className = 'potretjudul'; d.prepend(c); });
  d.append(b); tutup.className = 'awal'; tutup.replaceChildren(d); tutup.hidden = false;
}
(() => {
  let a = 7; const acak = () => (a = (a * 16807) % 2147483647) / 2147483647, b = $('#bintang'), D = Math.min(devicePixelRatio || 1, 2), W = b.width = Math.round(innerWidth * D), H = b.height = Math.round(innerHeight * D), g = b.getContext('2d');
  for (let i = 0; i < 110; i++) { g.globalAlpha = .2 + acak() * .6; g.fillStyle = '#fff'; g.beginPath(); g.arc(acak() * W, acak() * H * .6, (.5 + acak()) * D, 0, 7); g.fill(); }
  ukurLayar(); tajam = Math.min(2.2, Math.max(1.1, skala * 1.9 * D)); pembuka();
  /* latar disiapkan di belakang layar, mulai dari yang paling cepat diperlukan */
  (async () => { for (const id of S.bab === 1 ? ['putih', 'sekolah', 'kamar', 'aula', 'gerbang'] : ['sekolah', 'kamar', 'aula', 'gerbang', 'putih']) await siapSet(id).catch(e => console.error(e)); })();
})();
