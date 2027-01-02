/* Mesin Quiet Hand: suara, gambar, panggung, boneka, ketukan, dan teks. Dipakai oleh cerita (game.js) dan level (ujian.js). */
const $ = s => document.querySelector(s), app = $('#app'), aksi = $('#aksi'), tutup = $('#tutup'), hasil = $('#hasil');
let laju = 1, kebut = 1, sesi = 0, sosok = {};
const jeda = ms => new Promise(r => setTimeout(r, ms));
const tunggu = (ms, s) => new Promise((r, j) => setTimeout(() => s === sesi ? r() : j('batal'), ms / (laju * kebut)));
const diam = p => p.catch(e => { if (e !== 'batal') throw e; });
const el = (t, h = '', k = '') => { const e = document.createElement(t); e.innerHTML = h; if (k) e.className = k; return e; };
const tombol = (h, k, f) => { const b = el('button', h, k); b.type = 'button'; b.onclick = f; return b; };
const kotak = (k, ...isi) => { const d = document.createElement('div'); d.className = k; d.append(...isi); return d; };
const beri = id => Object.assign(kotak(''), { id });
const getar = p => { try { if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(p); } catch { /* tidak didukung */ } };

/* ---------- suara, getaran, dan ketukan ---------- */
let ctx, nyala = true;
function bunyi(f, lama = .1, keras = .12, jenis = 'triangle', tunda = 0) { if (!ctx || !nyala) return; const t = ctx.currentTime + tunda, o = ctx.createOscillator(), g = ctx.createGain(); o.type = jenis; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(keras, t); g.gain.exponentialRampToValueAtTime(.0001, t + lama); o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + lama); }
function gaduh(lama = .5, keras = .4, nada = 900) { if (!ctx || !nyala) return; const b = ctx.createBuffer(1, ctx.sampleRate * lama, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3; const s = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = nada; g.gain.value = keras; s.buffer = b; s.connect(f).connect(g).connect(ctx.destination); s.start(); }
addEventListener('pointerdown', () => { try { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { /* tanpa suara */ } }, true);
/* Pola ketukan: [1, 2, 1] berarti tok, tok-tok, tok. */
const POLA = { sana: [1, 2, 1], sini: [2, 2], jangan: [3, 1] };
let terjemah = null;   /* diisi oleh game.js: sesudah cerita tamat, setiap ketukan diberi arti */
function waktuPola(p) { const t = []; let w = 0; for (const g of p) { for (let i = 0; i < g; i++) { t.push(w); w += .17; } w += .3; } return t; }
function ketukPola(p, keras = .1) { const t = waktuPola(p); t.forEach(x => bunyi(190, .07, keras, 'sine', x)); getar(t.flatMap((x, i) => i ? [Math.round((x - t[i - 1]) * 1000) - 35, 35] : [35])); return (t[t.length - 1] + .3) * 1000; }
const ketukan = () => ketukPola(POLA.sana);
/* Memperdengarkan pola dari balik dinding, sambil menyalakan titik-titiknya di layar. */
async function pola(p, arti = '', keras = .1) {
  arti ||= terjemah?.(p) || '';
  const T = $('#titik'), I = []; if (T) { T.replaceChildren(...p.map(g => { const s = el('span'); for (let i = 0; i < g; i++) I.push(s.appendChild(el('i'))); return s; }), Object.assign(el('em'), { textContent: arti })); T.classList.add('tampak'); }
  waktuPola(p).forEach((x, i) => setTimeout(() => I[i]?.classList.add('nyala'), x * 1000)); await jeda(ketukPola(p, keras) + 350);
}
const sembunyiPola = () => $('#titik')?.classList.remove('tampak');
/* Mendengarkan ketukan pemain di satu area. Hasilnya kelompok ketukan, misalnya [2, 2]. Tanpa ketukan sampai batas waktu, hasilnya null. */
let akhiriDengar = null;
function dengar(area, { sunyi = 1000, batas = 0, bisu = false } = {}) {
  return new Promise(r => {
    const w = []; let t, b; const selesai = h => { clearTimeout(t); clearTimeout(b); area.removeEventListener('pointerdown', tekan); area.classList.remove('dengar'); akhiriDengar = null; r(h); };
    const tekan = e => { e.preventDefault(); clearTimeout(b); w.push(performance.now()); if (!bisu) { bunyi(230, .07, .13, 'sine'); getar(25); const q = el('b', '', 'riak'); q.style.left = e.offsetX + 'px'; q.style.top = e.offsetY + 'px'; area.append(q); setTimeout(() => q.remove(), 600); } clearTimeout(t); t = setTimeout(() => { const g = [1]; for (let i = 1; i < w.length; i++) w[i] - w[i - 1] <= 400 ? g[g.length - 1]++ : g.push(1); selesai(g); }, sunyi); };
    area.addEventListener('pointerdown', tekan); area.classList.add('dengar'); akhiriDengar = selesai; if (batas) b = setTimeout(() => selesai(null), batas);
  });
}

/* ---------- gambar: setiap bagian dirender sekali, dalam versi warna (w) dan, bila perlu, versi kapur (k) ---------- */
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
const lapis = async (id, spec, kapur) => { const d = kotak('lapis', ...(kapur ? await dua(spec) : [await lukis(spec)])); d.id = id; return d; };

/* ---------- panggung: beberapa latar, satu yang terpasang ---------- */
const SET = {}, PEMBUAT = {};
const siapSet = id => SET[id] ||= PEMBUAT[id]();
function dunia(...isi) { const d = kotak('', ...isi, beri('orang'), beri('sorot'), beri('ucapan')); d.id = 'dunia'; return d; }
async function pakaiSet(id) { const d = await siapSet(id); if (d.parentNode !== $('#panggung')) { $('#panggung').replaceChildren(d); app.dataset.set = id; d.style.transition = 'none'; kamera(); void d.offsetWidth; d.style.transition = ''; } return d; }
function ukurLayar() { const k = $('#panggung').getBoundingClientRect(); skala = Math.min(k.width / 1000, k.height / 1040) || .4; }
/* Kamera mendekat ke titik (x, y). Tanpa isi, kamera memperlihatkan seluruh latar. */
let posisi = [], tampak = [0, 1000];
/* Gerbang berada jauh di belakang, jadi kamera dasarnya sedikit lebih dekat. */
const KAMERA_DASAR = { gerbang: [410, 850, 1.05] };
function kamera(x, y, z = 1) {
  if (x == null && KAMERA_DASAR[app.dataset.set]) [x, y, z] = KAMERA_DASAR[app.dataset.set];
  posisi = [x, y, z]; if (!$('#dunia')) return; const k = $('#panggung').getBoundingClientRect(), T = Math.max(1040, k.height / skala), tegak = T > 1250, d = $('#dunia').style, geser = (k.width - 1000 * skala) / 2, c = app.className; let tx = 0, ty = 0; d.transitionDuration = `${.75 / Math.min(laju * kebut, 3)}s`;
  if (z === 1) ty = tegak && (/cerita/.test(c) || /ramalan|nyata/.test(c) && hasil.hidden && !aksi.children.length) ? (T - 1040) * .5 : 0;
  else { if (tegak) z *= 1.28; tx = Math.min(0, Math.max(1000 - 1000 * z, 500 - x * z)); ty = 1060 * z > T ? Math.min(60, Math.max(T - 1060 * z, T * .52 - y * z)) : (T - 1060 * z) / 2; }
  tampak = [(-tx - geser / skala) / z, (1000 - tx + geser / skala) / z];
  d.transform = `translate3d(${(geser + tx * skala).toFixed(1)}px, ${(ty * skala).toFixed(1)}px, 0) scale(${(z * skala).toFixed(4)})`;
}
addEventListener('resize', () => { ukurLayar(); kamera(...posisi); });

/* ---------- boneka ---------- */
const KEPALA = {}, SOSOK = {};
const kepala = (n, e = '') => KEPALA[`${n}/${e}`] ||= dua(Boneka.kepala(n, e), tajam, '#7d7d7d');
const perluSosok = n => SOSOK[n] ||= (async () => {
  const [badan, lengan, kep] = await Promise.all([dua(Boneka.badan(n), tajam, '#7d7d7d'), dua(Boneka.lengan(n), tajam, '#7d7d7d'), kepala(n)]);
  const sendi = (kelas, x, y, cs, cermin) => { const d = kotak(kelas, ...cs.map(c => salin(c, cermin))); d.style.left = x + 'px'; d.style.top = y + 'px'; return d; };
  const kp = sendi('kepala', 0, -158, kep), bd = kotak('badan', ...badan), tubuh = kotak('tubuh', kotak('bayang'), ...(n === 'Ivy' ? [kp, bd] : [bd, kp]), sendi('l kiri', -25, -106, lengan, true), sendi('l kanan', 25, -106, lengan));
  sosok[n] = { el: kotak('sosok', tubuh), kw: kp.children[0], kk: kp.children[1], x: 0, y: 0, s: 1.14, p: '', e: '' };
})();
async function wajah(n, e = '') { const o = sosok[n]; if (o.e === e) return; o.e = e; const [w, k] = await kepala(n, e); if (o.e !== e) return; for (const [c, src] of [[o.kw, w], [o.kk, k]]) { const g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0); } }
function letak(n, x, y, ms = 0) { const s = sosok[n]; s.x = x; s.y = y; s.el.style.transitionDuration = `${ms}ms`; s.el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s.s})`; }
function pose(n, p = '', tambah = '') { const o = sosok[n]; o.p = p; o.el.className = `sosok n-${n.toLowerCase()} ${p ? 'p-' + p : ''} ${tambah}`; }
async function taruh(n, x, y, s = 1.14, p = '') { await perluSosok(n); const o = sosok[n]; o.s = s; $('#orang').append(o.el); letak(n, x, y); pose(n, p); wajah(n); }
const angkat = n => sosok[n]?.el.remove();
async function melangkah(n, x, ms = 900) { const o = sosok[n]; pose(n, o.p, 'jalan'); letak(n, x, o.y, ms); for (let t = 0; t < ms; t += 300) setTimeout(() => bunyi(95, .05, .07, 'sine'), t); await jeda(ms); pose(n, o.p); }
/* Wajah di dalam lingkaran, untuk ikon, kartu, dan rantai. */
function bulat(n, d, e = '') { const s = el('span', '', 'bulat'), c = document.createElement('canvas'); s.style.width = s.style.height = d + 'px'; c.style.cssText = `width:${d * 2.1}px;left:${-.55 * d}px;top:${-.39 * d}px`; kepala(n, e).then(([w]) => { c.width = w.width; c.height = w.height; c.getContext('2d').drawImage(w, 0, 0); }); s.append(c); return s; }

/* ---------- teks: keterangan, kartu ucapan, dan pilihan ---------- */
function tulis(t, hati) { const k = $('#teks'); k.className = hati ? 'hati' : ''; k.innerHTML = '<span></span>'; k.firstChild.textContent = t; }
function kartu(n, teks, e, polos) { const k = $('#teks'), s = el('span'); k.className = 'kartu'; s.append(Object.assign(el('b'), { textContent: n === 'Hale' ? 'Bu Hale' : n }), teks); k.replaceChildren(...(polos ? [s] : [bulat(n, 66, e), s])); }
/* Menunggu pemain mengetuk layar untuk melanjutkan. */
let lanjutkan = null;
function lanjut() { return new Promise(r => setTimeout(() => { $('#teks').classList.add('tunggu'); lanjutkan = () => { lanjutkan = null; $('#teks').classList.remove('tunggu'); bunyi(620, .04, .04); r(); }; }, 230)); }
app.addEventListener('click', e => { if (lanjutkan && !e.target.closest('button, #tutup')) lanjutkan(); });
addEventListener('keydown', e => { if (lanjutkan && tutup.hidden && [' ', 'Enter', 'ArrowRight'].includes(e.key) && !e.repeat && !e.target.closest?.('button')) { e.preventDefault(); lanjutkan(); } });
async function narasi(...baris) { for (const t of baris) { tulis(t); await lanjut(); } }
async function pikir(...baris) { for (const t of baris) { tulis(t, true); await lanjut(); } }
async function bicara(n, t, e) {
  const o = sosok[n]; if (o?.el.isConnected) { if (e !== undefined) wajah(n, e); kamera(o.x, o.y - 130 * o.s, app.dataset.set === 'sekolah' ? 1.72 : 1.3); pose(n, o.p, 'bicara'); setTimeout(() => o.el.isConnected && /bicara/.test(o.el.className) && pose(n, o.p), 800); }
  kartu(n, t, e ?? o?.e ?? ''); getar(8); await lanjut();
}
async function bicaraPolos(nama, t) { kartu(nama, t, '', true); await lanjut(); }
/* Pilihan cerita. Setiap pilihan punya teks (t) dan isi hati Noah (b). */
function pilihDua(ops) { return new Promise(r => { aksi.replaceChildren(...ops.map(o => { const b = tombol('', 'opsi', () => { aksi.replaceChildren(); bunyi(520, .07, .1); getar(12); r(o.id); }); b.append(o.t, Object.assign(el('span', '', 'batin'), { textContent: o.b })); return b; })); }); }
