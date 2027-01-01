/* Tampilan Quiet Hand untuk PC dan ponsel. Semua aturan dan naskah ada di naskah.js. */
const $ = s => document.querySelector(s), panel = $('#panel'), kotak = $('#kotak'), lembar = $('#lembar'), dialog = $('#dialog'), bawah = $('#bawah');
const KUNCI = 'quiet-hand';
const baca = k => { try { return JSON.parse(localStorage.getItem(`${KUNCI}-${k}`)); } catch { return null; } };
const tulis = (k, v) => { try { v === null ? localStorage.removeItem(`${KUNCI}-${k}`) : localStorage.setItem(`${KUNCI}-${k}`, JSON.stringify(v)); } catch { /* penyimpanan dimatikan */ } };
const el = (tag, kelas, html) => { const e = document.createElement(tag); if (kelas) e.className = kelas; if (html !== undefined) e.innerHTML = html; return e; };
const tombol = (teks, kelas, f) => { const b = el('button', kelas, teks); b.type = 'button'; b.onclick = f; return b; };
const KELAS = n => LAWAN.includes(n) ? 'k1' : KAWAN.includes(n) ? 'k4' : '';
const PELAN = matchMedia('(prefers-reduced-motion: reduce)');
let G = null, latarKini = '', tokohKini = '', log = [];

/* ---------- panggung ---------- */
function pasang(l, siapa, ekspresi) {
  Suara.latar(l);
  if (l !== latarKini) { const d = el('div', '', LATAR(l)), wadah = $('#latar'), lama = [...wadah.children]; wadah.append(d); setTimeout(() => lama.forEach(x => x.remove()), 520); latarKini = l; }
  $('#latar').classList.toggle('malam', G?.fase === 'siang' && G.slot < 3 && WAKTU[G.hari][G.slot] === 'Malam' && ['danau', 'kemah', 'hutan'].includes(l));
  const k = siapa ? `${siapa}/${ekspresi || ''}` : ''; if (k === tokohKini) return;
  const t = $('#tokoh'), baru = siapa && tokohKini.split('/')[0] !== siapa; tokohKini = k; t.classList.remove('masuk'); t.innerHTML = siapa ? potret(siapa, false, ekspresi) : ''; if (baru) { void t.offsetWidth; t.classList.add('masuk'); }
}
function hud() {
  const main = !['prolog', 'umum', 'akhir', 'tamat'].includes(G.fase), w = WAKTU[G.hari];
  $('#waktu').innerHTML = main ? `Hari ${G.hari}, ${G.fase === 'siang' ? w[G.slot] || 'Malam' : G.fase.startsWith('pagi') ? 'Pagi' : 'Malam'}<span>${w.map((_, i) => `<i class="${G.fase === 'siang' && i >= G.slot || G.fase.startsWith('pagi') ? 'ada' : ''}"></i>`).join('')}</span>` : 'Kelas Empat';
  $('#meter').innerHTML = `Kecurigaan<span class="panjang"> ${Math.min(G.curiga, BATAS)}/${BATAS}</span><span class="bar"><i style="width:${Math.min(100, G.curiga / BATAS * 100)}%"></i></span>`;
}
function bersih() { panel.replaceChildren(); panel.className = ''; bawah.classList.remove('lebar'); kotak.classList.remove('ringkas'); kotak.hidden = true; lembar.replaceChildren(); }

/* ---------- kotak dialog ---------- */
let maju = null;
function ucap(nama, teks, hati) {
  return new Promise(selesai => {
    const t = $('#teks'), n = $('#nama'), l = $('#lanjut'); kotak.hidden = false; n.textContent = hati ? 'Isi hati Noah' : nama; n.className = hati ? 'hati' : KELAS(nama); t.className = hati ? 'batin' : ''; l.className = ''; l.textContent = '';
    $('#baca').textContent = `${hati ? 'Isi hati Noah: ' : nama ? nama + ': ' : ''}${teks}`; log.push({ nama, teks, hati }); if (log.length > 80) log.shift();
    /* seluruh kalimat dipasang sejak awal supaya baris tidak berpindah ketika huruf muncul */
    const tampak = el('span'), sisa = el('span'); sisa.style.opacity = 0; t.replaceChildren(tampak, sisa); let i = 0;
    const habis = () => { clearInterval(j); i = teks.length; tampak.textContent = teks; sisa.textContent = ''; l.className = 'siap'; l.textContent = matchMedia('(hover: hover)').matches ? 'Klik atau tekan spasi' : 'Ketuk'; };
    const j = setInterval(() => { i += 2; if (i >= teks.length) return habis(); tampak.textContent = teks.slice(0, i); sisa.textContent = teks.slice(i); }, 22);
    if (PELAN.matches) habis(); else { sisa.textContent = teks; }
    maju = () => { if (i < teks.length) return habis(); Suara.main('ketuk'); maju = null; l.className = ''; l.textContent = ''; selesai(); };
  });
}
$('#app').addEventListener('click', e => { if (maju && !e.target.closest('#hud, #panel, #lembar')) maju(); });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (dialog.open || !$('#judul').hidden) return;
  if (/^[1-9]$/.test(e.key)) { const b = panel.querySelector(`[data-k="${e.key}"]`); if (b) { e.preventDefault(); b.click(); } return; }
  if (e.key.toLowerCase() === 'c') return $('#buka-catatan').click();
  if (e.key === 'Escape') { const b = panel.querySelector('[data-kembali]'); return b ? b.click() : $('#buka-menu').click(); }
  if (maju && [' ', 'Enter', 'ArrowRight'].includes(e.key) && !e.repeat && !document.activeElement?.closest('#hud')) { e.preventDefault(); maju(); }
});

const selembar = (...isi) => { const k = el('div', 'kertas'); k.append(...isi.filter(Boolean)); lembar.replaceChildren(k); lembar.scrollTop = 0; return k; };
const kartu = (n, ket, f, kelas = '') => tombol(`${potret(n, true)}<span>${n}${ket ? `<small>${ket}</small>` : ''}</span>`, `orang ${KELAS(n)} ${kelas}`, f);

const ui = {
  simpan: async g => { tulis('simpanan', g); hud(); },
  async adegan(l, teks, siapa) {
    bersih(); hud(); pasang(l, siapa);
    for (const b of teks.trim().split('\n').map(b => b.trim()).filter(Boolean)) {
      const m = b.match(/^(Noah|Bu Hale|Claire|Toby|Marcus|Ivy|Adrian|Vivian|Owen|Chloe|Crane)(?:\[(\w+)\])?: (.*)$/);
      if (m) { if (m[1] !== 'Noah' || siapa === 'Noah') { siapa = m[1]; pasang(l, siapa, m[2]); } await ucap(m[1], m[3]); }
      else if (b.startsWith('* ')) await ucap('', b.slice(2), true); else await ucap('', b);
    }
  },
  pilih(opsi, kembali) {
    return new Promise(r => {
      panel.replaceChildren(); kotak.classList.add('ringkas'); if (kotak.hidden) panel.classList.add('akhir-bawah');
      if (Math.random() < .5) opsi = [...opsi].reverse();
      opsi.forEach((o, i) => {
        const b = tombol('', 'opsi', () => { Suara.main('pilih'); panel.replaceChildren(); kotak.classList.remove('ringkas'); r(o.id); }); b.dataset.k = i + 1;
        b.append(o.t, Object.assign(el('span', 'batin'), { textContent: o.b }));
        if (o.c) b.append(Object.assign(el('em', o.c > 0 ? 'awas' : ''), { textContent: `Kecurigaan ${o.c > 0 ? '+' : ''}${o.c}` }));
        panel.append(b);
      });
      if (kembali) { const b = tombol('Kembali', 'tipis', kembali); b.dataset.kembali = 1; panel.append(b); }
      panel.scrollTop = 0;
    });
  },
  async efek(a) {
    hud(); if (!a.length) return; const e = $('#efek'); e.replaceChildren();
    const jenis = t => /^Petunjuk/.test(t) ? 'bukti' : /^Kecurigaan \+|: kalah|tahu bahwa ketuamu/.test(t) ? 'awas' : '';
    Suara.main(a.some(t => jenis(t) === 'bukti') ? 'bukti' : a.some(t => jenis(t) && !/\+5$/.test(t)) ? 'curiga' : 'baik');
    for (const t of a) { const s = el('span', jenis(t)); s.textContent = t; e.append(s); setTimeout(() => s.remove(), 3600); }
  },
  petunjuk(judul, teks) { return new Promise(r => { const b = tombol('Mengerti', 'tombol', () => { Suara.main('pilih'); lembar.replaceChildren(); r(); }); selembar(el('span', 'cap', 'Petunjuk'), el('h2', '', judul), el('p', '', teks), b); b.focus({ preventScroll: true }); }); },
  /* Selalu tiga kartu. Ketuk satu, adegannya langsung dimulai. */
  hub(G, sisa) {
    return new Promise(r => {
      bersih(); pasang('kemah'); hud(); bawah.classList.add('lebar');
      const h = el('div', 'hub'), d = el('div', 'regu tiga'); h.append(el('h2', '', 'Siapa yang akan kutemui?'));
      TEMUI[G.hari].forEach((n, i) => { const ada = sisa.includes(n), b = kartu(n, ada ? '' : 'Sudah', () => { Suara.main('pilih'); bersih(); r(n); }); b.disabled = !ada; if (ada) b.dataset.k = i + 1; d.append(b); });
      h.append(d); panel.append(h);
    });
  },
  tebak(G) {
    return new Promise(r => {
      bersih(); pasang('api'); const d = el('div', 'empat');
      LAWAN.forEach(n => { const b = kartu(n, '', null, G.tanda[n] ? 'coret' : ''); b.disabled = true; d.append(b); });
      selembar(el('h2', '', 'Keempat nama sudah tercoret'), d, daftarCatatan(G), tombol('Ada yang tidak beres', 'tombol', () => { Suara.main('curiga'); lembar.replaceChildren(); r(); }));
    });
  },
  hasil(baris, menang) { return new Promise(r => { bersih(); selembar(el('h2', '', 'Hasil Ujian Khusus'), daftarTantangan(baris), el('p', '', menang >= PERLU ? `Kelas Empat memenangi ${menang} dari 3 tantangan. Semua murid selamat.` : `Kelas Empat memenangi ${menang} dari 3 tantangan. Itu belum cukup.`), tombol('Lanjutkan', 'tombol', r)); }); },
  kilas(a) { return new Promise(r => { const u = el('ul', 'kilas'); a.forEach(x => { const l = el('li', '', `<small>Hari ${x.h}</small>`); l.append(x.t); u.append(l); }); selembar(el('h2', '', 'Yang Tidak Dilihat Siapa Pun'), u, tombol('Lanjutkan', 'tombol', r)); }); },
  akhir(id, a, G) {
    return new Promise(() => {
      const s = new Set(baca('akhir') || []); s.add(id); tulis('akhir', [...s]); tulis('simpanan', null); kotak.hidden = true;
      selembar(el('span', 'cap', 'Akhir cerita'), el('h2', '', a.judul), el('p', '', a.petunjuk), el('ul', 'daftar', `<li>Tantangan yang dimenangi: ${G.menang} dari 3</li><li>Jawaban yang tulus: ${hitung(G).tulus} dari ${TULUS.length}</li><li>Akhir cerita yang sudah ditemukan: ${s.size} dari ${Object.keys(AKHIR).length}</li>`), el('p', '', 'Cobalah jawaban lain untuk menemukan akhir cerita yang berbeda.'), tombol('Kembali ke halaman judul', 'tombol', () => location.reload()));
    });
  },
};

/* ---------- catatan, menu, dan judul ---------- */
function daftarTantangan(baris) { return el('ul', 'hasil', baris.map(([t, m]) => `<li>${t}<b class="${m === null ? 'tunggu' : m ? '' : 'kalah'}">${m === null ? 'Belum' : m ? 'Menang' : 'Kalah'}</b></li>`).join('')); }
function daftarCatatan(G) { return G.catatan.length ? el('ul', 'daftar', G.catatan.map(c => `<li>${c}</li>`).join('')) : el('p', '', 'Belum ada bukti.'); }
function bukaDialog(judul, ...isi) { const k = el('div', 'kepala'); k.append(el('h2', '', judul), tombol('Tutup', 'tipis', () => dialog.close())); dialog.replaceChildren(k, ...isi); if (!dialog.open) dialog.showModal(); dialog.scrollTop = 0; }
dialog.addEventListener('click', e => { if (e.target === dialog) { const k = dialog.getBoundingClientRect(); if (e.clientX < k.left || e.clientX > k.right || e.clientY < k.top || e.clientY > k.bottom) dialog.close(); } });
const tombolSuara = () => { const t = () => `Suara: ${Suara.nyala ? 'nyala' : 'mati'}`, b = tombol(t(), 'tipis', () => { Suara.ubah(); b.textContent = t(); }); return b; };
$('#meter').onclick = () => G && bukaDialog('Kecurigaan', el('p', '', 'Jika batang ini penuh, orang-orang yang mencari Noah akan menemukannya.'));
$('#buka-catatan').onclick = () => {
  if (!G) return; if (['prolog', 'umum'].includes(G.fase)) return bukaDialog('Catatan', el('p', '', 'Belum ada catatan. Ujian khusus belum dimulai.'));
  const d = el('div', 'empat'); LAWAN.forEach(n => { const b = kartu(n, '', null, G.tanda[n] ? 'coret' : ''); b.disabled = true; b.classList.add('lihat'); d.append(b); });
  bukaDialog('Catatan', el('p', '', 'Menangkan sedikitnya dua dari tiga tantangan.'), daftarTantangan([[TANTANGAN[0], G.hari > 2 ? !!G.lomba : null], [TANTANGAN[1], null], [TANTANGAN[2], null]]), el('h3', '', 'Siapa ketua Kelas Satu?'), d, daftarCatatan(G));
};
$('#buka-menu').onclick = () => {
  const r = el('div', 'baris'); r.append(tombolSuara());
  if (document.fullscreenEnabled) r.append(tombol(document.fullscreenElement ? 'Keluar dari layar penuh' : 'Layar penuh', 'tipis', () => { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); dialog.close(); }));
  r.append(tombol('Halaman judul', 'tipis', () => location.reload()));
  const u = el('ul', 'kilas'); log.slice(-40).forEach(x => { const l = el('li', x.hati ? 'batin' : ''); if (x.nama) l.append(Object.assign(el('strong'), { textContent: `${x.nama}: ` })); l.append(x.teks); u.append(l); });
  bukaDialog('Menu', r, el('p', '', 'Permainan tersimpan otomatis setiap kali kamu selesai melakukan sesuatu.'), el('h3', '', 'Percakapan terakhir'), log.length ? u : el('p', '', 'Belum ada percakapan.')); dialog.scrollTop = 0;
};

function judul() {
  const s = baca('simpanan'), a = baca('akhir') || [], j = $('#judul'), d = el('div', 'isi', `${LIMAPULUH}<h1>Quiet Hand</h1><p>Kamu bisa menjawab semua soal, tetapi tidak ada yang boleh tahu. Selamatkan kelasmu dari belakang layar.</p>`), t = el('div', 'baris');
  const mulai = g => { G = g; log = []; j.hidden = true; j.replaceChildren(); jalankan(ui, G); };
  if (s?.versi === 4) t.append(tombol('Lanjutkan', 'tombol', () => mulai(s)), tombol('Mulai dari awal', 'tipis', () => bukaDialog('Mulai dari awal?', el('p', '', 'Permainan yang tersimpan akan dihapus.'), tombol('Hapus dan mulai', 'tombol', () => { dialog.close(); mulai(baru()); }))));
  else t.append(tombol('Mulai bermain', 'tombol', () => mulai(baru())));
  if (a.length) t.append(tombol(`Akhir cerita ${a.length}/${Object.keys(AKHIR).length}`, 'tipis', () => bukaDialog('Akhir Cerita', ...Object.entries(AKHIR).map(([k, x]) => el('div', 'akhiran', a.includes(k) ? `<strong>${x.judul}</strong><small>${x.petunjuk}</small>` : '<strong>Belum ditemukan</strong>')))));
  t.append(tombolSuara()); d.append(t); j.innerHTML = LATAR('fajar') + potret('Noah'); j.append(d); Suara.latar('fajar');
}
judul();
