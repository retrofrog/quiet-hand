/* Mesin level: memutar ramalan, memutar balik, lalu menjadikannya nyata. */
const $ = s => document.querySelector(s), app = $('#app'), aksi = $('#aksi'), tutup = $('#tutup');
let laju = 1, poin = { 1: 20, 4: 20 }, sosok = {}, sudah = {}, selesai = {}, sesi = 0;
const tunggu = (ms, s) => new Promise((r, j) => setTimeout(() => s === sesi ? r() : j('batal'), ms / laju));
const diam = p => p.catch(e => { if (e !== 'batal') throw e; });

/* ---------- suara ---------- */
let ctx, nyala = true;
function bunyi(f, lama = .1, keras = .12, jenis = 'triangle', tunda = 0) { if (!ctx || !nyala) return; const t = ctx.currentTime + tunda, o = ctx.createOscillator(), g = ctx.createGain(); o.type = jenis; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(keras, t); g.gain.exponentialRampToValueAtTime(.0001, t + lama); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + lama); }
function gaduh(lama = .5, keras = .4) { if (!ctx || !nyala) return; const b = ctx.createBuffer(1, ctx.sampleRate * lama, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = keras; s.buffer = b; s.connect(f).connect(g).connect(ctx.destination); s.start(); }
addEventListener('pointerdown', () => { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { /* tanpa suara */ } });
const ketukan = () => [0, .45, .62, 1.05].forEach(t => bunyi(190, .07, .1, 'sine', t));

/* ---------- gambar ---------- */
function tangan(k1, k3, putra) { return `<path d="M0 0V40" stroke="${k3}" stroke-width="14" stroke-linecap="round"/><path d="M0 0V40" stroke="${k1}" stroke-width="10.5" stroke-linecap="round"/><path d="M0-3V17" stroke="#7f8aa6" stroke-width="${putra ? 20 : 18}" stroke-linecap="round"/><path d="M0-3V16" stroke="#fdfdff" stroke-width="${putra ? 17 : 15}" stroke-linecap="round"/><g fill="${k1}" stroke="${k3}" stroke-width="1.6" stroke-linejoin="round"><path d="M-7 42Q-8 36 0 36Q8 36 7.5 43L7 54Q6.5 58 4.5 54L4 50L3 58Q1.5 61 .5 58L0 51L-1.5 58Q-3 60.500-4 57L-4 50L-6 53Q-8 55-8 51Z"/><path d="M7 41Q12 42 12 48Q11 51 9 49L6 46Z"/></g>`; }
/* Setiap bagian digambar sekali menjadi bitmap. Sesudah itu, peramban hanya menggeser gambar jadi, jadi tidak ada yang dihitung ulang. */
let skala = .4, tajam = 1.5;
const muat = svg => new Promise((r, j) => { const i = new Image(), u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); i.onload = () => { URL.revokeObjectURL(u); r(i); }; i.onerror = () => { URL.revokeObjectURL(u); j(new Error('gambar gagal dimuat')); }; i.src = u; });
async function lukis([isi, x, y, w, h], T = tajam) { const W = Math.round(w * T), H = Math.round(h * T), i = await muat(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${x} ${y} ${w} ${h}">${isi}</svg>`), c = document.createElement('canvas'); c.width = W; c.height = H; c.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; c.getContext('2d').drawImage(i, 0, 0, W, H); return c; }
const salin = c => { const d = c.cloneNode(); d.getContext('2d').drawImage(c, 0, 0); return d; };
const kotak = (kelas, ...isi) => { const d = document.createElement('div'); d.className = kelas; d.append(...isi); return d; };
const KEPALA = {};
const isiKepala = (n, e) => potret(n, true, e || undefined).replace('<svg ', '<svg x="-56" y="-218" width="112" height="116" overflow="visible" ').replace(/<path d="M178 214V262H222V214Z"[^>]*>/, '');
const kepala = (n, e = '') => KEPALA[`${n}/${e}`] ||= lukis([isiKepala(n, e), -90, -236, 180, 222]);
async function buatSosok(n) {
  const t = TOKOH[n], [k1, , k3] = KULIT[t.k], putri = t.p, pin = KELAS[n] === 1 ? '#25407f' : '#2f7a5c';
  const kaki = `<path d="M0 0V40" stroke="${putri ? k1 : '#20222c'}" stroke-width="${putri ? 11 : 16}"/><path d="M-9 48Q-10 38 0 38Q9 38 8 48Z" fill="#15161d"/>${putri ? '<path d="M0 26V40" stroke="#fff" stroke-width="12"/>' : ''}`;
  const badan = `${putri ? '<path d="M-20-62H20L30-26H-30Z" fill="#20222c" stroke="#0c0c12" stroke-width="2"/><path d="M-10-58L-14-28M0-58V-28M10-58L14-28" stroke="#3b3e50" stroke-width="2"/>' : '<path d="M-20-60H20V-42H-20Z" fill="#20222c"/>'}<path d="M-12-112Q-27-110-27-98L-22-56Q0-50 22-56L27-98Q27-110 12-112Z" fill="#fdfdff" stroke="#59637d" stroke-width="2.4"/><path d="M0-104V-54" stroke="#a9b3cb" stroke-width="2"/><path d="M-12-113L-3-101L0-106L3-101L12-113L6-118H-6Z" fill="#fff" stroke="#59637d" stroke-width="2"/><circle cx="14" cy="-92" r="4" fill="${pin}"/>`;
  const [K, B, L, H] = await Promise.all([lukis([kaki, -14, -8, 28, 60]), lukis([badan, -36, -122, 72, 102]), lukis([tangan(k1, k3, !putri), -16, -14, 32, 78]), kepala(n)]);
  const sendi = (kelas, x, y, c) => { const d = kotak(kelas, c); d.style.left = x + 'px'; d.style.top = y + 'px'; return d; }, kep = kotak('kepala', salin(H)), bd = B;
  const tubuh = kotak('tubuh', kotak('bayang'), sendi('kaki k1', -10, -48, K), sendi('kaki k2', 10, -48, salin(K)), ...(n === 'Ivy' ? [kep, bd] : [bd, kep]), sendi('l kiri', -24, -102, L), sendi('l kanan', 24, -102, salin(L)));
  sosok[n] = { el: kotak('sosok', tubuh), kep: kep.firstChild, x: 0, y: 0, p: '' }; $('#orang').append(sosok[n].el);
}
async function wajah(n, e = '') { const k = sosok[n]; k.e = e; const c = await kepala(n, e); if (k.e !== e) return; const g = k.kep.getContext('2d'); g.clearRect(0, 0, k.kep.width, k.kep.height); g.drawImage(c, 0, 0); }
function papan(k, nama, y) { const d = kotak('papan'); d.style.top = y + 'px'; if (k === 4) d.style.rotate = '-1.4deg'; d.innerHTML = `<b>${nama}</b><span id="coret${k}">${Array.from({ length: 20 }, (_, i) => `<i class="coret${i % 5 === 4 ? ' miring' : ''}" style="left:${24 + Math.floor(i / 5) * 42 + (i % 5 === 4 ? 9 : i % 5 * 7)}px"></i>`).join('')}</span><em id="poin${k}" class="poin">20</em>`; return d; }
function ukur() { const k = $('#panggung').getBoundingClientRect(); skala = Math.min(k.width / 1000, k.height / 1040) || .4; kamera(...posisi); }
async function bangun() {
  let a = 7; const acak = () => (a = (a * 16807) % 2147483647) / 2147483647, b = $('#bintang'), D = Math.min(devicePixelRatio || 1, 2), W = b.width = Math.round(innerWidth * D), H = b.height = Math.round(innerHeight * D), g = b.getContext('2d');
  for (let i = 0; i < 130; i++) { g.globalAlpha = .25 + acak() * .7; g.fillStyle = '#fff'; g.beginPath(); g.arc(acak() * W, acak() * H * .65, (.6 + acak() * 1.1) * D, 0, 7); g.fill(); }
  const k = $('#panggung').getBoundingClientRect(); skala = Math.min(k.width / 1000, k.height / 1040) || .4; tajam = Math.min(2.2, Math.max(1.1, skala * 1.9 * D));
  const [jauh, rumah, rak, m1, m4, gembok, tempel, kertas] = await Promise.all([lukis(Gedung.jauh, Math.max(.35, tajam * .4)), lukis(Gedung.rumah), lukis(Gedung.rak), lukis(Gedung.meja(1)), lukis(Gedung.meja(0)), lukis(Gedung.gembok), lukis(Gedung.tempel), lukis(Gedung.kertas)]);
  Object.entries({ rak, gembok, tempel, kertas }).forEach(([id, c]) => c.id = id);
  const toby = kotak('milik'); toby.textContent = 'milik Toby';
  const dunia = kotak('', jauh, rumah, papan(1, 'Kelas Satu', 160), papan(4, 'Kelas Empat', 644), toby, gembok, tempel, rak, Object.assign(kotak(''), { id: 'orang' }));
  dunia.id = 'dunia'; for (const n in MULAI) { const [x, q] = MULAI[n], m = kotak(`meja ${q === 1 ? 'satu' : ''} ${n === 'Noah' ? 'aku' : ''}`, salin(q === 1 ? m1 : m4), Object.assign(document.createElement('span'), { textContent: n })); m.style.left = x + 'px'; m.style.top = LANTAI[q] + 'px'; dunia.append(m); }
  dunia.append(kertas, Object.assign(kotak(''), { id: 'sorot' }), Object.assign(kotak(''), { id: 'ucapan' })); $('#panggung').replaceChildren(dunia); dunia.style.transition = 'none'; kamera(); void dunia.offsetWidth; dunia.style.transition = '';
  await Promise.all(Object.keys(MULAI).map(buatSosok)); reset(0); addEventListener('resize', ukur);
  /* ekspresi yang dipakai disiapkan sebelum diperlukan */
  for (const r of Object.values(RENCANA)) for (const [c, n, e] of r.langkah) if (c === 'e') await kepala(n, e);
}
function letak(n, x, y, ms) { const s = sosok[n]; s.x = x; s.y = y; s.el.style.transitionDuration = `${ms}ms`; s.el.style.transform = `translate3d(${x}px, ${y}px, 0)`; }
function pose(n, p = '', tambah = '') { sosok[n].p = p; sosok[n].el.className = `sosok ${p} ${tambah}`; }
function setPoin() { for (const k of [1, 4]) { $('#poin' + k).textContent = poin[k]; document.querySelectorAll(`#coret${k} .coret`).forEach((c, i) => c.classList.toggle('hapus', i >= poin[k])); } }
/* Kamera mendekat ke titik (x, y). Tanpa isi, kamera memperlihatkan seluruh gedung. */
let posisi = [], tampak = [0, 1000];
function kamera(x, y, z = 1) {
  posisi = [x, y, z]; if (!$('#dunia')) return; const k = $('#panggung').getBoundingClientRect(), T = Math.max(1040, k.height / skala), tegak = T > 1250, d = $('#dunia').style, geser = (k.width - 1000 * skala) / 2; let tx = 0, ty = 0; d.transitionDuration = `${.75 / Math.min(laju, 2)}s`;
  if (z === 1) ty = tegak && /ramalan|nyata/.test(app.className) && !aksi.children.length ? (T - 1040) * .5 : 0;
  else { if (tegak) z *= 1.28; tx = Math.min(0, Math.max(1000 - 1000 * z, 500 - x * z)); ty = 1060 * z > T ? Math.min(60, Math.max(T - 1060 * z, T * .52 - y * z)) : (T - 1060 * z) / 2; }
  tampak = [(-tx - geser / skala) / z, (1000 - tx + geser / skala) / z];
  d.transform = `translate3d(${(geser + tx * skala).toFixed(1)}px, ${(ty * skala).toFixed(1)}px, 0) scale(${(z * skala).toFixed(4)})`;
}
function reset(ms) { kamera(); for (const n in MULAI) { const [x, k] = MULAI[n]; letak(n, x, LANTAI[k], ms); pose(n); wajah(n); } poin = { 1: 20, 4: 20 }; setPoin(); $('#rak').classList.remove('jatuh'); for (const i of ['gembok', 'tempel']) $('#' + i).style.opacity = 0; $('#kertas').style.opacity = 1; $('#ucapan').innerHTML = ''; $('#sorot').innerHTML = ''; $('#skor').innerHTML = ''; maju(0); }
function maju(f) { $('#rel i').style.width = $('#rel b').style.left = `${f * 100}%`; $('#waktu').textContent = `Jam ke-${20 + Math.round(f * 4)}`; }

/* ---------- memutar langkah ---------- */
function tulis(t, hati) { $('#teks').innerHTML = '<span></span>'; $('#teks span').textContent = t; $('#teks').className = hati ? 'hati' : ''; }
async function jalan(n, ke, s) {
  const [x, k] = ke === 'kursi' ? MULAI[n] : TITIK[ke], o = sosok[n], y = LANTAI[k], ms = Math.max(260, Math.hypot(x - o.x, y - o.y) * 1.7), p = o.p;
  kamera((x + o.x) / 2, (y + o.y) / 2 - 90, Math.abs(y - o.y) > 50 ? 1.12 : 1.4); pose(n, p, 'jalan'); letak(n, x, y, ms / laju); for (let t = 0; t < ms; t += 300) setTimeout(() => s === sesi && bunyi(95, .05, .07, 'sine'), t / laju); await tunggu(ms, s); pose(n, p);
}
async function ucap(n, t, s) {
  const k = KELAS[n], o = sosok[n]; kamera(o.x, o.y - 150, 1.72); await tunggu(380, s); pose(n, o.p, 'bicara');
  const isi = t.split(' '), g = kotak('gelembung'), ekor = kotak('ekor'), teks = document.createElement('span'), bayangan = document.createElement('span'); teks.id = 'kalimat'; bayangan.textContent = t; bayangan.className = 'ukuran'; g.append(bayangan, teks); $('#ucapan').replaceChildren(g, ekor);
  const w = g.offsetWidth, x = Math.max(tampak[0] + 10, Math.min(tampak[1] - w - 10, o.x - w / 2)), y = o.y - 300; g.style.left = x + 'px'; g.style.top = y + 'px'; ekor.style.left = o.x - 14 + 'px'; ekor.style.top = y + 50 + 'px';
  const p = $('#poin' + k); p.classList.add('turun');
  for (const [i, q] of isi.entries()) {
    teks.textContent = isi.slice(0, i + 1).join(' '); const b = kata(q); if (b) { poin[k] = Math.max(0, poin[k] - b); setPoin(); bunyi(k === 1 ? 330 : 250, .09, .2, 'square'); const u = kotak('kurang'); u.textContent = '-1'; u.style.left = x + 20 + (w - 60) * i / Math.max(1, isi.length - 1) + 'px'; u.style.top = y - 52 + 'px'; $('#ucapan').append(u); } await tunggu(270, s);
  }
  await tunggu(520, s); pose(n, o.p); p.classList.remove('turun'); $('#ucapan').innerHTML = '';
}
const KHUSUS = {
  rak: async s => { kamera(640, 850, 1.5); await tunggu(300, s); $('#rak').classList.add('jatuh'); await tunggu(330, s); gaduh(.7, .6); const g = $('#panggung'); g.classList.add('guncang'); setTimeout(() => g.classList.remove('guncang'), 320); await tunggu(500, s); },
  ambil: async s => { kamera(400, 850, 1.72); await tunggu(700, s); $('#kertas').style.opacity = 0; bunyi(900, .05, .08); await tunggu(450, s); },
  tempel: async s => { kamera(820, 380, 1.72); $('#tempel').style.opacity = 1; bunyi(500, .06, .15); await tunggu(900, s); },
  kunci: async s => { kamera(760, 880, 1.72); await tunggu(500, s); $('#gembok').style.opacity = 1; bunyi(700, .05, .15, 'square'); bunyi(420, .07, .15, 'square', .1); await tunggu(700, s); } };
async function putar(id, nyata) {
  const s = ++sesi, L = RENCANA[id].langkah; aksi.replaceChildren(); app.className = nyata ? 'nyata' : 'ramalan'; $('#mode').textContent = nyata ? 'Kenyataan' : 'Ramalan Noah'; reset(0); await tunggu(600, s);
  for (const [i, [c, a, b]] of L.entries()) {
    maju((i + 1) / L.length);
    if (c === 'j') await jalan(a, b, s); else if (c === 'p') { pose(a, b); await tunggu(260, s); } else if (c === 'e') { wajah(a, b); await tunggu(120, s); } else if (c === 't') await tunggu(a, s); else if (c === 'n') { if (i === L.length - 1) kamera(); tulis(a, true); await tunggu(900 + a.length * 25, s); } else if (c === 'x') await KHUSUS[a](s);
    else if (c === 'u') { if (nyata && a === 'Toby') { kamera(sosok.Toby.x, sosok.Toby.y - 130, 1.72); await tunggu(400, s); pose('Toby', 'ketuk'); ketukan(); await tunggu(1700, s); pose('Toby'); } else await ucap(a, b, s); }
  }
  await tunggu(300, s);
}
const el = (t, h, k) => { const e = document.createElement(t); e.innerHTML = h; if (k) e.className = k; return e; };
const tombol = (t, k, f) => { const b = el('button', t, k); b.onclick = f; return b; };
function skor(w, ket) { kamera(); $('#skor').className = w ? 'menang' : 'kalah'; $('#skor').innerHTML = `<b>${poin[4]} : ${poin[1]}</b><span>${ket}</span>`; }

async function ramal(id) {
  await putar(id); const w = poin[4] > poin[1]; sudah[id] = w ? 'menang' : 'kalah'; skor(w, w ? 'Kita menang' : 'Kita kalah'); if (w) [523, 659, 784].forEach((f, i) => bunyi(f, .35, .14, 'triangle', i * .1)); else bunyi(150, .5, .16, 'sawtooth');
  tulis(w ? RENCANA[id].harga : 'Untungnya, ini belum terjadi.');
  aksi.replaceChildren(...[w && tombol('Jadikan nyata', 'utama', () => diam(wujudkan(id))), tombol('Putar balik', w ? 'lain' : 'utama', () => diam(balik()))].filter(Boolean));
}
async function balik() { const s = ++sesi; aksi.replaceChildren(); app.classList.add('putar'); [620, 540, 460, 380, 300, 240].forEach((f, i) => bunyi(f, .1, .09, 'triangle', i * .1)); reset(700 / laju); await tunggu(820, s); app.classList.remove('putar'); pilih(); }

const IKON = { kertas: () => '<svg viewBox="0 0 68 68"><path d="M17 15l32-4 5 40-32 5z" fill="#fffdf4"/><path d="M25 25l20-3M26 33l20-3M27 41l13-2" stroke="#e4483f" stroke-width="3.500" stroke-linecap="round"/></svg>', pintu: () => '<svg viewBox="0 0 68 68"><path d="M24 31v-7q10-15 20 0v7" fill="none" stroke="#f7f1e1" stroke-width="5"/><rect x="18" y="31" width="32" height="25" rx="5" fill="#ffcb66"/><path d="M34 39v8" stroke="#7a5210" stroke-width="5" stroke-linecap="round"/></svg>', marcus: () => potret('Marcus', true), toby: () => potret('Toby', true) };
const TANDA = { menang: '<svg viewBox="0 0 14 14"><path d="M2 7l4 4 6-8" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>', kalah: '<svg viewBox="0 0 14 14"><path d="M3 3l8 8M11 3l-8 8" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/></svg>' };
const AREA = { kertas: [452, 985, 56, 30], marcus: [651, 880, 74, 128], toby: [519, 880, 74, 128], pintu: [770, 882, 44, 124] };
function pilih() {
  const s = ++sesi, ids = ['kertas', 'marcus', 'toby', 'pintu']; app.className = 'kini'; $('#mode').textContent = 'Sekarang'; reset(0); tulis(Object.keys(sudah).length > 1 ? 'Apa lagi yang bisa kuubah?' : 'Ini belum terjadi. Aku hanya perlu mengubah satu hal kecil.', true);
  const baris = ids.map(id => { const b = tombol(`<i>${IKON[id]()}</i>${RENCANA[id].nama}${sudah[id] ? `<u>${TANDA[sudah[id]]}</u>` : ''}`, `benda ${sudah[id] || ''}`, () => ambil(id)); b.dataset.id = id; b.setAttribute('aria-label', RENCANA[id].nama + (sudah[id] ? `, ramalan ${sudah[id]}` : '')); return b; });
  const lihat = tombol('Lihat masa depan', 'utama', () => diam(ramal(lihat.dataset.id))); aksi.replaceChildren(...baris);
  $('#sorot').innerHTML = ids.map(id => { const [x, y, a, b] = AREA[id]; return `<button class="sorot" data-id="${id}" tabindex="-1" aria-hidden="true" style="left:${x - a}px;top:${y - b}px;width:${a * 2}px;height:${b * 2}px"></button>`; }).join('');
  function ambil(id) { bunyi(520, .07, .1); lihat.dataset.id = id; document.querySelectorAll('[data-id]').forEach(x => x.classList.toggle('pilih', x !== lihat && x.dataset.id === id)); tulis(RENCANA[id].ket, true); if (!lihat.isConnected) aksi.append(lihat); }
  $('#sorot').querySelectorAll('.sorot').forEach(g => g.onclick = () => ambil(g.dataset.id));
  const ketuk = () => { if (s !== sesi) return; pose('Toby', 'ketuk'); ketukan(); setTimeout(() => s === sesi && pose('Toby'), 1300); setTimeout(ketuk, 9000); }; setTimeout(ketuk, 3500);
}
async function wujudkan(id) {
  const r = RENCANA[id]; await putar(id, true); const s = sesi, ramalan = poin[4] - r.toby; skor(true, 'Kita menang'); tulis('Semua orang bersorak tanpa suara.'); [523, 659, 784, 1047].forEach((f, i) => bunyi(f, .4, .14, 'triangle', i * .11)); await tunggu(2200, s);
  $('#skor').innerHTML = ''; kamera(sosok.Toby.x, sosok.Toby.y - 130, 1.72); tulis(`Aneh. Aku meramalkan ${ramalan} poin, bukan ${poin[4]}. Toby tidak mengucapkan satu kata pun.`, true); await tunggu(900, s);
  aksi.replaceChildren(tombol('Mungkin hanya kebetulan', 'utama', () => akhir(id)));
}
function akhir(id) {
  selesai[id] = 1; const r = RENCANA[id], sisa = ['kertas', 'marcus'].filter(k => !selesai[k]).length, c = el('div', '', 'catatan'), k = el('div', `<p>${sisa ? 'Ada satu cara lain untuk menang. Harganya berbeda.' : 'Kamu sudah menemukan kedua cara untuk menang.'}</p>`, 'kaki'); aksi.replaceChildren(); tulis('');
  c.append(el('p', r.catatan), el('p', 'Ditulis oleh seseorang yang memperhatikanmu.', 'kecil')); k.append(tombol(sisa ? 'Cari cara lain' : 'Main lagi', 'utama', () => { tutup.hidden = true; if (sisa) diam(balik()); else { sudah = {}; selesai = {}; pembuka(); } }));
  const w = el('div', ''); w.append(c, k); tutup.className = 'akhir'; tutup.replaceChildren(w); tutup.hidden = false; gaduh(.15, .1);
}
let siap; const jadi = new Promise(r => siap = r);
function pembuka() {
  ++sesi; app.className = ''; $('#mode').textContent = ''; if ($('#dunia')) reset(0); tulis(''); aksi.replaceChildren(); const d = el('div', '<h1>Ujian Diam</h1><p>Setiap kata mengurangi satu poin. Kamu bisa melihat masa depan, lalu mengubah satu hal kecil.</p>', 'judul');
  d.append(tombol('Mulai', 'utama', async e => { e.currentTarget.disabled = true; await jadi; tutup.hidden = true; diam(ramal('awal')); })); tutup.className = 'awal'; tutup.replaceChildren(d); tutup.hidden = false;
}
$('#cepat').onclick = () => { laju = laju === 1 ? 2 : laju === 2 ? 4 : 1; $('#cepat').textContent = `${laju}x`; };
$('#suara').onclick = () => { nyala = !nyala; $('#suara').classList.toggle('senyap', !nyala); };
pembuka(); bangun().then(() => siap(), e => { tulis('Gambar gagal dimuat. Muat ulang halaman ini.'); console.error(e); });
