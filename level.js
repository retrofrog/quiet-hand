/* Mesin level: Prediction, Rewind, paling banyak dua perubahan, rantai kejadian, dan tiga segel.
   Aturan setiap level ada di rencana.js (ATURAN). Hal yang hanya menyangkut tampilan ada di TATA.
   Level.main(id) memutar level sampai pemain menerima satu hasil, lalu mengembalikan { ids, R, segel }. */
const TATA = {
  ujian: {
    waktu: f => `Jam ke-${20 + Math.round(f * 4)}`, AREA: { kertas: [452, 985, 56, 30], pintu: [770, 882, 44, 124], jendela: [873, 226, 54, 84] }, sorak: 'Semua orang bersorak tanpa suara.',
    heran: (R, a, b) => [`Ini aneh. Aku meramalkan ${a[4]} poin, bukan ${b[4]}. Toby tidak mengucapkan satu kata pun.`, 'Mungkin hanya kebetulan'],
  },
  lelang: {
    ket: { 1: 'perkiraan nilai', 4: 'perkiraan nilai' }, tamu: { Hale: [872, 1] }, waktu: f => f < .45 ? 'Hari persiapan' : f < .82 ? 'Hari lelang' : 'Hari ujian', sorak: 'Nilai ujian ditempel di papan. Kelas Empat berada di atas Kelas Satu.',
    heran: R => R.buta && ['Toby berhenti tepat satu koin di bawah Adrian. Itu pasti kebetulan.', 'Pasti kebetulan'],
  },
  bendera: {
    ket: { 1: 'tempat diperiksa', 4: 'bendera kami' }, papan: (k, v) => k === 4 ? (v ? 'Aman' : 'Hilang') : v, turus: (k, v) => k === 1 ? v : null, skor: P => P[4] ? 'Bendera aman' : 'Bendera ditemukan', waktu: f => `Menit ke-${Math.round(f * 60)}`,
    AREA: { pintu: [770, 882, 44, 124], bangku: [300, 478, 62, 40] }, sorak: 'Kelas Satu kehabisan waktu.', heran: R => R.buta && ['Dia bisa saja berbohong kepada Adrian. Dia memilih mengatakan yang sebenarnya, dan justru itu yang menyelamatkan kami.', 'Aku tidak memahaminya'],
  },
  mahkota: {
    ket: { 1: 'urutan', 4: 'urutan' }, papan: (k, v) => `Ke-${v}`, turus: () => null, skor: P => `Urutan ke-${P[4]}`, waktu: () => null, sorak: 'Kelas Empat menang. Tidak ada yang bersorak.',
    heran: () => ['Sebelum putaran terakhir, Toby mengetuk meja: tiga ketukan, lalu satu. Aku berpura-pura tidak mendengarnya.', 'Aku sudah memutuskan'],
  },
};
const SEGEL = ['Menang', 'Tanpa jejak', 'Tanpa korban'];
let LV = ATURAN.ujian, TL = TATA.ujian, poin = { 1: 20, 4: 20 }, pilihan = [], dibaca = {}, riwayat = {}, lihat = new Set(), selesaiLevel = null, saatBaca = () => { };
const INGAT = {}, absen = new Set(), hadir = () => Object.keys(MULAI).filter(n => !absen.has(n));
let jauhJanji; const jauhSiap = () => jauhJanji ||= dua(Gedung.jauh, Math.max(.35, tajam * .4));
function papan(k, nama, y) { const d = kotak('papan'); d.style.top = y + 'px'; if (k === 4) d.style.rotate = '-1.4deg'; d.innerHTML = `<b>${nama}</b><small id="ket${k}"></small><span id="coret${k}">${Array.from({ length: 20 }, (_, i) => `<i class="coret${i % 5 === 4 ? ' miring' : ''}" style="left:${24 + Math.floor(i / 5) * 42 + (i % 5 === 4 ? 9 : i % 5 * 7)}px"></i>`).join('')}</span><em id="poin${k}" class="poin">20</em>`; return d; }
PEMBUAT.sekolah = async () => {
  const [jauh, rumah, m1, m4, rak, gembok, tempel, kertas, jendela, bendera, mahkota] = await Promise.all([jauhSiap(), dua(Gedung.rumah), dua(Gedung.meja(1), tajam, '#7d7d7d'), dua(Gedung.meja(0), tajam, '#7d7d7d'), lapis('rak', Gedung.rak, 1), lapis('gembok', Gedung.gembok, 1), lapis('tempel', Gedung.tempel, 1), lapis('kertas', Gedung.kertas, 1), lapis('jendela', Gedung.jendela, 1), lapis('bendera', Gedung.bendera, 1), lapis('mahkota', Gedung.mahkota, 1)]);
  const milik = kotak('milik'), hembus = kotak('hembus', el('i'), el('i'), el('i')); milik.textContent = 'milik Toby';
  const d = kotak('', ...jauh, ...rumah, papan(1, 'Kelas Satu', 160), papan(4, 'Kelas Empat', 644), milik, jendela, hembus, gembok, tempel, rak, beri('orang')); d.id = 'dunia';
  for (const n in MULAI) { const [x, q] = MULAI[n], m = kotak(`meja ${q === 1 ? 'satu' : ''} ${n === 'Noah' ? 'aku' : ''}`, ...(q === 1 ? m1 : m4).map(c => salin(c)), Object.assign(el('span'), { textContent: n })); m.style.left = x + 'px'; m.style.top = LANTAI[q] + 'px'; d.append(m); }
  d.append(kertas, bendera, mahkota, beri('sorot'), beri('ucapan')); return d;
};
/* Ekspresi lain disiapkan sedikit demi sedikit saat layar sedang tenang. */
async function siapkanWajah() { const sela = () => new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 400 })); for (const e of ['kaget', 'marah', 'senang', 'sedih']) for (const n of [...hadir(), ...Object.keys(TL.tamu || {})]) { await sela(); await kepala(n, e); } }
const tempatAwal = n => MULAI[n] || TL.tamu?.[n] || [sosok[n].x, 4];
function aturKelas(ms = 0) { for (const n of [...hadir(), ...Object.keys(TL.tamu || {})]) { if (!sosok[n]) continue; const [x, k] = tempatAwal(n); letak(n, x, LANTAI[k], ms); pose(n); wajah(n); } }
async function isiKelas() {
  const tamu = Object.keys(TL.tamu || {}), semua = [...hadir(), ...tamu]; await Promise.all(semua.map(perluSosok));
  for (const n in sosok) if (!semua.includes(n)) angkat(n); for (const n of semua) { sosok[n].s = 1.14; $('#orang').append(sosok[n].el); } aturKelas();
}
function setPoin() {
  for (const k of [1, 4]) { const v = poin[k], t = TL.papan ? TL.papan(k, v) : v, n = TL.turus ? TL.turus(k, v) : v, e = $('#poin' + k); e.textContent = t; e.classList.toggle('kata', isNaN(t)); $('#ket' + k).textContent = TL.ket?.[k] || ''; $('#coret' + k).hidden = n === null; document.querySelectorAll(`#coret${k} .coret`).forEach((c, i) => c.classList.toggle('hapus', i >= n)); }
}
function kurangi(k, b) { poin[k] = Math.max(0, poin[k] - b); setPoin(); bunyi(k === 1 ? 330 : 250, .09, .2, 'square'); getar(14); }
function reset(ms) {
  hasil.hidden = true; $('#potong').hidden = true; aturKelas(ms); poin = { ...LV.awal }; setPoin();
  $('#rak').classList.remove('jatuh'); $('#tempel').classList.remove('terbang'); $('#bendera').classList.remove('temu'); $('.hembus').classList.remove('tiup'); for (const i of ['gembok', 'tempel', 'jendela', 'bendera', 'mahkota']) $('#' + i).style.opacity = 0; $('#kertas').style.opacity = LV.id === 'ujian' ? 1 : 0; $('#ucapan').replaceChildren(); $('#sorot').replaceChildren(); maju(0); kamera();
}
function maju(f) { $('#rel i').style.width = $('#rel b').style.left = `${f * 100}%`; const t = TL.waktu(f); if (t) $('#waktu').textContent = t; else if (!f) $('#waktu').textContent = 'Putaran 1'; }

/* ---------- memutar langkah ---------- */
async function jalan(n, ke, s) {
  const [x, k] = ke === 'kursi' ? tempatAwal(n) : TITIK[ke], o = sosok[n], y = LANTAI[k], ms = Math.max(260, Math.hypot(x - o.x, y - o.y) * 1.7), p = o.p;
  kamera((x + o.x) / 2, (y + o.y) / 2 - 90, Math.abs(y - o.y) > 50 ? 1.12 : 1.4); pose(n, p, 'jalan'); letak(n, x, y, ms / (laju * kebut)); for (let t = 0; t < ms; t += 300) setTimeout(() => s === sesi && bunyi(95, .05, .07, 'sine'), t / (laju * kebut)); await tunggu(ms, s); pose(n, p);
}
async function ucap(n, t, s) {
  const k = KELAS[n], o = sosok[n], mahal = LV.kataMahal; kamera(o.x, o.y - 150, 1.72); await tunggu(380, s); pose(n, o.p, 'bicara');
  const isi = t.split(' '), g = kotak('gelembung' + (mahal ? '' : ' lebar')), ekor = kotak('ekor'), teks = el('span'), ukuran = el('span', '', 'ukuran'); teks.id = 'kalimat'; ukuran.textContent = t; g.append(ukuran, teks); if (!mahal) g.style.maxWidth = Math.min(440, tampak[1] - tampak[0] - 24) + 'px'; $('#ucapan').replaceChildren(g, ekor);
  const w = g.offsetWidth, h = g.offsetHeight, x = Math.max(tampak[0] + 10, Math.min(tampak[1] - w - 10, o.x - w / 2)), y = o.y - 282 - h; g.style.left = x + 'px'; g.style.top = y + 'px'; ekor.style.left = o.x - 14 + 'px'; ekor.style.top = y + h - 14 + 'px';
  const p = $('#poin' + k); if (mahal) p.classList.add('turun');
  for (const [i, q] of isi.entries()) { teks.textContent = isi.slice(0, i + 1).join(' '); if (mahal && kata(q)) { kurangi(k, kata(q)); const u = kotak('kurang'); u.textContent = '-1'; u.style.left = x + 20 + (w - 60) * i / Math.max(1, isi.length - 1) + 'px'; u.style.top = y - 52 + 'px'; $('#ucapan').append(u); } else if (!mahal && i % 2 === 0) bunyi(300 + (n.length * 37) % 160, .04, .04); await tunggu(mahal ? 270 : 150, s); }
  await tunggu(mahal ? 520 : 650 + t.length * 14, s); pose(n, o.p); p?.classList.remove('turun'); $('#ucapan').replaceChildren();
}
/* Ucapan penting: wajah pembicara muncul besar di layar. */
async function sorotan(n, t, s) {
  const k = KELAS[n], o = sosok[n], P = $('#potong'), [w] = await kepala(n, o.e), muka = salin(w), tx = el('div', `<b>${n}</b><span></span>`), mahal = LV.kataMahal; muka.style.cssText = ''; muka.className = '';
  if (mahal) kamera(412, k === 1 ? 225 : 709, 1.5); else kamera(o.x, o.y - 150, 1.72); P.className = 'kelas' + k; P.replaceChildren(muka, tx); P.hidden = false; getar(40); gaduh(.18, .2, 2400); pose(n, o.p, 'bicara'); await tunggu(420, s);
  const p = $('#poin' + k), isi = t.split(' '); if (mahal) p.classList.add('turun');
  for (const [i, q] of isi.entries()) { tx.lastChild.textContent = isi.slice(0, i + 1).join(' '); if (mahal && kata(q)) kurangi(k, kata(q)); await tunggu(mahal ? 330 : 200, s); }
  await tunggu(700, s); p?.classList.remove('turun'); pose(n, o.p); P.hidden = true;
}
/* Adrian membalas: Adrian membaca rencana Noah dan mengubah langkahnya. */
async function balas(t, s) {
  const P = $('#potong'), [w] = await kepala('Adrian', sosok.Adrian.e), muka = salin(w), tx = el('div', '<b>Adrian membalas</b><span></span>'); muka.style.cssText = ''; muka.className = ''; tx.lastChild.textContent = t;
  kamera(sosok.Adrian.x, sosok.Adrian.y - 150, 1.72); await tunggu(300, s); P.className = 'kelas1 balas'; P.replaceChildren(muka, tx); P.hidden = false; getar([30, 60, 30]); bunyi(196, .5, .12, 'sawtooth'); bunyi(147, .6, .1, 'sawtooth', .12); pose('Adrian', sosok.Adrian.p, 'bicara'); await tunggu(1500 + t.length * 42, s); pose('Adrian', sosok.Adrian.p); P.hidden = true;
}
async function ubah(k, v, s, selisih) {
  kamera(412, k === 1 ? 225 : 709, 1.5); await tunggu(380, s); const p = $('#poin' + k), baik = LV.id === 'mahkota' ? v < poin[k] : v > poin[k]; poin[k] = v; setPoin(); p.classList.add(baik ? 'naik' : 'turun'); bunyi(baik ? 660 : 200, .25, .16, baik ? 'triangle' : 'square'); getar(20);
  if (selisih) { const u = kotak('kurang' + (selisih > 0 ? ' tambah' : '')); u.textContent = (selisih > 0 ? '+' : '') + selisih; u.style.left = '470px'; u.style.top = (k === 1 ? 190 : 676) + 'px'; $('#ucapan').append(u); }
  await tunggu(900, s); p.classList.remove('naik', 'turun');
}
async function tanya(n, s) { const o = sosok[n], q = kotak('tanya'); q.textContent = '?'; q.style.left = o.x + 'px'; q.style.top = o.y - 300 + 'px'; kamera(o.x, o.y - 150, 1.72); await tunggu(400, s); $('#ucapan').replaceChildren(q); [392, 330, 466].forEach((f, i) => bunyi(f, .3, .09, 'sine', i * .16)); getar(30); await tunggu(1700, s); }
const guncang = () => { const g = $('#panggung'); g.classList.add('guncang'); setTimeout(() => g.classList.remove('guncang'), 320); };
const benderaDi = (x, y) => { const b = $('#bendera'); b.classList.remove('temu'); b.style.transform = `translate(${x}px, ${y}px)`; b.style.opacity = 1; };
const KHUSUS = {
  rak: async s => { kamera(640, 850, 1.5); await tunggu(300, s); $('#rak').classList.add('jatuh'); await tunggu(330, s); gaduh(.7, .6); getar(120); guncang(); await tunggu(500, s); },
  ambil: async s => { kamera(400, 850, 1.72); await tunggu(700, s); $('#kertas').style.opacity = 0; bunyi(900, .05, .08); await tunggu(450, s); },
  tempel: async s => { kamera(820, 380, 1.72); $('#tempel').style.opacity = 1; bunyi(500, .06, .15); await tunggu(900, s); },
  kunci: async s => { kamera(760, 880, 1.72); await tunggu(500, s); $('#gembok').style.opacity = 1; bunyi(700, .05, .15, 'square'); bunyi(420, .07, .15, 'square', .1); getar(25); await tunggu(700, s); },
  bukakunci: async s => { kamera(760, 880, 1.72); await tunggu(400, s); $('#gembok').style.opacity = 0; bunyi(420, .05, .15, 'square'); bunyi(700, .07, .15, 'square', .1); await tunggu(600, s); },
  terkunci: async s => { kamera(770, 880, 1.6); [0, .12, .24].forEach(t => bunyi(160, .06, .18, 'square', t)); getar([25, 90, 25, 90, 25]); await tunggu(800, s); },
  jendela: async s => { kamera(860, 240, 1.6); await tunggu(500, s); $('#jendela').style.opacity = 1; $('.hembus').classList.add('tiup'); gaduh(1.2, .12, 500); await tunggu(900, s); },
  angin: async s => { kamera(840, 330, 1.72); await tunggu(400, s); $('.hembus').classList.remove('tiup'); void $('.hembus').offsetWidth; $('.hembus').classList.add('tiup'); gaduh(1.2, .16, 500); $('#tempel').classList.add('terbang'); await tunggu(1300, s); },
  simpan: async s => { kamera(820, 380, 1.72); await tunggu(350, s); $('#tempel').style.opacity = 0; bunyi(300, .08, .12); await tunggu(500, s); },
  palu: async s => { const o = sosok.Hale; kamera(o.x, o.y - 150, 1.6); await tunggu(250, s); pose('Hale', 'tunjuk'); [0, .16].forEach(t => bunyi(170, .08, .3, 'square', t)); getar([30, 90, 30]); await tunggu(650, s); pose('Hale'); },
  ujian: async s => { kamera(); [784, 784].forEach((f, i) => bunyi(f, .5, .1, 'sine', i * .5)); tulis('Dua hari kemudian, ujian tulis dimulai.', true); await tunggu(1900, s); },
  sembunyirak: async s => { benderaDi(690, 990); kamera(680, 880, 1.6); bunyi(520, .08, .1); await tunggu(900, s); },
  sembunyibangku: async s => { benderaDi(356, 500); kamera(330, 400, 1.72); bunyi(520, .08, .1); await tunggu(900, s); },
  temu: async s => { const b = $('#bendera'), m = /\((-?[\d.]+)px, (-?[\d.]+)px/.exec(b.style.transform); kamera(+m[1], +m[2] - 90, 1.72); await tunggu(350, s); b.classList.add('temu'); gaduh(.4, .4, 1800); [330, 262, 196].forEach((f, i) => bunyi(f, .3, .16, 'sawtooth', i * .14)); getar(160); guncang(); await tunggu(1000, s); },
  lonceng: async s => { kamera(); [784, 784, 784].forEach((f, i) => bunyi(f, .5, .12, 'sine', i * .45)); await tunggu(1500, s); },
  mahkota: async s => { const m = $('#mahkota'); m.style.transform = 'translate(300px, 272px)'; kamera(300, 340, 1.72); await tunggu(400, s); m.style.opacity = 1; [659, 784, 1047].forEach((f, i) => bunyi(f, .35, .12, 'triangle', i * .12)); getar(40); await tunggu(1000, s); },
  keroyok1: async s => { kamera(385, 390, 1.4); await tunggu(300, s); for (let i = 0; i < 3; i++) { bunyi(140 - i * 15, .12, .3, 'square', i * .2); setTimeout(guncang, i * 200 / (laju * kebut)); } getar([40, 160, 40, 160, 40]); for (const n of ['Vivian', 'Chloe', 'Owen']) wajah(n, 'kaget'); await tunggu(900, s); for (const n of ['Vivian', 'Chloe', 'Owen']) wajah(n); },
  keroyok4: async s => { kamera(378, 880, 1.4); await tunggu(300, s); for (let i = 0; i < 3; i++) { bunyi(140 - i * 15, .12, .3, 'square', i * .2); setTimeout(guncang, i * 200 / (laju * kebut)); } getar([40, 160, 40, 160, 40]); for (const n of ['Ivy', 'Toby']) wajah(n, 'kaget'); await tunggu(900, s); for (const n of ['Ivy', 'Toby']) wajah(n); },
  jangan: async s => { const o = sosok.Toby; kamera(o.x, o.y - 130, 1.72); await tunggu(400, s); pose('Toby', '', 'ketuk'); const lama = ketukPola(POLA.jangan, .12); const a = terjemah?.(POLA.jangan); if (a) tulis(a, true); await tunggu(lama + 700, s); pose('Toby'); },
};
for (let n = 1; n <= 5; n++) KHUSUS['putaran' + n] = async s => { kamera(); $('#waktu').textContent = `Putaran ${n}`; bunyi(784, .5, .1, 'sine'); tulis(`Putaran ${n}`); await tunggu(1000, s); };
async function putar(R, nyata) {
  const s = ++sesi, L = berlaku(R.langkah, nyata); let ketuk = 0; aksi.replaceChildren(); app.className = nyata ? 'nyata' : 'ramalan'; $('#mode').textContent = nyata ? 'Kenyataan' : 'Prediction'; reset(0); tulis(''); await tunggu(650, s);
  for (const [i, st] of L.entries()) {
    const [c, a, b] = st, kunci = JSON.stringify(st.slice(0, 3)), toby = LV.kataMahal && nyata && a === 'Toby' && /u/i.test(c), lama = lihat.has(kunci) && !toby; lihat.add(kunci); kebut = lama ? 5 : 1; $('#maju').hidden = !lama; maju((i + 1) / L.length);
    if (c === 'j') await jalan(a, b, s); else if (c === 'p') { pose(a, b); await tunggu(260, s); } else if (c === 'e') { wajah(a, b); await tunggu(120, s); } else if (c === 't') await tunggu(a, s); else if (c === 'x') await KHUSUS[a](s);
    else if (c === 'n') { if (i === L.length - 1) kamera(); tulis(a, true); await tunggu(900 + a.length * 25, s); }
    else if (c === 's') await ubah(a, Math.max(0, Math.min(20, poin[a] + b)), s, b); else if (c === 'S') await ubah(a, b, s); else if (c === 'q') await tanya(a, s); else if (c === 'B') await balas(a, s);
    else if (toby) { if (!ketuk++) { kamera(sosok.Toby.x, sosok.Toby.y - 130, 1.72); await tunggu(400, s); pose('Toby', '', 'ketuk'); ketukan(); await tunggu(1700, s); pose('Toby'); } }
    else if (c === 'U' && !lama) await sorotan(a, b, s); else await ucap(a, b, s);
  }
  kebut = 1; $('#maju').hidden = true; $('#ucapan').replaceChildren(); await tunggu(300, s);
}

/* ---------- hasil: skor, rantai sebab-akibat, dan tiga segel ---------- */
const lingkar = (w, isi = '') => `<circle cx="34" cy="34" r="22" fill="${w}"/>${isi}`, garis = d => `<path d="${d}" fill="none" stroke="#f7f1e1" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/>`;
const IKON = {
  toby: '<g fill="#8a5530"><circle cx="19" cy="30" r="8"/><circle cx="24" cy="20" r="9"/><circle cx="34" cy="16" r="9"/><circle cx="44" cy="20" r="9"/><circle cx="49" cy="30" r="8"/></g><circle cx="34" cy="37" r="15" fill="#d9a06b"/><path d="M19 33q1-13 15-13t15 13q-8-6-15-6t-15 6z" fill="#8a5530"/><circle cx="28" cy="38" r="2.400" fill="#2b2433"/><circle cx="40" cy="38" r="2.400" fill="#2b2433"/><path d="M28 45q6 5 12 0" fill="none" stroke="#2b2433" stroke-width="2.600" stroke-linecap="round"/><circle cx="52" cy="15" r="10" fill="#ffcb66"/><path d="M48.500 12.500q0-4 3.500-4t3.500 3.500q0 2.500-3.500 4v2" fill="none" stroke="#3a2a08" stroke-width="2.600" stroke-linecap="round"/><circle cx="52" cy="21.500" r="1.500" fill="#3a2a08"/>',
  kertas: '<path d="M17 15l32-4 5 40-32 5z" fill="#fffdf4"/><path d="M25 25l20-3M26 33l20-3M27 41l13-2" stroke="#e4483f" stroke-width="3.500" stroke-linecap="round"/>',
  pintu: '<path d="M24 31v-7q10-15 20 0v7" fill="none" stroke="#f7f1e1" stroke-width="5"/><rect x="18" y="31" width="32" height="25" rx="5" fill="#ffcb66"/><path d="M34 39v8" stroke="#7a5210" stroke-width="5" stroke-linecap="round"/>',
  jendela: '<rect x="18" y="13" width="32" height="42" rx="4" fill="#9fc3ea" stroke="#f7f1e1" stroke-width="4"/><path d="M34 13v42M18 34h32" stroke="#f7f1e1" stroke-width="3"/>',
  pesan: '<path d="M14 21h40v28H14z" fill="#fffdf4"/><path d="M14 21l20 16 20-16" fill="none" stroke="#e4483f" stroke-width="3.500" stroke-linejoin="round"/>',
  isyarat: '<circle cx="34" cy="34" r="20" fill="#e9b893"/><circle cx="26" cy="29" r="3" fill="#1d1b26"/><circle cx="42" cy="29" r="3" fill="#1d1b26"/><path d="M27 42h14" stroke="#7c2530" stroke-width="3.500" stroke-linecap="round"/><rect x="30.500" y="33" width="7" height="26" rx="3.500" fill="#fdfdfb" stroke="#1d1b26" stroke-width="1.800"/>',
  rak: '<rect x="19" y="12" width="30" height="44" fill="#7a5430"/><path d="M24 17v13M31 19v11M38 17v13M44 20v10M25 37v13M32 39v11M39 37v13" stroke="#e0b04c" stroke-width="5"/>',
  ribut: '<path d="M34 9l6 13 14-4-6 13 12 6-12 6 6 13-14-4-6 13-6-13-14 4 6-13-12-6 12-6-6-13 14 4z" fill="#ffcb66"/><path d="M34 24v13M34 44v2" stroke="#1b1a2e" stroke-width="5" stroke-linecap="round"/>',
  teriak: '<path d="M34 9l6 13 14-4-6 13 12 6-12 6 6 13-14-4-6 13-6-13-14 4 6-13-12-6 12-6-6-13 14 4z" fill="#ff8f83"/><path d="M34 24v13M34 44v2" stroke="#1b1a2e" stroke-width="5" stroke-linecap="round"/>',
  tempel: '<rect x="20" y="10" width="28" height="48" rx="2" fill="#9a6a3c"/><rect x="26" y="19" width="16" height="20" fill="#fffdf4"/><path d="M29 25h10M29 31h10" stroke="#e4483f" stroke-width="2.500"/>',
  hilang: '<path d="M19 17l28-4 5 38-28 5z" fill="none" stroke="#f7f1e1" stroke-width="3" stroke-dasharray="5 5"/>',
  takut: '<path d="M12 22q0-8 8-8h28q8 0 8 8v14q0 8-8 8H32l-12 10v-10q-8 0-8-8z" fill="#fffdf4"/><path d="M24 26v8M34 24v12M44 26v8" stroke="#e4483f" stroke-width="4" stroke-linecap="round"/>',
  label: '<path d="M14 24l22-10 18 8v24L36 56 14 46z" fill="#e0b04c"/><circle cx="36" cy="24" r="4" fill="#1b1a2e"/><path d="M24 38h20M24 46h12" stroke="#1b1a2e" stroke-width="3.500" stroke-linecap="round"/>',
  buku: '<path d="M12 18q11-6 22 0v36q-11-6-22 0zM34 18q11-6 22 0v36q-11-6-22 0z" fill="#fffdf4" stroke="#3f8a70" stroke-width="3.500" stroke-linejoin="round"/><path d="M40 28h10M40 36h10" stroke="#e4483f" stroke-width="3"/>',
  tawar: '<rect x="28" y="30" width="12" height="30" rx="6" fill="#e9b893"/><path d="M20 30q0-16 14-16t14 16z" fill="#e9b893"/><path d="M26 16v14M34 12v18M42 16v14" stroke="#b98a68" stroke-width="2.500"/>',
  tanya: '<circle cx="34" cy="34" r="24" fill="#2b376f" stroke="#a9caff" stroke-width="3" stroke-dasharray="6 6"/><path d="M26 27q0-9 8-9t8 8q0 5-5 8t-3 7" fill="none" stroke="#a9caff" stroke-width="5.500" stroke-linecap="round"/><circle cx="34" cy="51" r="3.500" fill="#a9caff"/>',
  palu: '<rect x="14" y="14" width="30" height="16" rx="4" fill="#8a5f38" transform="rotate(-30 29 22)"/><path d="M30 28l20 26" stroke="#c79a4a" stroke-width="6" stroke-linecap="round"/><rect x="12" y="52" width="26" height="6" rx="2" fill="#5a3a22"/>',
  kunci: '<circle cx="24" cy="26" r="11" fill="none" stroke="#ffcb66" stroke-width="6"/><path d="M32 33l22 20M44 45l6-6M49 50l5-5" stroke="#ffcb66" stroke-width="6" stroke-linecap="round"/>',
  bendera: '<path d="M22 58V10" stroke="#f7f1e1" stroke-width="5" stroke-linecap="round"/><path d="M24 12l28 10-28 12z" fill="#e4483f"/>',
  temu: '<path d="M22 58V10" stroke="#f7f1e1" stroke-width="5" stroke-linecap="round"/><path d="M24 12l28 10-28 12z" fill="#6b6a80"/><path d="M14 18l40 36M54 18L14 54" stroke="#ff8f83" stroke-width="5" stroke-linecap="round"/>',
  bangku: '<rect x="12" y="24" width="44" height="9" rx="3" fill="#c79a4a"/><path d="M18 33v22M50 33v22" stroke="#8a5f38" stroke-width="6" stroke-linecap="round"/><path d="M30 56V40l14 5-14 5" fill="#e4483f" stroke="#f7f1e1" stroke-width="2.500" stroke-linejoin="round"/>',
  jujur: lingkar('#3f8a70', garis('M22 35l9 9 16-19')),
  bohong: lingkar('#b23a48', garis('M24 24l20 20M44 24L24 44')),
  mahkota: '<path d="M12 50L8 20l14 12 12-20 12 20 14-12-4 30z" fill="#ffcb4a" stroke="#8a6416" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="40" r="4" fill="#e4483f"/>',
  hadiah: '<rect x="14" y="28" width="40" height="28" rx="3" fill="#e4483f"/><rect x="11" y="20" width="46" height="10" rx="3" fill="#ff8f83"/><path d="M34 20v36" stroke="#ffcb66" stroke-width="6"/><path d="M34 20q-14-12-8-2zM34 20q14-12 8-2z" fill="#ffcb66"/>',
  serang: '<path d="M14 54l28-28" stroke="#c9ced8" stroke-width="7" stroke-linecap="round"/><path d="M38 14h16v16z" fill="#c9ced8"/><path d="M14 44l10 10" stroke="#8a5f38" stroke-width="6" stroke-linecap="round"/>',
  kabar: '<path d="M12 28v12l8 2 22 12V14L20 26z" fill="#fffdf4"/><path d="M48 24q6 10 0 20M54 18q10 16 0 32" fill="none" stroke="#ffcb66" stroke-width="3.500" stroke-linecap="round"/>',
  diam: lingkar('#2b376f', garis('M22 40h24') + '<circle cx="26" cy="28" r="3" fill="#f7f1e1"/><circle cx="42" cy="28" r="3" fill="#f7f1e1"/>'),
  akhir: '<path d="M34 8l7 14 15 2-11 11 3 15-14-7-14 7 3-15L12 24l15-2z" fill="#ff8f83" stroke="#f7f1e1" stroke-width="2.500" stroke-linejoin="round"/>',
  keroyok: '<path d="M10 20l16 10M58 20L42 30M34 58V40" stroke="#ff8f83" stroke-width="6" stroke-linecap="round"/><circle cx="34" cy="32" r="8" fill="#ffcb66"/>',
};
IKON.percaya = IKON.toby;
function tampilHasil(R, w, segel, ket) {
  const rantai = el('div', '', 'rantai'), d = innerWidth >= 900 && innerHeight >= 480 ? 46 : innerHeight < 480 ? 32 : 36; rantai.setAttribute('aria-label', 'Rantai kejadian: ' + R.rantai.map(x => x[1]).join(', lalu '));
  R.rantai.forEach(([id, label, aku], i) => { if (i) rantai.append(Object.assign(el('i', '', 'benang'), { style: `animation-delay:${i * .13}s` })); const sp = Boneka.T[id] ? bulat(id, d) : el('span', `<svg viewBox="0 0 68 68">${IKON[id]}</svg>`, 'bulat'); sp.classList.add('simpul'); if (aku) sp.classList.add('aku'); sp.title = label; sp.style.animationDelay = `${i * .13}s`; rantai.append(sp); });
  hasil.replaceChildren(el('div', `<b>${w === null ? '?' : TL.skor ? TL.skor(poin) : `${poin[4]} : ${poin[1]}`}</b><span>${ket}</span>`, `skor ${w ? 'menang' : w === null ? 'buta' : 'kalah'}${TL.skor && w !== null ? ' kata' : ''}`), rantai, capSegel(segel, .5)); hasil.hidden = false; kamera();
}
const capSegel = (segel, tunda = 0) => el('div', SEGEL.map((t, i) => `<span class="cap ${segel[i] ? '' : 'kosong'}" style="animation-delay:${tunda + i * .18}s">${t}</span>`).join(''), 'segel');
const kunciPilihan = ids => [...ids].sort().join('+');

async function ramal(ids) {
  const R = LV.susun(ids); await putar(R); const kunci = kunciPilihan(ids);
  if (R.buta) {
    riwayat[kunci] = { buta: 1 }; tampilHasil(R, null, [0, 0, 0], 'Aku tidak bisa melihat akhirnya'); [392, 330, 466].forEach((f, i) => bunyi(f, .4, .1, 'sine', i * .18)); tulis('Kalau kujadikan nyata, aku harus memercayai Toby tanpa melihat akhirnya lebih dahulu.', true);
    aksi.replaceChildren(tombol('Percayai Toby', 'utama', () => diam(wujudkan(ids))), tombol('Rewind', 'lain', () => diam(balik()))); return;
  }
  poin = hitungUmum(LV, R.langkah); setPoin(); const w = LV.menang(poin), segel = segelUmum(LV, R), n = segel.reduce((a, b) => a + b, 0); riwayat[kunci] = { w, n };
  tampilHasil(R, w, segel, w ? 'Kami menang' : 'Kami kalah'); if (w) [523, 659, 784].forEach((f, i) => bunyi(f, .35, .14, 'triangle', i * .1)); else bunyi(150, .5, .16, 'sawtooth');
  tulis(w ? (n === 3 ? 'Tidak ada bukti dan tidak ada korban. Tidak ada yang tahu bahwa aku melakukan sesuatu.' : [...R.korban, ...R.jejak][0]) : R.gagal || 'Untungnya, ini belum terjadi.');
  aksi.replaceChildren(...[w && tombol('Jadikan nyata', 'utama', () => diam(wujudkan(ids))), tombol('Rewind', w ? 'lain' : 'utama', () => diam(balik()))].filter(Boolean));
}
async function balik() { const s = ++sesi; kebut = 1; aksi.replaceChildren(); app.classList.add('putar'); [620, 540, 460, 380, 300, 240].forEach((f, i) => bunyi(f, .1, .09, 'triangle', i * .1)); getar(30); reset(700 / laju); await tunggu(820, s); app.classList.remove('putar'); pilih(); }

function pilih() {
  const s = ++sesi, S0 = $('#sorot'); app.className = 'kini tenang'; $('#mode').textContent = 'Sekarang'; reset(0); pilihan = [];
  tulis(Object.keys(riwayat).length < 2 ? 'Ini belum terjadi. Ketuk orang untuk membaca sifat mereka, lalu ubah paling banyak dua hal.' : 'Apa lagi yang bisa kuubah?', true);
  const lihatB = tombol('Lihat masa depan', 'utama', () => diam(ramal([...pilihan]))), ingat = el('p', '', 'ingat');
  aksi.replaceChildren(...Object.keys(LV.UBAH).map(id => { const b = tombol(`<i><svg viewBox="0 0 68 68">${IKON[id]}</svg></i>${LV.UBAH[id].nama}<u></u>`, 'benda', () => ambil(id)); b.dataset.id = id; return b; }));
  for (const n of [...hadir(), ...Object.keys(TL.tamu || {})]) { const o = sosok[n], b = tombol(dibaca[n] ? '' : '<i>?</i>', 'baca', () => { dibaca[n] = 1; b.replaceChildren(); S0.querySelectorAll('.baca').forEach(q => q.classList.toggle('aktif', q === b)); getar(10); bunyi(440, .06, .08); kartu(n, LV.SIFAT[n]); saatBaca(n, LV.SIFAT[n]); }); b.style.cssText = `left:${o.x - 50}px;top:${o.y - 240}px`; b.setAttribute('aria-label', `Baca ${n}`); S0.append(b); }
  for (const [id, [x, y, a, b]] of Object.entries(TL.AREA || {})) { const c = tombol('', 'sorot', () => ambil(id)); c.dataset.id = id; c.style.cssText = `left:${x - a}px;top:${y - b}px;width:${a * 2}px;height:${b * 2}px`; c.setAttribute('aria-label', LV.UBAH[id].nama); S0.append(c); }
  function ambil(id) {
    const i = pilihan.indexOf(id); if (i >= 0) pilihan.splice(i, 1); else { if (pilihan.length === 2) pilihan.shift(); pilihan.push(id); } getar(10); bunyi(i >= 0 ? 380 : 520, .07, .1); S0.querySelectorAll('.baca').forEach(q => q.classList.remove('aktif'));
    document.querySelectorAll('.benda, .sorot').forEach(x => { const u = pilihan.indexOf(x.dataset.id), t = x.querySelector('u'); x.classList.toggle('pilih', u >= 0); if (t) t.textContent = u >= 0 ? u + 1 : ''; });
    tulis(i < 0 ? LV.UBAH[id].ket : pilihan.length ? LV.UBAH[pilihan[pilihan.length - 1]].ket : 'Aku boleh mengubah paling banyak dua hal.', true);
    const r = riwayat[kunciPilihan(pilihan)]; ingat.textContent = !r ? '' : r.buta ? 'Prediction ini sudah kulihat: akhirnya tidak terlihat.' : `Prediction ini sudah kulihat: ${r.w ? `menang dengan ${r.n} segel` : 'kalah'}.`;
    if (pilihan.length) aksi.append(ingat, lihatB); else { ingat.remove(); lihatB.remove(); }
  }
  const ketuk = sela => setTimeout(() => { if (s !== sesi) return; pose('Toby', '', 'ketuk'); ketukan(); const a = terjemah?.(POLA.sana); if (a) toast(a); setTimeout(() => s === sesi && pose('Toby'), 1300); ketuk(12000); }, sela); ketuk(3500);
}
async function wujudkan(ids) {
  const R = LV.susun(ids), segel = segelUmum(LV, R), ram = hitungUmum(LV, R.langkah); await putar(R, true); const s = sesi; poin = hitungUmum(LV, R.langkah, true); setPoin();
  tampilHasil(R, true, segel, 'Kami menang'); tulis(TL.sorak); [523, 659, 784, 1047].forEach((f, i) => bunyi(f, .4, .14, 'triangle', i * .11)); await tunggu(2600, s);
  const h = TL.heran(R, ram, poin); if (!h) return akhir(ids, R, segel);
  hasil.hidden = true; kamera(sosok.Toby.x, sosok.Toby.y - 130, 1.72); tulis(h[0], true); await tunggu(900, s); aksi.replaceChildren(tombol(h[1], 'utama', () => akhir(ids, R, segel)));
}
function akhir(ids, R, segel) {
  const n = segel.reduce((a, b) => a + b, 0), c = el('div', '', 'catatan'), k = el('div', '', 'kaki'), w = el('div'); ++sesi; aksi.replaceChildren(); tulis(''); hasil.hidden = true;
  c.append(el('p', R.catatan), el('p', 'Ditulis oleh seseorang yang memperhatikanmu.', 'kecil'));
  k.append(capSegel(segel, .5), el('p', n < LV.maks ? 'Ada cara yang lebih bersih. Kamu boleh mencarinya, atau menerima hasil ini.' : n === 3 ? 'Kamu mendapat tiga segel: menang tanpa jejak dan tanpa korban.' : 'Segel ketiga tidak bisa diraih dengan rencana apa pun. Kemenangan ini memang punya korban.'), tombol('Terima hasil ini', 'utama', () => { tutup.hidden = true; selesaiLevel({ ids, R, segel }); }));
  if (n < LV.maks) k.append(tombol('Cari cara lain', 'lain', () => { tutup.hidden = true; diam(balik()); }));
  w.append(c, k); tutup.className = 'akhir'; tutup.replaceChildren(w); tutup.hidden = false; gaduh(.15, .1);
}
/* Memasang level di panggung tanpa memulainya. Dipakai juga oleh adegan cerita di gedung sekolah. */
async function pasangLevel(id) { LV = ATURAN[id]; TL = TATA[id]; const m = INGAT[id] ||= { dibaca: {}, riwayat: {}, lihat: new Set() }; dibaca = m.dibaca; riwayat = m.riwayat; lihat = m.lihat; await pakaiSet('sekolah'); await isiKelas(); reset(0); }
const Level = { async main(id, baca) { saatBaca = baca || (() => { }); await pasangLevel(id); siapkanWajah(); return new Promise(r => { selesaiLevel = r; diam(ramal([])); }); } };
