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
function gambarSosok(n) {
  const t = TOKOH[n], [k1, , k3] = KULIT[t.k], putri = t.p, pin = KELAS[n] === 1 ? '#25407f' : '#2f7a5c';
  return `<g class="tubuh"><ellipse cx="0" cy="2" rx="34" ry="7" fill="#0003"/>
<g transform="translate(-10 -48)"><g class="kaki k1"><path d="M0 0V40" stroke="${putri ? k1 : '#20222c'}" stroke-width="${putri ? 11 : 16}"/><path d="M-9 48Q-10 38 0 38Q9 38 8 48Z" fill="#15161d"/>${putri ? '<path d="M0 26V40" stroke="#fff" stroke-width="12"/>' : ''}</g></g><g transform="translate(10 -48)"><g class="kaki k2"><path d="M0 0V40" stroke="${putri ? k1 : '#20222c'}" stroke-width="${putri ? 11 : 16}"/><path d="M-8 48Q-9 38 0 38Q10 38 9 48Z" fill="#15161d"/>${putri ? '<path d="M0 26V40" stroke="#fff" stroke-width="12"/>' : ''}</g></g>
${putri ? '<path d="M-20-62H20L30-26H-30Z" fill="#20222c" stroke="#0c0c12" stroke-width="2"/><path d="M-10-58L-14-28M0-58V-28M10-58L14-28" stroke="#3b3e50" stroke-width="2"/>' : '<path d="M-20-60H20V-42H-20Z" fill="#20222c"/>'}
${n === 'Ivy' ? '<g class="kepala"></g>' : ''}<path d="M-12-112Q-27-110-27-98L-22-56Q0-50 22-56L27-98Q27-110 12-112Z" fill="#fdfdff" stroke="#59637d" stroke-width="2.4"/><path d="M0-104V-54" stroke="#a9b3cb" stroke-width="2"/><path d="M-12-113L-3-101L0-106L3-101L12-113L6-118H-6Z" fill="#fff" stroke="#59637d" stroke-width="2"/><circle cx="14" cy="-92" r="4" fill="${pin}"/>
${n === 'Ivy' ? '' : '<g class="kepala"></g>'}<g transform="translate(-24 -102)"><g class="l kiri">${tangan(k1, k3, !putri)}</g></g><g transform="translate(24 -102)"><g class="l kanan">${tangan(k1, k3, !putri)}</g></g></g>`;
}
function wajah(n, e) { const k = sosok[n].el.querySelector('.kepala'); k.innerHTML = potret(n, true, e || undefined).replace('<svg ', '<svg x="-56" y="-218" width="112" height="116" overflow="visible" ').replace(/<path d="M178 214V262H222V214Z"[^>]*>/, ''); }

function bangun() {
  let a = 7; const acak = () => (a = (a * 16807) % 2147483647) / 2147483647;
  $('#bintang').innerHTML = Array.from({ length: 130 }, () => `<circle cx="${(acak() * 800).toFixed(1)}" cy="${(acak() * 520).toFixed(1)}" r="${(.5 + acak() * 1.3).toFixed(1)}" fill="#fff" opacity="${(.25 + acak() * .7).toFixed(2)}"/>`).join('');
  $('#panggung').innerHTML = Gedung();
  for (const n in MULAI) { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = gambarSosok(n); $('#orang').append(g); sosok[n] = { el: g, x: 0, y: 0, p: '' }; wajah(n); }
  reset(0);
}
function letak(n, x, y, ms) { const s = sosok[n]; s.x = x; s.y = y; s.el.style.transitionDuration = `${ms}ms`; s.el.style.transform = `translate(${x}px, ${y}px)`; }
function pose(n, p = '', tambah = '') { sosok[n].p = p; sosok[n].el.setAttribute('class', `sosok ${p} ${tambah}`); }
function setPoin() { for (const k of [1, 4]) { $('#poin' + k).textContent = poin[k]; document.querySelectorAll(`#coret${k} .coret`).forEach((c, i) => c.classList.toggle('hapus', i >= poin[k])); } }
/* Kamera mendekat ke titik (x, y). Tanpa isi, kamera memperlihatkan seluruh gedung. */
function kamera(x, y, z = 1) {
  const k = $('#panggung').getBoundingClientRect(), skala = Math.min(k.width / 1000, k.height / 1040) || 1, T = Math.max(1040, k.height / skala), tegak = T > 1250, d = $('#dunia').style; d.transitionDuration = `${.75 / Math.min(laju, 2)}s`;
  if (z === 1) { d.transform = `translate(0px, ${tegak && /ramalan|nyata/.test(app.className) && !aksi.children.length ? (T - 1040) * .5 : 0}px)`; return; }
  if (tegak) z *= 1.28; const tx = Math.min(0, Math.max(1000 - 1000 * z, 500 - x * z)), ty = 1060 * z > T ? Math.min(60, Math.max(T - 1060 * z, T * .52 - y * z)) : (T - 1060 * z) / 2; d.transform = `translate(${tx}px, ${ty}px) scale(${z})`;
}
function reset(ms) { kamera(); for (const n in MULAI) { const [x, k] = MULAI[n]; letak(n, x, LANTAI[k], ms); pose(n); wajah(n); } poin = { 1: 20, 4: 20 }; setPoin(); $('#rak').classList.remove('jatuh'); for (const i of ['gembok', 'tempel']) $('#' + i).setAttribute('opacity', 0); $('#kertas').setAttribute('opacity', 1); $('#ucapan').innerHTML = ''; $('#sorot').innerHTML = ''; $('#skor').innerHTML = ''; maju(0); }
function maju(f) { $('#rel i').style.width = $('#rel b').style.left = `${f * 100}%`; $('#waktu').textContent = `Jam ke-${20 + Math.round(f * 4)}`; }

/* ---------- memutar langkah ---------- */
function tulis(t, hati) { $('#teks').innerHTML = '<span></span>'; $('#teks span').textContent = t; $('#teks').className = hati ? 'hati' : ''; }
async function jalan(n, ke, s) {
  const [x, k] = ke === 'kursi' ? MULAI[n] : TITIK[ke], o = sosok[n], y = LANTAI[k], ms = Math.max(260, Math.hypot(x - o.x, y - o.y) * 1.7), p = o.p;
  kamera((x + o.x) / 2, (y + o.y) / 2 - 90, Math.abs(y - o.y) > 50 ? 1.12 : 1.4); pose(n, p, 'jalan'); letak(n, x, y, ms / laju); for (let t = 0; t < ms; t += 300) setTimeout(() => s === sesi && bunyi(95, .05, .07, 'sine'), t / laju); await tunggu(ms, s); pose(n, p);
}
async function ucap(n, t, s) {
  const k = KELAS[n], o = sosok[n]; kamera(o.x, o.y - 150, 1.72); await tunggu(380, s); pose(n, o.p, 'bicara');
  const isi = t.split(' '), w = Math.max(104, t.length * 20 + 56), x = Math.min(962 - w, Math.max(30, o.x - w / 2)), y = o.y - 300; let px = x + 24;
  $('#ucapan').innerHTML = `<path d="M${o.x - 15} ${y + 58}L${o.x + 2} ${y + 84}L${o.x + 17} ${y + 58}Z" fill="#fffdf4"/><rect x="${x}" y="${y}" width="${w}" height="64" rx="22" fill="#fffdf4"/><text id="kalimat" x="${x + w / 2}" y="${y + 43}" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-size="36" font-weight="800" fill="#1b1a2e"></text>`;
  const p = $('#poin' + k); p.classList.add('turun');
  for (const [i, q] of isi.entries()) {
    $('#kalimat').textContent = isi.slice(0, i + 1).join(' '); const b = kata(q); if (b) { poin[k] = Math.max(0, poin[k] - b); setPoin(); bunyi(k === 1 ? 330 : 250, .09, .2, 'square'); const u = document.createElementNS('http://www.w3.org/2000/svg', 'text'); u.setAttribute('class', 'kurang'); u.setAttribute('x', x + 30 + (w - 60) * i / Math.max(1, isi.length - 1)); u.setAttribute('y', y - 8); u.setAttribute('text-anchor', 'middle'); u.setAttribute('font-size', 44); u.setAttribute('font-weight', 700); u.setAttribute('font-family', 'Kalam, cursive'); u.setAttribute('fill', '#ff8f83'); u.textContent = '-1'; $('#ucapan').append(u); } await tunggu(270, s);
  }
  await tunggu(520, s); pose(n, o.p); p.classList.remove('turun'); $('#ucapan').innerHTML = '';
}
const KHUSUS = {
  rak: async s => { kamera(640, 850, 1.5); await tunggu(300, s); $('#rak').classList.add('jatuh'); await tunggu(330, s); gaduh(.7, .6); const g = $('#panggung'); g.classList.add('guncang'); setTimeout(() => g.classList.remove('guncang'), 320); await tunggu(500, s); },
  ambil: async s => { kamera(400, 850, 1.72); await tunggu(700, s); $('#kertas').setAttribute('opacity', 0); bunyi(900, .05, .08); await tunggu(450, s); },
  tempel: async s => { kamera(820, 380, 1.72); $('#tempel').setAttribute('opacity', 1); bunyi(500, .06, .15); await tunggu(900, s); },
  kunci: async s => { kamera(760, 880, 1.72); await tunggu(500, s); $('#gembok').setAttribute('opacity', 1); bunyi(700, .05, .15, 'square'); bunyi(420, .07, .15, 'square', .1); await tunggu(700, s); } };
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
function skor(w, ket) { $('#dunia').style.transform = 'none'; $('#skor').className = w ? 'menang' : 'kalah'; $('#skor').innerHTML = `<b>${poin[4]} : ${poin[1]}</b><span>${ket}</span>`; }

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
  $('#sorot').innerHTML = ids.map(id => { const [x, y, a, b] = AREA[id]; return `<g class="sorot" data-id="${id}"><ellipse class="cincin" cx="${x}" cy="${y}" rx="${a}" ry="${b}"/></g>`; }).join('');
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
function pembuka() {
  ++sesi; app.className = ''; $('#mode').textContent = ''; reset(0); tulis(''); aksi.replaceChildren(); const d = el('div', '<h1>Ujian Diam</h1><p>Setiap kata mengurangi satu poin. Kamu bisa melihat masa depan, lalu mengubah satu hal kecil.</p>', 'judul');
  d.append(tombol('Mulai', 'utama', () => { tutup.hidden = true; diam(ramal('awal')); })); tutup.className = 'awal'; tutup.replaceChildren(d); tutup.hidden = false;
}
$('#cepat').onclick = () => { laju = laju === 1 ? 2 : laju === 2 ? 4 : 1; $('#cepat').textContent = `${laju}x`; };
$('#suara').onclick = () => { nyala = !nyala; $('#suara').classList.toggle('senyap', !nyala); };
bangun(); pembuka();
