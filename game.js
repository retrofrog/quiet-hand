/* Inti Quiet Hand: simpanan, catatan Toby, latar cerita, ketukan pemain, kamar asrama, dan buku catatan.
   Ceritanya ada di cerita1.js (Tahun Pertama), cerita2.js (Tahun Kedua), dan cerita3.js (Tahun Ketiga). Alurnya ada di alur.js. */
const SIM = 'quiet-hand-2', BARU = () => ({ v: 1, bab: 1, pilih: {}, catatan: [], berkas: {}, retak: {}, lv: {}, akhir: {}, tamat: 0, obrol: 0, radio: 0 });
let S = BARU(); try { const x = JSON.parse(localStorage.getItem(SIM)); if (x?.v === 1) { S = { ...BARU(), ...x }; if (x.segel && !S.lv.ujian) S.lv.ujian = { n: x.segel }; } } catch { /* penyimpanan dimatikan */ }
const simpan = () => { try { localStorage.setItem(SIM, JSON.stringify(S)); } catch { /* penyimpanan dimatikan */ } };
const mode = t => { $('#mode').textContent = t; };
const jumlahSegel = () => Object.values(S.lv).reduce((a, l) => a + (l.n || 0), 0);
function toast(t) { const q = el('div', '', 'toast'); q.textContent = t; app.append(q); setTimeout(() => q.remove(), 2600); }
/* Catatan Toby. Setiap hal punya kunci (k), supaya pilihan yang diulang menggantikan catatan lamanya. h berarti pilihan itu hangat. */
const URUT = ['kambing', 'roti', 'ujian', 'lelang', 'marcus', 'tangga', 'mata', 'bendera', 'claire', 'mahkota', 'minta', 'tanya', 'maaf'];
function catat(k, t, h = 0, senyap) { const c = { k, t, h: h ? 1 : 0 }, i = S.catatan.findIndex(x => x.k === k); if (i >= 0) S.catatan[i] = c; else S.catatan.push(c); simpan(); if (!senyap) { toast('Seseorang mencatat ini.'); bunyi(240, .3, .06, 'sine'); } }
const daftarCatatan = () => S.catatan.filter(c => URUT.includes(c.k)).sort((a, b) => URUT.indexOf(a.k) - URUT.indexOf(b.k));
const hangat = () => S.catatan.filter(c => c.h).length;
function berkas(n, t) { const b = S.berkas[n] ||= []; if (!b.includes(t)) { b.push(t); simpan(); } }
function kartuBab(a, b, c = '') { return new Promise(r => { const d = tombol(`<small>${a}</small><b>${b}</b>${c ? `<small>${c}</small>` : ''}<i>Ketuk untuk melanjutkan</i>`, 'babak', () => { tutup.hidden = true; r(); }); tutup.className = 'bab'; tutup.replaceChildren(d); tutup.hidden = false; }); }
const titikHtml = p => `<span class="titikmini">${p.map(g => `<u>${'<i></i>'.repeat(g)}</u>`).join('')}</span>`;
const KAMUS = [[POLA.sana, 'Kamu di sana?'], [POLA.sini, 'Aku di sini.'], [POLA.jangan, 'Jangan.']];
const kamusHtml = () => `<div class="kamus">${KAMUS.map(([p, a]) => `<div>${titikHtml(p)}${a}</div>`).join('')}</div>`;
terjemah = p => S.tamat ? KAMUS.find(k => k[0].join() === p.join())?.[1] : '';
/* Menunggu satu ketukan atau satu tombol ketika layar penutup sedang terbuka. */
const ketukTutup = () => new Promise(r => { const f = e => { if (e.type === 'keydown' && ![' ', 'Enter', 'ArrowRight'].includes(e.key)) return; tutup.removeEventListener('click', f); removeEventListener('keydown', f); bunyi(620, .04, .04); r(); }; setTimeout(() => { tutup.addEventListener('click', f); addEventListener('keydown', f); }, 260); });

/* ---------- latar ---------- */
PEMBUAT.putih = async () => { const d = dunia(await lukis(Latar.putih), Object.assign(kotak('nomor'), { textContent: '04' }), await lapis('layar', Latar.layar), await lapis('pintu', Latar.pintu), beri('titik'), tombol('', 'dinding', null)); for (const i of ['#layar', '#pintu']) d.querySelector(i).style.opacity = 0; d.querySelector('.dinding').setAttribute('aria-label', 'Dinding kanan'); return d; };
PEMBUAT.kamar = async () => { const [jw] = await jauhSiap(), d = dunia(salin(jw), await lukis(Latar.kamar), await lapis('roti', Latar.roti), beri('titik'), tombol('', 'dinding', null)); d.querySelector('#roti').style.opacity = 0; d.querySelector('.dinding').setAttribute('aria-label', 'Dinding di samping ranjang Toby'); return d; };
PEMBUAT.gerbang = async () => { const [jw] = await jauhSiap(), d = dunia(salin(jw), await lukis(Latar.gerbang), await lapis('antre', Latar.antre), await lapis('mobil', Latar.mobil), await lapis('pintumobil', Latar.pintuMobil), await lapis('truk', Latar.truk), await lapis('direktur', Latar.direktur), await lapis('jeruji', Latar.jeruji), beri('titik')); for (const c of [d.children[1], d.querySelector('#antre')]) c.classList.add('tepi'); return d; };
PEMBUAT.aula = async () => { const [jw] = await jauhSiap(), d = dunia(salin(jw), await lukis(Latar.aula), beri('titik')); d.insertBefore(await lapis('mejasidang', Latar.mejaSidang), d.querySelector('#sorot')); return d; };
/* Memasang satu latar cerita, mengosongkannya, lalu menaruh tokoh. orang: { Nama: x } atau { Nama: [x, ekspresi] }. */
async function adegan(set, orang = {}, kelas = 'cerita', y = 900, s = 1.5) {
  await pakaiSet(set); $('#orang').replaceChildren(); $('#sorot').replaceChildren(); $('#ucapan').replaceChildren(); sembunyiPola(); hasil.hidden = true; aksi.replaceChildren();
  for (const [n, v] of Object.entries(orang)) { const [x, e] = [].concat(v); await taruh(n, x, y, s); sosok[n].el.classList.remove('balik'); if (e) wajah(n, e); }
  app.className = kelas; kamera(); tulis('');
}
const kamar = (orang, kelas = 'cerita gelap') => adegan('kamar', orang, kelas).then(() => { $('#roti').style.opacity = 0; });
const aula = (orang, kelas = 'cerita') => adegan('aula', orang, kelas, 900, 1.3);
/* Gerbang: tampak menentukan benda di luar gerbang yang terlihat. Kalau truk ada, mobil putih mundur ke belakangnya. */
async function gerbang(orang, kelas = 'cerita gelap', tampak = {}) {
  await adegan('gerbang', orang, kelas, 1010, 1.3); const t = { mobil: 1, jeruji: 1, ...tampak };
  for (const i of ['mobil', 'pintumobil', 'truk', 'direktur', 'jeruji', 'antre']) $('#' + i).style.opacity = t[i] ? 1 : 0;
  for (const i of ['mobil', 'pintumobil']) $('#' + i).style.transform = t.truk ? 'translate(-46px, -44px) scale(.6)' : ''; $('#truk').style.transform = 'translate(26px, 0)'; $('#direktur').style.transform = '';
}
const tampakkan = (id, v = 1) => { $('#' + id).style.opacity = v; };
/* Seorang tokoh berjalan ke gerbang dan mengecil, seperti menjauh. */
async function keGerbang(n, ms = 1700) { const o = sosok[n]; pose(n, o.p, 'jalan'); o.s = .74; letak(n, 500, 900, ms); for (let t = 0; t < ms; t += 300) setTimeout(() => bunyi(95, .05, .06, 'sine'), t); await jeda(ms); pose(n, o.p); }
async function dariGerbang(n, x, ms = 1700) { await taruh(n, 500, 900, .74); await jeda(60); const o = sosok[n]; pose(n, '', 'jalan'); o.s = 1.3; letak(n, x, 1010, ms); await jeda(ms); pose(n); }
/* Adegan di gedung sekolah memakai panggung level, tanpa memulai levelnya. */
async function kelas(id = 'ujian', k = 'cerita tenang') { absen.clear(); if (S.bab >= 7) absen.add('Marcus'); await pasangLevel(id); app.className = k; kamera(); tulis(''); aksi.replaceChildren(); }
const langkah = async (n, ...ke) => { for (const k of ke) await jalan(n, k, sesi); };

/* ---------- ketukan pemain ---------- */
function contoh(t, p) { const k = $('#teks'); k.className = 'hati contoh'; k.replaceChildren(Object.assign(el('span'), { textContent: t }), el('span', titikHtml(p))); }
async function mintaKetuk(p, petunjuk) {
  const area = $('.dinding'); let gagal = 0;
  for (; ;) {
    contoh(petunjuk, p); if (gagal >= 2) aksi.replaceChildren(tombol('Ketukkan untukku', 'lain', () => { ketukPola(p); akhiriDengar?.(p); }));
    const g = await dengar(area); aksi.replaceChildren(); if (g.join() === p.join()) { bunyi(660, .18, .07); return gagal; }
    gagal++; bunyi(150, .2, .08, 'sawtooth'); tulis(gagal > 1 ? 'Ketukanmu belum tepat. Ketuk dengan cepat untuk satu kelompok, lalu beri jeda sebentar.' : 'Ketukanmu belum tepat. Coba sekali lagi.', true); await jeda(1400);
  }
}
/* Pemain mengetuk setiap tokoh untuk membaca catatan Noah tentang mereka. */
function bacaOrang(nama, catatan, petunjuk) {
  return new Promise(r => { const S0 = $('#sorot'), sudah = new Set(); tulis(petunjuk, true);
    for (const n of nama) { const o = sosok[n], t = 168 * o.s, b = tombol('<i>?</i>', 'baca', () => { b.replaceChildren(); S0.querySelectorAll('.baca').forEach(q => q.classList.toggle('aktif', q === b)); getar(10); bunyi(440, .06, .08); kartu(n, catatan[n]); berkas(n, catatan[n]); sudah.add(n); if (sudah.size === nama.length) { aksi.replaceChildren(tombol('Tutup berkas', 'utama', () => { aksi.replaceChildren(); S0.replaceChildren(); r(); })); } }); b.style.cssText = `left:${o.x - 50}px;top:${o.y - t - 50}px;height:${t}px`; b.setAttribute('aria-label', `Baca ${n}`); S0.append(b); } });
}
/* Hasil sebuah level masuk ke simpanan: segel terbaik, orang yang retak, dan catatan Toby. */
function terapkan(id, H) {
  const n = H.segel.reduce((a, b) => a + b, 0), l = S.lv[id] ||= { n: 0 }; l.n = Math.max(l.n, n); l.ids = H.ids; l.buta = H.R.buta ? 1 : 0; l.korban = H.R.korban.length; l.jejak = H.R.jejak;
  l.retak = H.R.retak || []; const semua = Object.values(S.lv); if (semua.every(x => x.retak)) { S.retak = {}; for (const v of semua) for (const x of v.retak) S.retak[x] = (S.retak[x] || 0) + 1; } else for (const x of l.retak) S.retak[x] = (S.retak[x] || 0) + 1; catat(id, H.R.catatan, H.R.hangat, true); simpan(); return n;
}

/* ---------- kamar asrama: tempat bebas di antara chapter ---------- */
const OBROLAN = {
  3: [[['Toby', 'Kambing bisa mengenali wajah orang. Ayahku yang mengatakannya. Dia dokter hewan.', 'senang']], 'Ayahnya peternak, pembuat roti, dan sekarang dokter hewan.'],
  4: [[['Toby', 'Aku bertahan dua puluh empat jam tanpa berbicara! Bibiku tidak akan percaya.', 'senang'], ['Toby', 'Tadi kamu tertawa. Aku melihatnya. Lamanya dua detik, bukan?', 'senang']], 'Aku tidak menjawab.'],
  5: [[['Toby', 'Aku masih memikirkan kertas kosong itu. Kalau boleh diisi apa saja, aku akan menggambar kambing.', 'senang']], 'Hampir tidak ada yang mendengarkan aturan terakhir itu. Ternyata, Toby mendengarkannya.'],
  6: [[['Toby', 'Tadi kamu melewati teka-teki itu begitu saja. Itu bagus. Teka-teki membuat orang lupa makan.', 'senang']], 'Jarinya mengetuk pegangan tangga tepat ketika aku membaca baris keempat. Itu pasti kebetulan.'],
  8: [[['Toby', 'Bangku Marcus masih kosong. Kemarin aku menaruh rotiku di sana. Aku tahu itu bodoh.', 'sedih']], 'Aku tidak mengatakan apa-apa. Aku juga tidak memindahkan roti itu.'],
  9: [[['Toby', 'Aku tidak akan menjual apa pun lagi, kecuali kalau kamu yang menyuruhku.', 'sedih']], 'Dia mengatakannya seperti lelucon. Matanya tidak ikut tertawa.'],
  10: [[['Toby', 'Sekarang semua orang tahu bahwa kamu pintar. Bagaimana rasanya?', 'senang'], ['Noah', 'Rasanya berisik.'], ['Toby', 'Selamat datang di duniaku.', 'senang']], 'Malam itu aku tidur nyenyak lagi.'],
};
const LAIN = ['Kalau gugup, aku banyak berbicara. Kalau tidak gugup, aku juga banyak berbicara.', 'Ranjangku harus menempel ke dinding. Jangan tanya mengapa. Aku sendiri tidak tahu.', 'Selamat tidur, Noah. Kalau kamu bermimpi tentang kambing, sampaikan salamku.'];
function hub() {
  return new Promise(async selesai => {
    await kamar({ Noah: 250, Toby: 790 }, 'cerita tenang gelap'); mode('Kamar 12');
    const S0 = $('#sorot'), area = $('.dinding'), petunjuk = () => tulis('Ketuk benda di kamar. Ketuk ranjangku untuk tidur.', true); let hidup = true, sibuk = false, obrol = 0; petunjuk();
    const kerja = f => async () => { if (sibuk || !hidup) return; sibuk = true; S0.classList.add('sibuk'); await f(); kamera(); sibuk = false; S0.classList.remove('sibuk'); if (hidup) petunjuk(); };
    const cincin = (label, x, y, a, b, f) => { const c = tombol('', 'sorot', f); c.style.cssText = `left:${x - a}px;top:${y - b}px;width:${a * 2}px;height:${b * 2}px`; c.setAttribute('aria-label', label); S0.append(c); };
    cincin('Radio', 506, 774, 46, 42, kerja(async () => { [392, 494, 440, 523, 494].forEach((f, i) => bunyi(f, .5, .05, 'sine', i * .35)); if (!S.radio++) await bicara('Toby', 'Tolong jangan dimatikan. Aku tidak bisa tidur kalau terlalu sepi.', 'sedih'); else await narasi('Radio itu memutar lagu lama. Toby ikut bersenandung dengan nada sumbang.'); simpan(); }));
    cincin('Buku catatan', 384, 786, 38, 30, () => { if (!sibuk) bukaBuku(); });
    cincin('Ranjang', 215, 814, 124, 44, () => { if (sibuk) return; hidup = false; akhiriDengar?.([]); S0.replaceChildren(); selesai(); });
    const bT = tombol('<i>?</i>', 'baca', kerja(async () => { bT.replaceChildren(); const o = OBROLAN[S.bab]; if (o && !obrol) { for (const b of o[0]) await bicara(...b); await pikir(o[1]); } else await bicara('Toby', LAIN[(S.obrol++) % LAIN.length], 'senang'); obrol++; wajah('Toby'); simpan(); })); bT.style.cssText = 'left:725px;top:580px;width:130px;height:300px'; bT.setAttribute('aria-label', 'Toby'); S0.append(bT);
    (async () => { while (hidup) { const g = await dengar(area, { sunyi: 1100 }); if (!hidup || !g?.length) continue; await kerja(async () => { const k = g.join();
      if (k === '1,2,1') { tulis(''); await jeda(1300); await pola([2], ' ', .05); sembunyiPola(); [392, 494, 440].forEach((f, i) => bunyi(f, .5, .09, 'sine', i * .3)); await pikir('Hanya ada dua ketukan, lalu berhenti. Di seberang kamar, radio Toby tiba-tiba mengeras.', 'Pasti pipa air.'); if (!S.pilih.tanya) { S.pilih.tanya = 1; catat('tanya', 'Dia pernah mengetuk dinding lebih dahulu: "Kamu di sana?" Dia masih ingat.', 1); } }
      else if (k === '2,2') await pikir('Jariku bergerak sebelum aku sadar. Ketukannya terlalu pelan untuk didengar siapa pun. Aku memastikannya.');
      else await pikir('Tidak terjadi apa-apa. Ini hanya dinding.'); })(); } })();
    const ketuk = () => setTimeout(async () => { if (!hidup) return; if (!sibuk && tutup.hidden) { await pola(POLA.sana, '', .04); sembunyiPola(); } ketuk(); }, 15000); ketuk();
  });
}

/* ---------- buku catatan: segel, berkas murid, arsip, dan akhir cerita ---------- */
const ARSIP = [
  [1, 'Berkas 04. Subjek masuk pada umur lima tahun dan mendapat nilai tertinggi di semua ujian. Catatan pengawas: subjek tidak pernah menangis, bahkan pada minggu pertama.'],
  [2, 'Daftar tamu hari peragaan: tiga yayasan pendidikan, dua kementerian, dan seorang pria berjam tangan emas yang tidak menyebutkan namanya.'],
  [3, 'Catatan pengawas, tahun keenam. Subjek 04 dan 07 mendapat nilai yang hampir sama pada hari yang sama, berulang kali. Kemungkinan bahwa itu kebetulan sangat kecil. Penyelidikan ditunda.'],
  [5, 'Berkas 07. Subjek mendapat nilai tertinggi kedua. Catatan pengawas: subjek sering duduk menempel ke dinding sebelah kiri. Alasannya belum diketahui.'],
  [6, 'Memo Direktur. Angkatan kedua tidak diberi nomor. Nomor membuat seorang anak merasa menjadi seseorang.'],
  [8, 'Memo Direktur. Ujian terakhir tidak dirancang untuk mencari anak yang paling pintar. Ujian itu mencari anak yang tidak ragu mengorbankan apa pun.'],
  [9, 'Berkas 07, lanjutan. Sesudah ujian terakhir, subjek tidak dibawa pergi. Subjek dipindahkan ke program suara, dan dia belajar berbicara dari siaran radio.', 1],
  [11, 'Memo terakhir Direktur. Mahakarya tidak boleh memiliki apa pun. Beri dia seorang sahabat, lalu ambil sahabat itu. Sesudah itu, tidak ada lagi yang bisa melukainya.', 1],
];
const AKHIR = { sel: 'Dua Sel Kosong', tukar: 'Bertukar Tempat', gerbang: 'Gerbang', mahakarya: 'Mahakarya' };
const NAMA_LEVEL = { ujian: 'Ujian Diam', lelang: 'Lelang', bendera: 'Bendera', mahkota: 'Mahkota' };
function bukaBuku() {
  /* Kalau dibuka dari layar judul atau layar akhir cerita, layar itu dikembalikan saat buku ditutup. */
  const lama = !tutup.hidden && tutup.className !== 'buku' && { c: tutup.className, k: [...tutup.childNodes] };
  const h = el('div', '<h2>Buku catatan</h2>', 'halaman'), nama = Object.keys(S.berkas), n = jumlahSegel(), lv = Object.keys(NAMA_LEVEL).filter(id => S.lv[id]);
  if (lv.length) { h.append(el('h3', `Segel: ${n} dari 12`)); for (const id of lv) { const b = el('div', `<b>${NAMA_LEVEL[id]}</b>`, 'barislevel'), k = S.lv[id].n; b.append(capSegel([k > 0, k > 1, k > 2])); h.append(b); } }
  h.append(el('h3', 'Berkas murid')); if (!nama.length) h.append(el('p', 'Belum ada berkas. Ketuk orang untuk membaca sifat mereka.'));
  for (const x of nama) { const m = el('div', '', 'murid'), p = el('p'), r = S.retak[x] || 0; p.append(Object.assign(el('b'), { textContent: x === 'Hale' ? 'Bu Hale ' : x + ' ' }), ...(r ? [Object.assign(el('em'), { textContent: r > 1 ? 'Retak' : 'Mulai retak' })] : []), el('br'), S.berkas[x].join(' ')); m.append(bulat(x, 52), p); h.append(m); }
  if (Object.values(S.retak).some(Boolean)) h.append(el('p', 'Orang yang terlalu sering dimanfaatkan akan berubah.', 'kecil'));
  h.append(el('h3', 'Arsip Ruang Sunyi')); for (const [perlu, t, akhir] of ARSIP) { const buka = n >= perlu && (!akhir || S.tamat); h.append(el('div', buka ? t : akhir && n >= perlu ? 'Terkunci. Selesaikan ceritanya lebih dahulu.' : `Terkunci. Kumpulkan ${perlu} segel.`, `arsip ${buka ? '' : 'kunci'}`)); }
  h.append(el('h3', 'Bahasa ketukan'), el('div', kamusHtml())); if (S.tamat) h.append(el('p', 'Sekarang setiap ketukan yang kamu dengar akan diberi arti.', 'kecil'));
  if (S.tamat) { h.append(el('h3', `Akhir cerita: ${Object.keys(S.akhir).length} dari 4`)); for (const id in AKHIR) h.append(el('div', S.akhir[id] ? AKHIR[id] : 'Belum kamu lihat.', `arsip ${S.akhir[id] ? '' : 'kunci'}`)); h.append(el('h3', 'Daftar Toby')); for (const c of daftarCatatan()) h.append(el('p', c.t, c.h ? 'tulis' : '')); }
  else if (S.catatan.length) h.append(el('p', `Seseorang sudah mencatat ${S.catatan.length} hal tentangmu.`, 'tulis'));
  const b = el('div', '', 'baris'); b.append(tombol('Tutup', 'utama', () => { if (lama) { tutup.className = lama.c; tutup.replaceChildren(...lama.k); tutup.scrollTop = 0; } else tutup.hidden = true; }), tombol('Menu utama', 'lain', () => location.reload())); h.append(b);
  tutup.className = 'buku'; tutup.replaceChildren(h); tutup.hidden = false; tutup.scrollTop = 0;
}
$('#buku').onclick = () => { if (tutup.hidden || tutup.className.startsWith('awal')) bukaBuku(); };
$('#cepat').onclick = () => { laju = laju === 1 ? 2 : laju === 2 ? 4 : 1; $('#cepat').textContent = `${laju}x`; };
$('#suara').onclick = () => { nyala = !nyala; $('#suara').classList.toggle('senyap', !nyala); };
