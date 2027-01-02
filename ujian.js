/* Level Ujian Diam. Ujian.main() memutar level sampai pemain menerima satu hasil, lalu mengembalikan { ids, R, segel }. */
let poin = { 1: 20, 4: 20 }, pilihan = [], dibaca = {}, riwayat = {}, selesaiLevel = null, saatBaca = () => { };
const lihat = new Set();
let jauhJanji; const jauhSiap = () => jauhJanji ||= dua(Gedung.jauh, Math.max(.35, tajam * .4));
function papan(k, nama, y) { const d = kotak('papan'); d.style.top = y + 'px'; if (k === 4) d.style.rotate = '-1.4deg'; d.innerHTML = `<b>${nama}</b><span id="coret${k}">${Array.from({ length: 20 }, (_, i) => `<i class="coret${i % 5 === 4 ? ' miring' : ''}" style="left:${24 + Math.floor(i / 5) * 42 + (i % 5 === 4 ? 9 : i % 5 * 7)}px"></i>`).join('')}</span><em id="poin${k}" class="poin">20</em>`; return d; }
PEMBUAT.sekolah = async () => {
  const [jauh, rumah, m1, m4, rak, gembok, tempel, kertas, jendela] = await Promise.all([jauhSiap(), dua(Gedung.rumah), dua(Gedung.meja(1), tajam, '#7d7d7d'), dua(Gedung.meja(0), tajam, '#7d7d7d'), lapis('rak', Gedung.rak, 1), lapis('gembok', Gedung.gembok, 1), lapis('tempel', Gedung.tempel, 1), lapis('kertas', Gedung.kertas, 1), lapis('jendela', Gedung.jendela, 1)]);
  const milik = kotak('milik'), hembus = kotak('hembus', el('i'), el('i'), el('i')); milik.textContent = 'milik Toby';
  const d = kotak('', ...jauh, ...rumah, papan(1, 'Kelas Satu', 160), papan(4, 'Kelas Empat', 644), milik, jendela, hembus, gembok, tempel, rak, beri('orang')); d.id = 'dunia';
  for (const n in MULAI) { const [x, q] = MULAI[n], m = kotak(`meja ${q === 1 ? 'satu' : ''} ${n === 'Noah' ? 'aku' : ''}`, ...(q === 1 ? m1 : m4).map(c => salin(c)), Object.assign(el('span'), { textContent: n })); m.style.left = x + 'px'; m.style.top = LANTAI[q] + 'px'; d.append(m); }
  d.append(kertas, beri('sorot'), beri('ucapan')); return d;
};
/* Ekspresi lain disiapkan sedikit demi sedikit saat layar sedang tenang. */
async function siapkanWajah() { const sela = () => new Promise(r => (window.requestIdleCallback || setTimeout)(r, { timeout: 400 })); for (const e of ['kaget', 'marah', 'senang', 'sedih']) for (const n in MULAI) { await sela(); await kepala(n, e); } }
function aturKelas(ms = 0) { for (const n in MULAI) { const [x, k] = MULAI[n]; letak(n, x, LANTAI[k], ms); pose(n); wajah(n); } }
async function isiKelas() { await Promise.all(Object.keys(MULAI).map(perluSosok)); for (const n in MULAI) { sosok[n].s = 1.14; $('#orang').append(sosok[n].el); } aturKelas(); }
function setPoin() { for (const k of [1, 4]) { $('#poin' + k).textContent = poin[k]; document.querySelectorAll(`#coret${k} .coret`).forEach((c, i) => c.classList.toggle('hapus', i >= poin[k])); } }
function kurangi(k, b) { poin[k] = Math.max(0, poin[k] - b); setPoin(); bunyi(k === 1 ? 330 : 250, .09, .2, 'square'); getar(14); }
function reset(ms) {
  hasil.hidden = true; $('#potong').hidden = true; aturKelas(ms); poin = { 1: 20, 4: 20 }; setPoin();
  $('#rak').classList.remove('jatuh'); $('#tempel').classList.remove('terbang'); $('.hembus').classList.remove('tiup'); for (const i of ['gembok', 'tempel', 'jendela']) $('#' + i).style.opacity = 0; $('#kertas').style.opacity = 1; $('#ucapan').replaceChildren(); $('#sorot').replaceChildren(); maju(0); kamera();
}
function maju(f) { $('#rel i').style.width = $('#rel b').style.left = `${f * 100}%`; $('#waktu').textContent = `Jam ke-${20 + Math.round(f * 4)}`; }

/* ---------- memutar langkah ---------- */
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
  const rantai = el('div', '', 'rantai'), d = innerWidth >= 900 && innerHeight >= 480 ? 46 : innerHeight < 480 ? 32 : 36; rantai.setAttribute('aria-label', 'Rantai kejadian: ' + R.rantai.map(x => x[1]).join(', lalu '));
  R.rantai.forEach(([id, label, aku], i) => { if (i) rantai.append(Object.assign(el('i', '', 'benang'), { style: `animation-delay:${i * .13}s` })); const sp = MULAI[id] ? bulat(id, d) : el('span', `<svg viewBox="0 0 68 68">${IKON[id]}</svg>`, 'bulat'); sp.classList.add('simpul'); if (aku) sp.classList.add('aku'); sp.title = label; sp.style.animationDelay = `${i * .13}s`; rantai.append(sp); });
  hasil.replaceChildren(el('div', `<b>${poin[4]} : ${poin[1]}</b><span>${ket}</span>`, `skor ${w ? 'menang' : 'kalah'}`), rantai, capSegel(segel, .5)); hasil.hidden = false; kamera();
}
const capSegel = (segel, tunda = 0) => el('div', ['Menang', 'Tanpa jejak', 'Tanpa korban'].map((t, i) => `<span class="cap ${segel[i] ? '' : 'kosong'}" style="animation-delay:${tunda + i * .18}s">${t}</span>`).join(''), 'segel');
const kunciPilihan = ids => [...ids].sort().join('+');

async function ramal(ids) {
  const R = susun(ids); await putar(R); poin = hitung(R.langkah); setPoin(); const w = poin[4] > poin[1], segel = segelDari(R), n = segel.reduce((a, b) => a + b, 0); riwayat[kunciPilihan(ids)] = { w, n };
  tampilHasil(R, w, segel, w ? 'Kita menang' : 'Kita kalah'); if (w) [523, 659, 784].forEach((f, i) => bunyi(f, .35, .14, 'triangle', i * .1)); else bunyi(150, .5, .16, 'sawtooth');
  tulis(w ? (n === 3 ? 'Tidak ada bukti dan tidak ada korban. Tidak ada yang tahu bahwa aku melakukan sesuatu.' : [...R.korban, ...R.jejak][0]) : R.gagal || 'Untungnya, ini belum terjadi.');
  aksi.replaceChildren(...[w && tombol('Jadikan nyata', 'utama', () => diam(wujudkan(ids))), tombol('Rewind', w ? 'lain' : 'utama', () => diam(balik()))].filter(Boolean));
}
async function balik() { const s = ++sesi; kebut = 1; aksi.replaceChildren(); app.classList.add('putar'); [620, 540, 460, 380, 300, 240].forEach((f, i) => bunyi(f, .1, .09, 'triangle', i * .1)); getar(30); reset(700 / laju); await tunggu(820, s); app.classList.remove('putar'); pilih(); }

const AREA = { kertas: [452, 985, 56, 30], pintu: [770, 882, 44, 124], jendela: [873, 226, 54, 84] };
function pilih() {
  const s = ++sesi, S0 = $('#sorot'); app.className = 'kini tenang'; $('#mode').textContent = 'Sekarang'; reset(0); pilihan = [];
  tulis(Object.keys(riwayat).length < 2 ? 'Ini belum terjadi. Ketuk orang untuk membaca mereka, lalu ubah paling banyak dua hal.' : 'Apa lagi yang bisa kuubah?', true);
  const lihatB = tombol('Lihat masa depan', 'utama', () => diam(ramal([...pilihan]))), ingat = el('p', '', 'ingat');
  aksi.replaceChildren(...Object.keys(UBAH).map(id => { const b = tombol(`<i><svg viewBox="0 0 68 68">${IKON[id]}</svg></i>${UBAH[id].nama}<u></u>`, 'benda', () => ambil(id)); b.dataset.id = id; return b; }));
  for (const n in MULAI) { const [x, k] = MULAI[n], b = tombol(dibaca[n] ? '' : '<i>?</i>', 'baca', () => { dibaca[n] = 1; b.replaceChildren(); S0.querySelectorAll('.baca').forEach(q => q.classList.toggle('aktif', q === b)); getar(10); bunyi(440, .06, .08); kartu(n, SIFAT[n]); saatBaca(n, SIFAT[n]); }); b.style.cssText = `left:${x - 50}px;top:${LANTAI[k] - 240}px`; b.setAttribute('aria-label', `Baca ${n}`); S0.append(b); }
  for (const [id, [x, y, a, b]] of Object.entries(AREA)) { const c = tombol('', 'sorot', () => ambil(id)); c.dataset.id = id; c.style.cssText = `left:${x - a}px;top:${y - b}px;width:${a * 2}px;height:${b * 2}px`; c.setAttribute('aria-label', UBAH[id].nama); S0.append(c); }
  function ambil(id) {
    const i = pilihan.indexOf(id); if (i >= 0) pilihan.splice(i, 1); else { if (pilihan.length === 2) pilihan.shift(); pilihan.push(id); } getar(10); bunyi(i >= 0 ? 380 : 520, .07, .1); S0.querySelectorAll('.baca').forEach(q => q.classList.remove('aktif'));
    document.querySelectorAll('.benda, .sorot').forEach(x => { const u = pilihan.indexOf(x.dataset.id), t = x.querySelector('u'); x.classList.toggle('pilih', u >= 0); if (t) t.textContent = u >= 0 ? u + 1 : ''; });
    tulis(i < 0 ? UBAH[id].ket : pilihan.length ? UBAH[pilihan[pilihan.length - 1]].ket : 'Aku boleh mengubah paling banyak dua hal.', true);
    const r = riwayat[kunciPilihan(pilihan)]; ingat.textContent = r ? `Ramalan ini sudah kulihat: ${r.w ? `menang dengan ${r.n} segel` : 'kalah'}.` : '';
    if (pilihan.length) aksi.append(ingat, lihatB); else { ingat.remove(); lihatB.remove(); }
  }
  const ketuk = sela => setTimeout(() => { if (s !== sesi) return; pose('Toby', '', 'ketuk'); ketukan(); setTimeout(() => s === sesi && pose('Toby'), 1300); ketuk(12000); }, sela); ketuk(3500);
}
async function wujudkan(ids) {
  const R = susun(ids), segel = segelDari(R), ram = hitung(R.langkah)[4]; await putar(R, true); const s = sesi; poin = hitung(R.langkah, true); setPoin();
  tampilHasil(R, true, segel, 'Kita menang'); tulis('Semua orang bersorak tanpa suara.'); [523, 659, 784, 1047].forEach((f, i) => bunyi(f, .4, .14, 'triangle', i * .11)); await tunggu(2600, s);
  hasil.hidden = true; kamera(sosok.Toby.x, sosok.Toby.y - 130, 1.72); tulis(`Ini aneh. Aku meramalkan ${ram} poin, bukan ${poin[4]}. Toby tidak mengucapkan satu kata pun.`, true); await tunggu(900, s);
  aksi.replaceChildren(tombol('Mungkin hanya kebetulan', 'utama', () => akhir(ids, R, segel)));
}
function akhir(ids, R, segel) {
  const n = segel.reduce((a, b) => a + b, 0), c = el('div', '', 'catatan'), k = el('div', '', 'kaki'), w = el('div'); ++sesi; aksi.replaceChildren(); tulis(''); hasil.hidden = true;
  c.append(el('p', R.catatan), el('p', 'Ditulis oleh seseorang yang memperhatikanmu.', 'kecil'));
  k.append(capSegel(segel, .5), el('p', n === 3 ? 'Kamu mendapat tiga segel dan menang tanpa meninggalkan apa pun.' : 'Ada cara yang lebih bersih. Kamu boleh mencarinya, atau menerima hasil ini.'), tombol('Terima hasil ini', 'utama', () => { tutup.hidden = true; selesaiLevel({ ids, R, segel }); }));
  if (n < 3) k.append(tombol('Cari cara lain', 'lain', () => { tutup.hidden = true; diam(balik()); }));
  w.append(c, k); tutup.className = 'akhir'; tutup.replaceChildren(w); tutup.hidden = false; gaduh(.15, .1);
}
const Ujian = { async main(baca) { saatBaca = baca || (() => { }); await pakaiSet('sekolah'); await isiKelas(); siapkanWajah(); return new Promise(r => { selesaiLevel = r; diam(ramal([])); }); } };
