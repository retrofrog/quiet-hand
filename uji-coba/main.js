/* Mesin level Ujian Diam: membaca orang, memilih paling banyak dua perubahan, melihat ramalan kapur, lalu menjadikannya nyata. */
const $ = s => document.querySelector(s), app = $('#app'), aksi = $('#aksi'), tutup = $('#tutup'), hasil = $('#hasil'), SIMPAN = 'quiet-hand-uji-segel';
let laju = 1, kebut = 1, poin = { 1: 20, 4: 20 }, sosok = {}, sesi = 0, pilihan = [], dibaca = {}, riwayat = {}, terbaik = 0;
try { terbaik = +localStorage.getItem(SIMPAN) || 0; } catch { /* penyimpanan dimatikan */ }
const lihat = new Set();
const tunggu = (ms, s) => new Promise((r, j) => setTimeout(() => s === sesi ? r() : j('batal'), ms / (laju * kebut)));
const diam = p => p.catch(e => { if (e !== 'batal') throw e; });
const el = (t, h = '', k = '') => { const e = document.createElement(t); e.innerHTML = h; if (k) e.className = k; return e; };
const tombol = (h, k, f) => { const b = el('button', h, k); b.type = 'button'; b.onclick = f; return b; };
const kotak = (k, ...isi) => { const d = document.createElement('div'); d.className = k; d.append(...isi); return d; };
const getar = p => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(p); } catch { /* tidak didukung */ } };

/* ---------- suara dan getaran ---------- */
let ctx, nyala = true;
function bunyi(f, lama = .1, keras = .12, jenis = 'triangle', tunda = 0) { if (!ctx || !nyala) return; const t = ctx.currentTime + tunda, o = ctx.createOscillator(), g = ctx.createGain(); o.type = jenis; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(keras, t); g.gain.exponentialRampToValueAtTime(.0001, t + lama); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + lama); }
function gaduh(lama = .5, keras = .4, nada = 900) { if (!ctx || !nyala) return; const b = ctx.createBuffer(1, ctx.sampleRate * lama, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = nada; g.gain.value = keras; s.buffer = b; s.connect(f).connect(g).connect(ctx.destination); s.start(); }
addEventListener('pointerdown', () => { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { /* tanpa suara */ } });
const ketukan = () => { [0, .45, .62, 1.05].forEach(t => bunyi(190, .07, .1, 'sine', t)); getar([35, 415, 35, 135, 35, 395, 35]); };

/* ---------- gambar: setiap bagian dirender sekali, dalam versi warna (w) dan versi kapur (k) ---------- */
let skala = .4, tajam = 1.5;
const muat = svg => new Promise((r, j) => { const i = new Image(), u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); i.onload = () => { URL.revokeObjectURL(u); r(i); }; i.onerror = () => { URL.revokeObjectURL(u); j(new Error('gambar gagal dimuat')); }; i.src = u; });
async function lukis([isi, x, y, w, h], T = tajam) { const W = Math.round(w * T), H = Math.round(h * T), i = await muat(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${x} ${y} ${w} ${h}">${isi}</svg>`), c = document.createElement('canvas'); c.width = W; c.height = H; c.className = 'w'; c.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; c.getContext('2d').drawImage(i, 0, 0, W, H); return c; }
/* Versi kapur: garis tepi gambar dicari dengan menggeser gambar terhadap dirinya sendiri, lalu digambar putih di atas biru papan tulis. */
function kapurkan(src, latar = '#000') {
  const W = src.width, H = src.height, buat = () => Object.assign(document.createElement('canvas'), { width: W, height: H }), d = Math.max(1, Math.round(W / parseFloat(src.style.width) * 1.1));
  const A = buat(), a = A.getContext('2d'); a.fillStyle = latar; a.fillRect(0, 0, W, H); a.drawImage(src, 0, 0);
  const tepi = (dx, dy) => { const c = buat(), g = c.getContext('2d'); g.drawImage(A, 0, 0); g.globalCompositeOperation = 'difference'; g.drawImage(A, dx, dy); return c; };
  const E = tepi(d, 0), e = E.getContext('2d'); e.globalCompositeOperation = 'lighten'; e.drawImage(tepi(0, d), 0, 0);
  e.globalCompositeOperation = 'source-over'; e.fillStyle = '#000'; e.fillRect(0, 0, d, H); e.fillRect(0, 0, W, d);
  e.globalCompositeOperation = 'lighter'; for (let i = 0; i < 2; i++) e.drawImage(E, 0, 0);
  e.globalCompositeOperation = 'saturation'; e.fillStyle = '#888'; e.fillRect(0, 0, W, H);
  const K = buat(), k = K.getContext('2d'); k.fillStyle = '#17265a'; k.fillRect(0, 0, W, H); k.globalCompositeOperation = 'screen'; k.drawImage(E, 0, 0); k.globalCompositeOperation = 'destination-in'; k.drawImage(src, 0, 0);
  K.className = 'k'; K.style.cssText = src.style.cssText; return K;
}
const dua = async (spec, T, latar) => { const c = await lukis(spec, T); return [c, kapurkan(c, latar)]; };
const salin = (c, cermin) => { const d = c.cloneNode(), g = d.getContext('2d'); if (cermin) { g.translate(c.width, 0); g.scale(-1, 1); } g.drawImage(c, 0, 0); return d; };
const KEPALA = {};
const kepala = (n, e = '') => KEPALA[`${n}/${e}`] ||= dua(Boneka.kepala(n, e), tajam, '#7d7d7d');
async function buatSosok(n) {
  const [badan, lengan, kep] = await Promise.all([dua(Boneka.badan(n), tajam, '#7d7d7d'), dua(Boneka.lengan(n), tajam, '#7d7d7d'), kepala(n)]);
  const sendi = (kelas, x, y, cs, cermin) => { const d = kotak(kelas, ...cs.map(c => salin(c, cermin))); d.style.left = x + 'px'; d.style.top = y + 'px'; return d; };
  const kp = sendi('kepala', 0, -158, kep), bd = kotak('badan', ...badan), tubuh = kotak('tubuh', kotak('bayang'), ...(n === 'Ivy' ? [kp, bd] : [bd, kp]), sendi('l kiri', -25, -106, lengan, true), sendi('l kanan', 25, -106, lengan));
  sosok[n] = { el: kotak('sosok', tubuh), kw: kp.children[0], kk: kp.children[1], x: 0, y: 0, p: '', e: '' }; $('#orang').append(sosok[n].el);
}
async function wajah(n, e = '') { const o = sosok[n]; if (o.e === e) return; o.e = e; const [w, k] = await kepala(n, e); if (o.e !== e) return; for (const [c, src] of [[o.kw, w], [o.kk, k]]) { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0); } }
/* Wajah di dalam lingkaran, untuk ikon, kartu sifat, dan rantai. */
function bulat(n, d, e = '') { const s = el('span', '', 'bulat'), c = document.createElement('canvas'); s.style.width = s.style.height = d + 'px'; c.style.cssText = `width:${d * 2.1}px;left:${-.55 * d}px;top:${-.39 * d}px`; kepala(n, e).then(([w]) => { c.width = w.width; c.height = w.height; c.getContext('2d').drawImage(w, 0, 0); }); s.append(c); return s; }
function papan(k, nama, y) { const d = kotak('papan'); d.style.top = y + 'px'; if (k === 4) d.style.rotate = '-1.4deg'; d.innerHTML = `<b>${nama}</b><span id="coret${k}">${Array.from({ length: 20 }, (_, i) => `<i class="coret${i % 5 === 4 ? ' miring' : ''}" style="left:${24 + Math.floor(i / 5) * 42 + (i % 5 === 4 ? 9 : i % 5 * 7)}px"></i>`).join('')}</span><em id="poin${k}" class="poin">20</em>`; return d; }
function ukur() { const k = $('#panggung').getBoundingClientRect(); skala = Math.min(k.width / 1000, k.height / 1040) || .4; kamera(...posisi); }
async function bangun() {
  let a = 7; const acak = () => (a = (a * 16807) % 2147483647) / 2147483647, b = $('#bintang'), D = Math.min(devicePixelRatio || 1, 2), W = b.width = Math.round(innerWidth * D), H = b.height = Math.round(innerHeight * D), g = b.getContext('2d');
  for (let i = 0; i < 110; i++) { g.globalAlpha = .2 + acak() * .6; g.fillStyle = '#fff'; g.beginPath(); g.arc(acak() * W, acak() * H * .6, (.5 + acak()) * D, 0, 7); g.fill(); }
  const k = $('#panggung').getBoundingClientRect(); skala = Math.min(k.width / 1000, k.height / 1040) || .4; tajam = Math.min(2.2, Math.max(1.1, skala * 1.9 * D));
  const lapis = async (id, spec) => { const d = kotak('lapis', ...await dua(spec)); d.id = id; return d; };
  const [jauh, rumah, m1, m4, rak, gembok, tempel, kertas, jendela] = await Promise.all([dua(Gedung.jauh, Math.max(.35, tajam * .4)), dua(Gedung.rumah), dua(Gedung.meja(1), tajam, '#7d7d7d'), dua(Gedung.meja(0), tajam, '#7d7d7d'), lapis('rak', Gedung.rak), lapis('gembok', Gedung.gembok), lapis('tempel', Gedung.tempel), lapis('kertas', Gedung.kertas), lapis('jendela', Gedung.jendela)]);
  const milik = kotak('milik'), hembus = kotak('hembus', el('i'), el('i'), el('i')), beri = id => Object.assign(kotak(''), { id }); milik.textContent = 'milik Toby';
  const dunia = kotak('', ...jauh, ...rumah, papan(1, 'Kelas Satu', 160), papan(4, 'Kelas Empat', 644), milik, jendela, hembus, gembok, tempel, rak, beri('orang')); dunia.id = 'dunia';
  for (const n in MULAI) { const [x, q] = MULAI[n], m = kotak(`meja ${q === 1 ? 'satu' : ''} ${n === 'Noah' ? 'aku' : ''}`, ...(q === 1 ? m1 : m4).map(c => salin(c)), Object.assign(el('span'), { textContent: n })); m.style.left = x + 'px'; m.style.top = LANTAI[q] + 'px'; dunia.append(m); }
  dunia.append(kertas, beri('sorot'), beri('ucapan')); $('#panggung').replaceChildren(dunia);
  await Promise.all(Object.keys(MULAI).map(buatSosok)); dunia.style.transition = 'none'; reset(0); void dunia.offsetWidth; dunia.style.transition = ''; addEventListener('resize', ukur);
}
/* Ekspresi lain disiapkan sedikit demi sedikit saat layar sedang tenang. */
async function siapkanWajah() { const jeda = () => new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 400 })); for (const e of ['kaget', 'marah', 'senang', 'sedih']) for (const n in MULAI) { await jeda(); await kepala(n, e); } }
function letak(n, x, y, ms) { const s = sosok[n]; s.x = x; s.y = y; s.el.style.transitionDuration = `${ms}ms`; s.el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.14)`; }
function pose(n, p = '', tambah = '') { const o = sosok[n]; o.p = p; o.el.className = `sosok n-${n.toLowerCase()} ${p ? 'p-' + p : ''} ${tambah}`; }
function setPoin() { for (const k of [1, 4]) { $('#poin' + k).textContent = poin[k]; document.querySelectorAll(`#coret${k} .coret`).forEach((c, i) => c.classList.toggle('hapus', i >= poin[k])); } }
function kurangi(k, b) { poin[k] = Math.max(0, poin[k] - b); setPoin(); bunyi(k === 1 ? 330 : 250, .09, .2, 'square'); getar(14); }
/* Kamera mendekat ke titik (x, y). Tanpa isi, kamera memperlihatkan seluruh gedung. */
let posisi = [], tampak = [0, 1000];
function kamera(x, y, z = 1) {
  posisi = [x, y, z]; if (!$('#dunia')) return; const k = $('#panggung').getBoundingClientRect(), T = Math.max(1040, k.height / skala), tegak = T > 1250, d = $('#dunia').style, geser = (k.width - 1000 * skala) / 2; let tx = 0, ty = 0; d.transitionDuration = `${.75 / Math.min(laju * kebut, 3)}s`;
  if (z === 1) ty = tegak && /ramalan|nyata/.test(app.className) && hasil.hidden && !aksi.children.length ? (T - 1040) * .5 : 0;
  else { if (tegak) z *= 1.28; tx = Math.min(0, Math.max(1000 - 1000 * z, 500 - x * z)); ty = 1060 * z > T ? Math.min(60, Math.max(T - 1060 * z, T * .52 - y * z)) : (T - 1060 * z) / 2; }
  tampak = [(-tx - geser / skala) / z, (1000 - tx + geser / skala) / z];
  d.transform = `translate3d(${(geser + tx * skala).toFixed(1)}px, ${(ty * skala).toFixed(1)}px, 0) scale(${(z * skala).toFixed(4)})`;
}
function reset(ms) {
  hasil.hidden = true; $('#potong').hidden = true; for (const n in MULAI) { const [x, k] = MULAI[n]; letak(n, x, LANTAI[k], ms); pose(n); wajah(n); } poin = { 1: 20, 4: 20 }; setPoin();
  $('#rak').classList.remove('jatuh'); $('#tempel').classList.remove('terbang'); $('.hembus').classList.remove('tiup'); for (const i of ['gembok', 'tempel', 'jendela']) $('#' + i).style.opacity = 0; $('#kertas').style.opacity = 1; $('#ucapan').replaceChildren(); $('#sorot').replaceChildren(); maju(0); kamera();
}
function maju(f) { $('#rel i').style.width = $('#rel b').style.left = `${f * 100}%`; $('#waktu').textContent = `Jam ke-${20 + Math.round(f * 4)}`; }

/* ---------- memutar langkah ---------- */
function tulis(t, hati) { const k = $('#teks'); k.className = hati ? 'hati' : ''; k.innerHTML = '<span></span>'; k.firstChild.textContent = t; }
function kartu(n) { const k = $('#teks'), s = el('span'); k.className = 'kartu'; s.append(Object.assign(el('b'), { textContent: n }), SIFAT[n]); k.replaceChildren(bulat(n, 66), s); }
async function jalan(n, ke, s) {
  const [x, k] = ke === 'kursi' ? MULAI[n] : TITIK[ke], o = sosok[n], y = LANTAI[k], ms = Math.max(260, Math.hypot(x - o.x, y - o.y) * 1.7), p = o.p;
  kamera((x + o.x) / 2, (y + o.y) / 2 - 90, Math.abs(y - o.y) > 50 ? 1.12 : 1.4); pose(n, p, 'jalan'); letak(n, x, y, ms / (laju * kebut)); for (let t = 0; t < ms; t += 300) setTimeout(() => s === sesi && bunyi(95, .05, .07, 'sine'), t / (laju * kebut)); await tunggu(ms, s); pose(n, p);
}
async function ucap(n, t, s) {
  const k = KELAS[n], o = sosok[n]; kamera(o.x, o.y - 150, 1.72); await tunggu(380, s); pose(n, o.p, 'bicara');
  const isi = t.split(' '), g = kotak('gelembung'), ekor = kotak('ekor'), teks = el('span'), ukuran = el('span', '', 'ukuran'); teks.id = 'kalimat'; ukuran.textContent = t; g.append(ukuran, teks); $('#ucapan').replaceChildren(g, ekor);
  const w = g.offsetWidth, x = Math.max(tampak[0] + 10, Math.min(tampak[1] - w - 10, o.x - w / 2)), y = o.y - 346; g.style.left = x + 'px'; g.style.top = y + 'px'; ekor.style.left = o.x - 14 + 'px'; ekor.style.top = y + 50 + 'px';
  const p = $('#poin' + k); p.classList.add('turun');
  for (const [i, q] of isi.entries()) { teks.textContent = isi.slice(0, i + 1).join(' '); if (kata(q)) { kurangi(k, kata(q)); const u = kotak('kurang'); u.textContent = '-1'; u.style.left = x + 20 + (w - 60) * i / Math.max(1, isi.length - 1) + 'px'; u.style.top = y - 52 + 'px'; $('#ucapan').append(u); } await tunggu(270, s); }
  await tunggu(520, s); pose(n, o.p); p.classList.remove('turun'); $('#ucapan').replaceChildren();
}
/* Ucapan penting: wajah pembicara muncul besar, dan kamera memperlihatkan papan tulis kelasnya. */
async function sorotan(n, t, s) {
  const k = KELAS[n], o = sosok[n], P = $('#potong'), [w] = await kepala(n, o.e), muka = salin(w), tx = el('div', `<b>${n}</b><span></span>`); muka.style.cssText = ''; muka.className = '';
  kamera(412, k === 1 ? 225 : 709, 1.5); P.className = 'kelas' + k; P.replaceChildren(muka, tx); P.hidden = false; getar(40); gaduh(.18, .2, 2400); pose(n, o.p, 'bicara'); await tunggu(420, s);
  const p = $('#poin' + k), isi = t.split(' '); p.classList.add('turun');
  for (const [i, q] of isi.entries()) { tx.lastChild.textContent = isi.slice(0, i + 1).join(' '); if (kata(q)) kurangi(k, kata(q)); await tunggu(330, s); }
  await tunggu(700, s); p.classList.remove('turun'); pose(n, o.p); P.hidden = true;
}
const KHUSUS = {
  rak: async s => { kamera(640, 850, 1.5); await tunggu(300, s); $('#rak').classList.add('jatuh'); await tunggu(330, s); gaduh(.7, .6); getar(120); const g = $('#panggung'); g.classList.add('guncang'); setTimeout(() => g.classList.remove('guncang'), 320); await tunggu(500, s); },
  ambil: async s => { kamera(400, 850, 1.72); await tunggu(700, s); $('#kertas').style.opacity = 0; bunyi(900, .05, .08); await tunggu(450, s); },
  tempel: async s => { kamera(820, 380, 1.72); $('#tempel').style.opacity = 1; bunyi(500, .06, .15); await tunggu(900, s); },
  kunci: async s => { kamera(760, 880, 1.72); await tunggu(500, s); $('#gembok').style.opacity = 1; bunyi(700, .05, .15, 'square'); bunyi(420, .07, .15, 'square', .1); getar(25); await tunggu(700, s); },
  terkunci: async s => { kamera(770, 880, 1.6); [0, .12, .24].forEach(t => bunyi(160, .06, .18, 'square', t)); getar([25, 90, 25, 90, 25]); await tunggu(800, s); },
  jendela: async s => { kamera(860, 240, 1.6); await tunggu(500, s); $('#jendela').style.opacity = 1; $('.hembus').classList.add('tiup'); gaduh(1.2, .12, 500); await tunggu(900, s); },
  angin: async s => { kamera(840, 330, 1.72); await tunggu(400, s); $('.hembus').classList.remove('tiup'); void $('.hembus').offsetWidth; $('.hembus').classList.add('tiup'); gaduh(1.2, .16, 500); $('#tempel').classList.add('terbang'); await tunggu(1300, s); },
  simpan: async s => { kamera(820, 380, 1.72); await tunggu(350, s); $('#tempel').style.opacity = 0; bunyi(300, .08, .12); await tunggu(500, s); } };
async function putar(R, nyata) {
  const s = ++sesi, L = berlaku(R.langkah, nyata); let ketuk = 0; aksi.replaceChildren(); app.className = nyata ? 'nyata' : 'ramalan'; $('#mode').textContent = nyata ? 'Kenyataan' : 'Ramalan Noah'; reset(0); tulis(''); await tunggu(650, s);
  for (const [i, st] of L.entries()) {
    const [c, a, b] = st, kunci = JSON.stringify(st.slice(0, 3)), toby = nyata && a === 'Toby' && /u/i.test(c), lama = lihat.has(kunci) && !toby; lihat.add(kunci); kebut = lama ? 5 : 1; $('#maju').hidden = !lama; maju((i + 1) / L.length);
    if (c === 'j') await jalan(a, b, s); else if (c === 'p') { pose(a, b); await tunggu(260, s); } else if (c === 'e') { wajah(a, b); await tunggu(120, s); } else if (c === 't') await tunggu(a, s); else if (c === 'x') await KHUSUS[a](s);
    else if (c === 'n') { if (i === L.length - 1) kamera(); tulis(a, true); await tunggu(900 + a.length * 25, s); }
    else if (toby) { if (!ketuk++) { kamera(sosok.Toby.x, sosok.Toby.y - 130, 1.72); await tunggu(400, s); pose('Toby', '', 'ketuk'); ketukan(); await tunggu(1700, s); pose('Toby'); } }
    else if (c === 'U' && !lama) await sorotan(a, b, s); else await ucap(a, b, s);
  }
  kebut = 1; $('#maju').hidden = true; await tunggu(300, s);
}

/* ---------- hasil: skor, rantai sebab-akibat, dan tiga segel ---------- */
const IKON = {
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
};
function tampilHasil(R, w, segel, ket) {
  const rantai = el('div', '', 'rantai'); rantai.setAttribute('aria-label', 'Rantai kejadian: ' + R.rantai.map(x => x[1]).join(', lalu '));
  R.rantai.forEach(([id, label, aku], i) => { if (i) rantai.append(Object.assign(el('i', '', 'benang'), { style: `animation-delay:${i * .13}s` })); const sp = MULAI[id] ? bulat(id, innerWidth >= 900 && innerHeight >= 480 ? 46 : innerHeight < 480 ? 32 : 36) : el('span', `<svg viewBox="0 0 68 68">${IKON[id]}</svg>`, 'bulat'); sp.classList.add('simpul'); if (aku) sp.classList.add('aku'); sp.title = label; sp.style.animationDelay = `${i * .13}s`; rantai.append(sp); });
  hasil.replaceChildren(el('div', `<b>${poin[4]} : ${poin[1]}</b><span>${ket}</span>`, `skor ${w ? 'menang' : 'kalah'}`), rantai, capSegel(segel, .5)); hasil.hidden = false; kamera();
}
const capSegel = (segel, tunda = 0) => el('div', ['Menang', 'Tanpa jejak', 'Tanpa korban'].map((t, i) => `<span class="cap ${segel[i] ? '' : 'kosong'}" style="animation-delay:${tunda + i * .18}s">${t}</span>`).join(''), 'segel');
const kunciPilihan = ids => [...ids].sort().join('+');

async function ramal(ids) {
  const R = susun(ids); await putar(R); poin = hitung(R.langkah); setPoin(); const w = poin[4] > poin[1], segel = segelDari(R), n = segel.reduce((a, b) => a + b, 0); riwayat[kunciPilihan(ids)] = { w, n };
  tampilHasil(R, w, segel, w ? 'Kita menang' : 'Kita kalah'); if (w) [523, 659, 784].forEach((f, i) => bunyi(f, .35, .14, 'triangle', i * .1)); else bunyi(150, .5, .16, 'sawtooth');
  tulis(w ? (n === 3 ? 'Tidak ada bukti dan tidak ada korban. Tidak ada yang tahu bahwa aku melakukan sesuatu.' : [...R.korban, ...R.jejak][0]) : R.gagal || 'Untungnya, ini belum terjadi.');
  aksi.replaceChildren(...[w && tombol('Jadikan nyata', 'utama', () => diam(wujudkan(ids))), tombol('Putar balik', w ? 'lain' : 'utama', () => diam(balik()))].filter(Boolean));
}
async function balik() { const s = ++sesi; kebut = 1; aksi.replaceChildren(); app.classList.add('putar'); [620, 540, 460, 380, 300, 240].forEach((f, i) => bunyi(f, .1, .09, 'triangle', i * .1)); getar(30); reset(700 / laju); await tunggu(820, s); app.classList.remove('putar'); pilih(); }

const AREA = { kertas: [452, 985, 56, 30], pintu: [770, 882, 44, 124], jendela: [873, 226, 54, 84] };
function pilih() {
  const s = ++sesi, S = $('#sorot'); app.className = 'kini tenang'; $('#mode').textContent = 'Sekarang'; reset(0); pilihan = [];
  tulis(Object.keys(riwayat).length < 2 ? 'Ini belum terjadi. Ketuk orang untuk membaca mereka, lalu ubah paling banyak dua hal.' : 'Apa lagi yang bisa kuubah?', true);
  const lihatB = tombol('Lihat masa depan', 'utama', () => diam(ramal([...pilihan]))), ingat = el('p', '', 'ingat');
  aksi.replaceChildren(...Object.keys(UBAH).map(id => { const b = tombol(`<i><svg viewBox="0 0 68 68">${IKON[id]}</svg></i>${UBAH[id].nama}<u></u>`, 'benda', () => ambil(id)); b.dataset.id = id; return b; }));
  for (const n in MULAI) { const [x, k] = MULAI[n], b = tombol(dibaca[n] ? '' : '<i>?</i>', 'baca', () => { dibaca[n] = 1; b.replaceChildren(); S.querySelectorAll('.baca').forEach(q => q.classList.toggle('aktif', q === b)); getar(10); bunyi(440, .06, .08); kartu(n); }); b.style.cssText = `left:${x - 50}px;top:${LANTAI[k] - 240}px`; b.setAttribute('aria-label', `Baca ${n}`); S.append(b); }
  for (const [id, [x, y, a, b]] of Object.entries(AREA)) { const c = tombol('', 'sorot', () => ambil(id)); c.dataset.id = id; c.style.cssText = `left:${x - a}px;top:${y - b}px;width:${a * 2}px;height:${b * 2}px`; c.setAttribute('aria-label', UBAH[id].nama); S.append(c); }
  function ambil(id) {
    const i = pilihan.indexOf(id); if (i >= 0) pilihan.splice(i, 1); else { if (pilihan.length === 2) pilihan.shift(); pilihan.push(id); } getar(10); bunyi(i >= 0 ? 380 : 520, .07, .1); S.querySelectorAll('.baca').forEach(q => q.classList.remove('aktif'));
    document.querySelectorAll('.benda, .sorot').forEach(x => { const u = pilihan.indexOf(x.dataset.id), t = x.querySelector('u'); x.classList.toggle('pilih', u >= 0); if (t) t.textContent = u >= 0 ? u + 1 : ''; });
    tulis(i < 0 ? UBAH[id].ket : pilihan.length ? UBAH[pilihan[pilihan.length - 1]].ket : 'Aku boleh mengubah paling banyak dua hal.', true);
    const r = riwayat[kunciPilihan(pilihan)]; ingat.textContent = r ? `Ramalan ini sudah kulihat: ${r.w ? `menang dengan ${r.n} segel` : 'kalah'}.` : '';
    if (pilihan.length) aksi.append(ingat, lihatB); else { ingat.remove(); lihatB.remove(); }
  }
  const ketuk = jeda => setTimeout(() => { if (s !== sesi) return; pose('Toby', '', 'ketuk'); ketukan(); setTimeout(() => s === sesi && pose('Toby'), 1300); ketuk(12000); }, jeda); ketuk(3500);
}
async function wujudkan(ids) {
  const R = susun(ids), segel = segelDari(R), ram = hitung(R.langkah)[4]; await putar(R, true); const s = sesi; poin = hitung(R.langkah, true); setPoin();
  tampilHasil(R, true, segel, 'Kita menang'); tulis('Semua orang bersorak tanpa suara.'); [523, 659, 784, 1047].forEach((f, i) => bunyi(f, .4, .14, 'triangle', i * .11)); await tunggu(2600, s);
  hasil.hidden = true; kamera(sosok.Toby.x, sosok.Toby.y - 130, 1.72); tulis(`Aneh. Aku meramalkan ${ram} poin, bukan ${poin[4]}. Toby tidak mengucapkan satu kata pun.`, true); await tunggu(900, s);
  aksi.replaceChildren(tombol('Mungkin hanya kebetulan', 'utama', () => akhir(R, segel)));
}
function akhir(R, segel) {
  const n = segel.reduce((a, b) => a + b, 0); if (n > terbaik) { terbaik = n; try { localStorage.setItem(SIMPAN, n); } catch { /* penyimpanan dimatikan */ } }
  const c = el('div', '', 'catatan'), k = el('div', '', 'kaki'); aksi.replaceChildren(); tulis(''); hasil.hidden = true;
  c.append(el('p', R.catatan), el('p', 'Ditulis oleh seseorang yang memperhatikanmu.', 'kecil'));
  k.append(capSegel(segel, .5), el('p', n === 3 ? 'Tiga segel. Kamu menang tanpa meninggalkan apa pun.' : 'Ada cara yang lebih bersih. Coba ubah dua hal sekaligus.'), tombol(n === 3 ? 'Main lagi' : 'Cari cara lain', 'utama', () => { tutup.hidden = true; if (n === 3) { riwayat = {}; dibaca = {}; lihat.clear(); pembuka(); } else diam(balik()); }));
  const w = el('div'); w.append(c, k); tutup.className = 'akhir'; tutup.replaceChildren(w); tutup.hidden = false; gaduh(.15, .1);
}
let siap; const jadi = new Promise(r => siap = r);
function pembuka() {
  ++sesi; app.className = 'tenang'; $('#mode').textContent = ''; if ($('#dunia')) reset(0); tulis(''); aksi.replaceChildren();
  const d = el('div', '<h1>Ujian Diam</h1><p>Setiap kata mengurangi satu poin. Baca orang-orangnya, lihat masa depan, lalu ubah satu atau dua hal kecil.</p>', 'judul');
  if (terbaik) d.append(capSegel([1, terbaik > 1, terbaik > 2]));
  d.append(tombol('Mulai', 'utama', async e => { e.currentTarget.disabled = true; await jadi; tutup.hidden = true; diam(ramal([])); })); tutup.className = 'awal'; tutup.replaceChildren(d); tutup.hidden = false;
}
$('#cepat').onclick = () => { laju = laju === 1 ? 2 : laju === 2 ? 4 : 1; $('#cepat').textContent = `${laju}x`; };
$('#suara').onclick = () => { nyala = !nyala; $('#suara').classList.toggle('senyap', !nyala); };
pembuka(); bangun().then(() => { siap(); siapkanWajah(); }, e => { tulis('Gambar gagal dimuat. Muat ulang halaman ini.'); console.error(e); });
