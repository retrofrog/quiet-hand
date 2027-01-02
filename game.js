/* Alur Quiet Hand: judul, simpanan, Bab 1 sampai 3, kamar asrama, dan buku catatan. */
const SIM = 'quiet-hand-2', BARU = () => ({ v: 1, bab: 1, pilih: {}, catatan: [], berkas: {}, retak: {}, segel: 0, obrol: 0, radio: 0 });
let S = BARU(); try { const x = JSON.parse(localStorage.getItem(SIM)); if (x?.v === 1) S = x; } catch { /* penyimpanan dimatikan */ }
const simpan = () => { try { localStorage.setItem(SIM, JSON.stringify(S)); } catch { /* penyimpanan dimatikan */ } };
const mode = t => { $('#mode').textContent = t; };
function toast(t) { const q = el('div', '', 'toast'); q.textContent = t; app.append(q); setTimeout(() => q.remove(), 2600); }
function catat(t) { S.catatan.push({ bab: S.bab, t }); simpan(); toast('Seseorang mencatat ini.'); bunyi(240, .3, .06, 'sine'); }
function berkas(n, t) { const b = S.berkas[n] ||= []; if (!b.includes(t)) { b.push(t); simpan(); } }
function kartuBab(a, b) { return new Promise(r => { const d = tombol(`<small>${a}</small><b>${b}</b><i>Ketuk untuk melanjutkan</i>`, 'babak', () => { tutup.hidden = true; r(); }); tutup.className = 'bab'; tutup.replaceChildren(d); tutup.hidden = false; }); }
const titikHtml = p => `<span class="titikmini">${p.map(g => `<u>${'<i></i>'.repeat(g)}</u>`).join('')}</span>`;
const KAMUS = [[POLA.sana, 'Kamu di sana?'], [POLA.sini, 'Aku di sini.'], [POLA.jangan, 'Jangan.']];
const kamusHtml = () => `<div class="kamus">${KAMUS.map(([p, a]) => `<div>${titikHtml(p)}${a}</div>`).join('')}</div>`;

/* ---------- latar ---------- */
PEMBUAT.putih = async () => { const d = dunia(await lukis(Latar.putih), Object.assign(kotak('nomor'), { textContent: '04' }), await lapis('layar', Latar.layar), await lapis('pintu', Latar.pintu), beri('titik'), tombol('', 'dinding', null)); for (const i of ['#layar', '#pintu']) d.querySelector(i).style.opacity = 0; d.querySelector('.dinding').setAttribute('aria-label', 'Dinding kanan'); return d; };
PEMBUAT.kamar = async () => { const [jw] = await jauhSiap(), d = dunia(salin(jw), await lukis(Latar.kamar), await lapis('roti', Latar.roti), beri('titik'), tombol('', 'dinding', null)); d.querySelector('#roti').style.opacity = 0; d.querySelector('.dinding').setAttribute('aria-label', 'Dinding di samping ranjang Toby'); return d; };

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

/* ---------- Bab 1: Pintu Putih ---------- */
async function bab1() {
  await pakaiSet('putih'); app.className = 'cerita putih'; mode('Bab 1: Pintu Putih'); kamera(700, 600, 1.3); tulis(''); await kartuBab('Bab 1', 'Pintu Putih');
  const D = $('#dunia');
  await narasi('Dindingnya putih. Lantainya putih. Lampunya tidak pernah padam.', 'Kami menyebutnya Ruang Sunyi. Di sini, berbicara itu dilarang.', 'Kami tidak punya nama. Aku Empat.', 'Setiap bulan kami diuji. Setiap bulan, anak dengan nilai terendah dibawa pergi.', 'Pada tahun ketiga, aku mendengar sesuatu dari balik dinding kanan.');
  tulis(''); await pola(POLA.sana); await pikir('Seseorang di sel sebelah mengetuk dengan satu jari. Ketukannya sangat pelan, di bawah batas mikrofon.');
  tulis(''); await pola(POLA.sana); await mintaKetuk(POLA.sini, 'Jawab dia. Ketuk dinding kanan dua kali, beri jeda, lalu dua kali lagi.');
  tulis(''); await jeda(500); await pola(POLA.sini); await pola(POLA.sana); sembunyiPola();
  await narasi('Kami memerlukan empat bulan untuk menyusun bahasa. Awalnya hanya ada tiga kalimat.');
  await new Promise(r => { tutup.className = 'buku'; tutup.replaceChildren(el('div', `<h2>Bahasa ketukan</h2>${kamusHtml()}<p>Kamu bisa melihat daftar ini lagi di buku catatan.</p>`, 'halaman')); tutup.firstChild.append(tombol('Mengerti', 'utama', () => { tutup.hidden = true; r(); })); tutup.hidden = false; });
  tulis(''); await pola(POLA.sana, 'Kamu di sana?'); await mintaKetuk(POLA.sini, 'Jawab: "Aku di sini."'); sembunyiPola();
  await narasi('Suatu malam, terdengar langkah kaki di lorong.'); for (let i = 0; i < 6; i++) bunyi(70, .1, .16, 'sine', i * .42);
  tulis(''); await pola(POLA.jangan, 'Jangan.'); tulis('Jangan mengetuk sampai langkah itu lewat.', true);
  const nekat = await dengar($('.dinding'), { batas: 3600, sunyi: 250 }); sembunyiPola();
  if (nekat) { S.pilih.nekat = 1; await narasi('Lampu di sudut berkedip merah. Hari itu aku tidak diberi makan.', 'Sejak itu, aku selalu berhenti ketika dia mengetuk "Jangan".'); } else await narasi('Langkah kaki itu menjauh. Anak di sel sebelah baru saja menyelamatkanku.');
  await narasi('Namanya Tujuh. Aku tidak pernah melihat wajahnya, karena di luar sel kami semua memakai penutup muka.', 'Bahasa kami terus bertambah. Kami membicarakan hal-hal yang hanya pernah kami lihat di kartu ujian: hujan, laut, kambing.');
  await pikir('Suatu malam aku mengetuk: "Aku ingin tahu rasa roti yang masih hangat."');
  await narasi('Selama enam tahun, setiap malam, ada satu orang di dunia ini yang menungguku mengetuk.', 'Lalu, yang tersisa tinggal kami berdua.');
  D.querySelector('#layar').style.opacity = 1; bunyi(880, .3, .06, 'sine');
  await narasi('Ujian terakhir berlangsung selama satu menit. Ada satu pertanyaan di layar selku, dan pertanyaan yang sama di layar Tujuh.', 'Hanya satu dari kami yang akan keluar.');
  tulis(''); await pola([2, 1, 3, 1, 2]); await narasi('Tujuh mengetuk sesuatu dengan cepat.'); await mintaKetuk(POLA.sini, 'Jawab dia.'); sembunyiPola(); S.pilih.janji = 1;
  await narasi('Lalu, aku menjawab pertanyaan di layar.', 'Tujuh salah menjawab.'); D.querySelector('#layar').style.opacity = 0; D.querySelector('#pintu').style.opacity = 1; gaduh(.5, .25, 300);
  await narasi('Pintuku terbuka. Tidak ada yang bisa kulakukan untuknya.');
  const area = $('.dinding'), diamkan = () => tulis('Tanganku tidak mau bergerak.', true); area.addEventListener('pointerdown', diamkan); let ulang = true; (async () => { while (ulang) { await pola(POLA.sana, 'Kamu di sana?'); await jeda(500); } })();
  await narasi('Dari balik dinding, Tujuh masih mengetuk.'); await pikir('Aku tidak mengetuk balik.'); ulang = false; area.removeEventListener('pointerdown', diamkan); await jeda(300); sembunyiPola();
  kamera(260, 690, 1.6); await narasi('Direktur menungguku di lorong. Itulah pertama kalinya seseorang berbicara kepadaku tanpa memberi perintah.');
  await bicaraPolos('Direktur', 'Kami memerlukan sembilan tahun dan dua puluh empat anak untuk mendapat satu hasil yang sempurna.');
  await narasi('Dia meletakkan tangan di bahuku. Aku menghitung: empat detik. Itu cukup lama untuk tampak hangat, dan cukup singkat untuk tidak berarti apa-apa.');
  await bicaraPolos('Direktur', 'Kamu adalah mahakarya kami, Empat.'); await pikir('Aku tidak merasakan apa-apa. Menurut catatan mereka, itulah yang membuatku sempurna.');
}

/* ---------- Bab 2: Nilai Tengah ---------- */
const CATATAN_NOAH = {
  Claire: 'Dia pemimpin yang tidak tahan melihat kesalahan, terutama kesalahannya sendiri. Dorong dia dengan rasa bersalah.',
  Marcus: 'Tinjunya cepat, dan hatinya lebih cepat lagi. Dorong dia dengan rasa setia.',
  Ivy: 'Dia pendiam dan suka menggambar kamar-kamar kosong. Dia melihat terlalu banyak. Jaga jarak darinya.',
  Toby: 'Dia badut kelas. Dia tidak berbahaya.',
};
function bacaOrang(nama, catatan, petunjuk) {
  return new Promise(r => { const S0 = $('#sorot'), sudah = new Set(); tulis(petunjuk, true);
    for (const n of nama) { const [x, k] = MULAI[n], b = tombol('<i>?</i>', 'baca', () => { b.replaceChildren(); S0.querySelectorAll('.baca').forEach(q => q.classList.toggle('aktif', q === b)); getar(10); bunyi(440, .06, .08); kartu(n, catatan[n]); berkas(n, catatan[n]); sudah.add(n); if (sudah.size === nama.length) { aksi.replaceChildren(tombol('Tutup berkas', 'utama', () => { aksi.replaceChildren(); S0.replaceChildren(); r(); })); } }); b.style.cssText = `left:${x - 50}px;top:${LANTAI[k] - 240}px`; b.setAttribute('aria-label', `Baca ${n}`); S0.append(b); } });
}
async function bab2() {
  await kartuBab('Tahun Pertama', 'Bersembunyi'); mode('Bab 2: Nilai Tengah'); app.className = 'cerita'; tulis('');
  await pakaiSet('sekolah'); await isiKelas(); reset(0); angkat('Noah');
  await narasi('Lima bulan kemudian, Direktur membawaku ke kota untuk diperlihatkan kepada para pembeli. Aku melarikan diri di lampu merah.', 'Tujuanku Akademi Wexley. Temboknya tinggi, dan selama tiga tahun muridnya tidak boleh keluar, menelepon, atau dikunjungi.', 'Siapa pun yang lulus mendapat identitas baru. Sesudah itu, Ruang Sunyi akan kehilangan aku untuk selamanya.', 'Hanya ada satu bahaya. Murid yang dikeluarkan akan diantar sampai ke gerbang, dan di luar gerbang itu ada mobil putih yang tidak pernah pergi.');
  await pikir('Rencanaku sederhana. Jangan menang, jangan kalah, jangan diingat siapa pun.');
  await narasi('Di formulir pendaftaran, aku menulis nama yang kulihat di truk roti pagi itu: Noah.', 'Nilai ujian masukku tepat lima puluh. Aku ditempatkan di Kelas Empat, kelas terbawah.');
  await pakaiSet('kamar'); $('#roti').style.opacity = 0; await taruh('Toby', 610, 900, 1.5); await taruh('Noah', 110, 900, 1.5); kamera();
  await narasi('Teman sekamarku sedang berbicara ketika aku membuka pintu. Tidak ada orang lain di sana. Mungkin dia berbicara kepada lemari.'); await melangkah('Noah', 330);
  await bicara('Toby', 'Akhirnya! Aku Toby. Aku sudah memilih ranjang yang menempel ke dinding, tetapi kita bisa berunding.', 'senang'); await bicara('Toby', 'Kamu suka kambing? Ayahku beternak kambing.', 'senang');
  S.pilih.kambing = await pilihDua([{ id: 'dingin', t: '"Noah."', b: 'Nama saja sudah cukup. Tidak ada yang mengingat orang pendiam.' }, { id: 'hangat', t: '"Noah. Aku belum pernah melihat kambing."', b: 'Itu benar. Seharusnya aku tidak mengatakannya.' }]);
  if (S.pilih.kambing === 'hangat') { await bicara('Noah', 'Noah. Aku belum pernah melihat kambing.'); await bicara('Toby', 'Belum pernah? Kalau begitu, nanti kugambarkan satu di dinding kelas!', 'kaget'); catat('Hari ke-1. Dia berkata bahwa dia belum pernah melihat kambing. Itu benar.'); }
  else { await bicara('Noah', 'Noah.'); await bicara('Toby', 'Hanya itu? Baiklah. Aku akan berbicara untuk kita berdua.', 'senang'); }
  wajah('Toby'); app.classList.add('gelap'); await melangkah('Toby', 790); kamera();
  await narasi('Dia menepati ucapannya. Malam itu, dia menyalakan radio kecil dan tidak mematikannya.', 'Katanya, dia tidak bisa tidur kalau terlalu sepi.');
  tulis(''); [392, 494, 440, 523].forEach((f, i) => bunyi(f, .5, .03, 'sine', i * .4)); await jeda(1500); await pola(POLA.sana, '', .05); await pikir('Pipa air, pikirku.'); sembunyiPola();
  app.classList.remove('gelap'); app.classList.add('pagi'); $('#roti').style.opacity = 1; await melangkah('Toby', 560, 700);
  await narasi('Keesokan paginya, ada sepotong roti yang masih hangat di mejaku.'); await bicara('Toby', 'Roti itu dari dapur. Aku kenal juru masaknya. Ayahku juga pembuat roti.', 'senang'); await bicara('Noah', 'Kemarin ayahmu beternak kambing.');
  await bicara('Toby', 'Pagi dia membuat roti, sore dia mengurus kambing. Orang kampungku rajin-rajin.', 'senang');
  S.pilih.roti = await pilihDua([{ id: 'hangat', t: '"Terima kasih."', b: 'Hanya dua kata, tetapi aku belum pernah mengucapkannya kepada siapa pun.' }, { id: 'dingin', t: 'Makan tanpa berkata apa-apa', b: 'Memakan roti tidak meninggalkan jejak.' }]);
  $('#roti').style.opacity = 0; bunyi(500, .08, .08);
  if (S.pilih.roti === 'hangat') { await bicara('Noah', 'Terima kasih.'); await bicara('Toby', 'Besok dan lusa akan kubawakan lagi.', 'senang'); catat('Hari ke-2. Dia berterima kasih untuk sepotong roti.'); } else await narasi('Aku memakannya sampai habis. Toby menungguku mengatakan sesuatu, lalu tertawa sendiri.');
  app.classList.remove('pagi'); simpan();
  await pakaiSet('sekolah'); await isiKelas(); reset(0); app.className = 'cerita tenang'; kamera(378, 800, 1.1);
  await narasi('Aku mempelajari kelasku seperti mempelajari soal.'); await bacaOrang(['Claire', 'Marcus', 'Ivy', 'Toby'], CATATAN_NOAH, 'Ketuk setiap temanku untuk membaca sifatnya.');
  await pikir('Aku menutup berkas itu. Lama sekali aku tidak membukanya lagi.');
}

/* ---------- Bab 3: Ujian Diam ---------- */
function terapkan(H) {
  const n = H.segel.reduce((a, b) => a + b, 0), pakai = H.R.rantai.map(x => x[0]); S.segel = Math.max(S.segel, n);
  if (pakai.includes('tempel')) S.retak.Claire = (S.retak.Claire || 0) + 1; if (H.R.korban.length) S.retak.Marcus = (S.retak.Marcus || 0) + 1; if (H.ids.includes('isyarat')) S.retak.Toby = (S.retak.Toby || 0) + 1; simpan(); return n;
}
async function bab3() {
  mode('Bab 3: Ujian Diam'); await pakaiSet('sekolah'); await isiKelas(); reset(0); app.className = 'cerita tenang'; kamera(); tulis(''); await kartuBab('Bab 3', 'Ujian Diam');
  await narasi('Di Wexley, kelas bertarung melawan kelas. Pada akhir tahun, kelas yang berada di urutan terakhir harus melepas satu murid.', 'Kelas Empat selalu berada di urutan terakhir.');
  kamera(412, 225, 1.5); await narasi('Ujian pertama kami bernama Ujian Diam. Selama dua puluh empat jam, setiap kata yang diucapkan mengurangi satu poin dari kelas pembicaranya.');
  kamera(300, 350, 1.72); await narasi('Lawan kami adalah Kelas Satu, yang dipimpin oleh Adrian Vale.', 'Dia tidak pernah meninggikan suara, karena semua orang selalu diam ketika dia berbicara.');
  await bicara('Claire', 'Kita kalah.', 'sedih'); kamera(378, 800, 1.1); for (const n of ['Claire', 'Marcus', 'Ivy']) wajah(n, 'marah'); await narasi('Semua orang menatap Toby.'); await bicara('Toby', 'Mengapa kalian melihatku?', 'kaget');
  [784, 784, 784].forEach((f, i) => bunyi(f, .5, .1, 'sine', i * .5)); await narasi('Lalu, lonceng berbunyi.'); await pikir('Untuk orang lain, ruangan ini sunyi. Bagiku, ini seperti pulang.');
  const H = await Ujian.main(berkas), n = terapkan(H); S.catatan.push({ bab: 3, t: H.R.catatan }); simpan();
  app.className = 'cerita tenang'; mode('Bab 3: Ujian Diam'); reset(0); for (const x of ['Claire', 'Marcus', 'Toby', 'Ivy']) wajah(x, 'senang'); kamera(378, 800, 1.1);
  await narasi('Kelas Empat menang untuk pertama kalinya dalam enam tahun.'); await bicara('Marcus', 'Kita menang! Kita benar-benar menang!', 'senang');
  await narasi('Semua orang membicarakan keajaiban terbesar hari itu: selama dua puluh empat jam, Toby tidak mengucapkan satu kata pun.'); await bicara('Toby', 'Aku sendiri heran! Rahangku sampai pegal karena terlalu lama ditutup!', 'senang');
  await pikir('Aku ikut tertawa. Aku menghitungnya: dua detik, dengan mulut sedikit terbuka.');
  if (H.R.korban.length) { wajah('Marcus', 'sedih'); await narasi('Sore itu, Marcus dipanggil ke ruang guru. Dia kembali dengan selembar surat peringatan, dan dia tidak menatap siapa pun.'); }
  kamera(300, 350, 1.72);
  if (H.R.jejak.some(t => /Adrian/.test(t))) await narasi('Di lantai atas, Adrian memegang kertas dari pintu itu, lalu memandangi kami satu per satu.', 'Dia sedang mencari sebuah tangan.');
  else await narasi('Di lantai atas, Adrian memeriksa pintu kelasnya. Tidak ada apa-apa di sana.', 'Dia tetap memandangi kami satu per satu, seperti orang yang baru saja menemukan lawan.');
  await pakaiSet('kamar'); $('#roti').style.opacity = 0; await taruh('Noah', 250, 900, 1.5); await taruh('Toby', 790, 900, 1.5); app.className = 'cerita gelap'; kamera();
  await narasi('Malam itu, di antara suara radio, aku mendengarnya lagi.'); tulis(''); await pola(POLA.sana, '', .05); sembunyiPola();
  await pikir('Aku menahan napas sampai pagi. Pasti pipa air.', 'Aku, yang tidak pernah salah hitung, memilih untuk percaya kepada pipa air.');
}

/* ---------- kamar asrama: tempat bebas di antara bab ---------- */
const OBROLAN = {
  3: [[['Toby', 'Kambing bisa mengenali wajah orang. Ayahku yang mengatakannya. Dia dokter hewan.', 'senang']], 'Ayahnya peternak, pembuat roti, dan sekarang dokter hewan.'],
  4: [[['Toby', 'Aku bertahan dua puluh empat jam tanpa berbicara! Bibiku tidak akan percaya.', 'senang'], ['Toby', 'Tadi kamu tertawa. Aku melihatnya. Lamanya dua detik, bukan?', 'senang']], 'Dia juga menghitungnya.'],
};
const LAIN = ['Kalau gugup, aku banyak berbicara. Kalau tidak gugup, aku juga banyak berbicara.', 'Ranjangku harus menempel ke dinding. Jangan tanya mengapa. Aku sendiri tidak tahu.', 'Selamat tidur, Noah. Kalau kamu bermimpi tentang kambing, sampaikan salamku.'];
function hub() {
  return new Promise(async selesai => {
    await pakaiSet('kamar'); $('#roti').style.opacity = 0; await taruh('Noah', 250, 900, 1.5); await taruh('Toby', 790, 900, 1.5); app.className = 'cerita tenang gelap'; mode('Kamar 12'); kamera(); aksi.replaceChildren();
    const S0 = $('#sorot'), area = $('.dinding'), petunjuk = () => tulis('Ketuk benda di kamar. Ketuk ranjangku untuk tidur.', true); let hidup = true, sibuk = false, obrol = 0; petunjuk();
    const kerja = f => async () => { if (sibuk || !hidup) return; sibuk = true; S0.classList.add('sibuk'); await f(); kamera(); sibuk = false; S0.classList.remove('sibuk'); if (hidup) petunjuk(); };
    const cincin = (label, x, y, a, b, f) => { const c = tombol('', 'sorot', f); c.style.cssText = `left:${x - a}px;top:${y - b}px;width:${a * 2}px;height:${b * 2}px`; c.setAttribute('aria-label', label); S0.append(c); };
    cincin('Radio', 506, 774, 46, 42, kerja(async () => { [392, 494, 440, 523, 494].forEach((f, i) => bunyi(f, .5, .05, 'sine', i * .35)); if (!S.radio++) await bicara('Toby', 'Jangan dimatikan, ya. Aku tidak bisa tidur kalau terlalu sepi.', 'sedih'); else await narasi('Radio itu memutar lagu lama. Toby ikut bersenandung dengan nada sumbang.'); simpan(); }));
    cincin('Buku catatan', 384, 786, 38, 30, () => { if (!sibuk) bukaBuku(); });
    cincin('Ranjang', 215, 814, 124, 44, () => { if (sibuk) return; hidup = false; akhiriDengar?.([]); S0.replaceChildren(); selesai(); });
    const bT = tombol('<i>?</i>', 'baca', kerja(async () => { bT.replaceChildren(); const o = OBROLAN[S.bab]; if (o && !obrol) { for (const b of o[0]) await bicara(...b); await pikir(o[1]); } else await bicara('Toby', LAIN[(S.obrol++) % LAIN.length], 'senang'); obrol++; simpan(); })); bT.style.cssText = 'left:725px;top:580px;width:130px;height:300px'; bT.setAttribute('aria-label', 'Toby'); S0.append(bT);
    (async () => { while (hidup) { const g = await dengar(area, { sunyi: 1100 }); if (!hidup || !g?.length) continue; await kerja(async () => { const k = g.join();
      if (k === '1,2,1') { tulis(''); await jeda(1300); await pola([2], '', .05); sembunyiPola(); [392, 494, 440].forEach((f, i) => bunyi(f, .5, .09, 'sine', i * .3)); await pikir('Hanya ada dua ketukan, lalu berhenti. Di seberang kamar, radio Toby tiba-tiba mengeras.', 'Pasti pipa air.'); if (!S.pilih.tanya) { S.pilih.tanya = 1; catat('Dia mengetuk dinding. Dia masih ingat.'); } }
      else if (k === '2,2') await pikir('Jariku bergerak sebelum aku sadar. Tidak ada yang bertanya, jadi tidak ada yang perlu dijawab.');
      else await pikir('Tidak terjadi apa-apa. Ini hanya dinding.'); })(); } })();
    const ketuk = () => setTimeout(async () => { if (!hidup) return; if (!sibuk && tutup.hidden) { await pola(POLA.sana, '', .04); sembunyiPola(); } ketuk(); }, 15000); ketuk();
  });
}

/* ---------- buku catatan: segel, berkas murid, arsip ---------- */
const ARSIP = ['Berkas 04. Subjek masuk pada umur lima tahun dan mendapat nilai tertinggi di semua ujian. Catatan pengawas: subjek tidak pernah menangis, bahkan pada minggu pertama.', 'Berkas 07. Subjek mendapat nilai tertinggi kedua. Catatan pengawas: subjek sering duduk menempel ke dinding sebelah kiri. Alasannya belum diketahui.', 'Memo Direktur. Ujian terakhir tidak dirancang untuk mencari anak yang paling pintar. Ujian itu mencari anak yang tidak ragu mengorbankan apa pun.'];
function bukaBuku() {
  const h = el('div', '<h2>Buku catatan</h2>', 'halaman'), nama = Object.keys(S.berkas);
  if (S.bab > 3 || S.segel) { h.append(el('h3', 'Segel Ujian Diam'), capSegel([S.segel > 0, S.segel > 1, S.segel > 2])); }
  h.append(el('h3', 'Berkas murid')); if (!nama.length) h.append(el('p', 'Belum ada berkas. Ketuk orang untuk membaca mereka.'));
  for (const n of nama) { const m = el('div', '', 'murid'), p = el('p'), r = S.retak[n] || 0; p.append(Object.assign(el('b'), { textContent: n + ' ' }), ...(r ? [Object.assign(el('em'), { textContent: r > 1 ? 'Retak' : 'Mulai retak' })] : []), el('br'), S.berkas[n].join(' ')); m.append(bulat(n, 52), p); h.append(m); }
  if (Object.values(S.retak).some(Boolean)) h.append(el('p', 'Orang yang terlalu sering dimanfaatkan akan berubah.', 'kecil'));
  h.append(el('h3', 'Arsip Ruang Sunyi')); ARSIP.forEach((t, i) => h.append(el('div', i < S.segel ? t : `Terkunci. Kumpulkan ${i + 1} segel.`, `arsip ${i < S.segel ? '' : 'kunci'}`)));
  h.append(el('h3', 'Bahasa ketukan'), el('div', kamusHtml()));
  if (S.catatan.length) h.append(el('p', `Seseorang sudah mencatat ${S.catatan.length} hal tentangmu.`, 'tulis'));
  const b = el('div', '', 'baris'); b.append(tombol('Tutup', 'utama', () => { tutup.hidden = true; }), tombol('Menu utama', 'lain', () => location.reload())); h.append(b);
  tutup.className = 'buku'; tutup.replaceChildren(h); tutup.hidden = false; tutup.scrollTop = 0;
}
$('#buku').onclick = () => { if (tutup.hidden) bukaBuku(); };

/* ---------- alur utama ---------- */
const BAB = { 1: bab1, 2: bab2, 3: bab3 };
async function jalankan() { while (S.bab <= 3) { const b = S.bab; await BAB[b](); S.bab = b + 1; simpan(); if (b >= 2) await hub(); } bersambung(); }
function bersambung() {
  app.className = 'cerita gelap'; mode('Bersambung'); tulis(''); aksi.replaceChildren(); const d = el('div', `<h1 class="sedang">Bersambung</h1><p>Bab 4, Lelang, sedang dibuat. Sementara itu, kamu bisa mengejar tiga segel untuk membuka seluruh arsip.</p>`, 'judul'), b = el('div', '', 'baris');
  d.append(capSegel([S.segel > 0, S.segel > 1, S.segel > 2]));
  b.append(tombol('Ulangi Ujian Diam', 'utama', async () => { tutup.hidden = true; const H = await Ujian.main(berkas); S.segel = Math.max(S.segel, H.segel.reduce((x, y) => x + y, 0)); simpan(); bersambung(); }), tombol('Buku catatan', 'lain', bukaBuku), tombol('Kamar 12', 'lain', async () => { tutup.hidden = true; await hub(); bersambung(); }));
  d.append(b); tutup.className = 'awal'; tutup.replaceChildren(d); tutup.hidden = false;
}
function pembuka() {
  app.className = 'cerita'; mode(''); const lama = S.bab > 1 || S.catatan.length, d = el('div', '<h1>Quiet Hand</h1><p>Mereka menyebutku mahakarya. Aku hanya ingin menjadi murid biasa.</p>', 'judul'), b = el('div', '', 'baris');
  const mulai = async e => { e.currentTarget.disabled = true; tutup.hidden = true; jalankan(); };
  if (lama) b.append(tombol(S.bab > 3 ? 'Lanjutkan' : `Lanjutkan Bab ${S.bab}`, 'utama', mulai), tombol('Mulai dari awal', 'lain', e => { if (e.currentTarget.dataset.yakin) { S = BARU(); simpan(); mulai(e); } else { e.currentTarget.dataset.yakin = 1; e.currentTarget.textContent = 'Hapus progres?'; } }));
  else b.append(tombol('Mulai', 'utama', mulai));
  kepala('Noah').then(([w]) => { const c = salin(w); c.style.cssText = ''; c.className = 'potretjudul'; d.prepend(c); });
  d.append(b); tutup.className = 'awal'; tutup.replaceChildren(d); tutup.hidden = false;
}
$('#cepat').onclick = () => { laju = laju === 1 ? 2 : laju === 2 ? 4 : 1; $('#cepat').textContent = `${laju}x`; };
$('#suara').onclick = () => { nyala = !nyala; $('#suara').classList.toggle('senyap', !nyala); };
(() => {
  let a = 7; const acak = () => (a = (a * 16807) % 2147483647) / 2147483647, b = $('#bintang'), D = Math.min(devicePixelRatio || 1, 2), W = b.width = Math.round(innerWidth * D), H = b.height = Math.round(innerHeight * D), g = b.getContext('2d');
  for (let i = 0; i < 110; i++) { g.globalAlpha = .2 + acak() * .6; g.fillStyle = '#fff'; g.beginPath(); g.arc(acak() * W, acak() * H * .6, (.5 + acak()) * D, 0, 7); g.fill(); }
  ukurLayar(); tajam = Math.min(2.2, Math.max(1.1, skala * 1.9 * D)); pembuka();
  /* latar disiapkan di belakang layar, mulai dari yang paling cepat diperlukan */
  (async () => { for (const id of S.bab === 1 ? ['putih', 'sekolah', 'kamar'] : ['sekolah', 'kamar', 'putih']) await siapSet(id).catch(e => console.error(e)); })();
})();
