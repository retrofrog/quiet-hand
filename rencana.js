/* Aturan level Ujian Diam. Pemain memilih paling banyak dua perubahan, lalu susun() merangkai kejadiannya.
   Langkah: [perintah, a, b, khusus]. j: jalan, u: ucap (tiap kata mengurangi satu poin), U: ucapan penting dengan sorotan wajah,
   p: pose, e: ekspresi, t: tunggu, n: isi hati Noah, x: kejadian. khusus 'r' hanya tampil di ramalan, 'k' hanya di kenyataan. */
const KELAS = { Vivian: 1, Adrian: 1, Chloe: 1, Owen: 1, Noah: 4, Ivy: 4, Claire: 4, Toby: 4, Marcus: 4 };
const kata = s => (s.match(/[A-Za-z]+/g) || []).length;
const SIFAT = {
  Noah: 'Ini aku. Kalau aku bergerak, semua orang akan melihat. Jadi, orang lain yang harus bergerak.',
  Ivy: 'Dia melihat semuanya, tetapi tidak pernah mengatakan apa-apa.',
  Claire: 'Dia mematuhi apa pun yang tampak seperti pengumuman resmi.',
  Toby: 'Dia tidak pernah bisa diam lebih dari satu menit.',
  Marcus: 'Dia langsung berteriak kalau dikagetkan. Namun, dia menuruti pesan dari teman.',
  Vivian: 'Dia selalu mencari siapa yang salah.',
  Adrian: 'Kelasnya hanya tenang kalau dia berbicara. Dia juga menyimpan setiap bukti.',
  Chloe: 'Dia tidak tahan melihat kertas yang belum dibacanya.',
  Owen: 'Dia penakut. Kalau dipegang, dia pasti berteriak minta tolong.',
};
const UBAH = {
  kertas: { nama: 'Kertas', ket: 'Tulis pengumuman palsu, lalu jatuhkan di dekat Claire.' },
  pesan: { nama: 'Pesan', ket: 'Kirim pesan kepada Marcus: "Jangan berteriak. Tangkap dia."' },
  isyarat: { nama: 'Isyarat', ket: 'Beri Toby isyarat supaya dia tetap diam.' },
  pintu: { nama: 'Pintu', ket: 'Kunci pintu kelas kami dari dalam.' },
  jendela: { nama: 'Jendela', ket: 'Buka kait jendela tangga. Angin malam akan bertiup ke pintu Kelas Satu.' },
};
function susun(pilih) {
  const p = Object.fromEntries(pilih.map(x => [x, 1])), L = [['n', 'Ini jam kedua puluh. Setiap kata mengurangi satu poin.']], R = [], jejak = [], korban = []; let tempel = false, gagal = '';
  if (p.jendela) { L.push(['x', 'jendela'], ['n', 'Kait jendela tangga sudah kubuka. Angin malam mulai masuk.']); }
  if (p.pintu) L.push(['x', 'kunci'], ['n', 'Pintu kelas kami sudah kukunci dari dalam.']);
  if (p.pesan) { L.push(['p', 'Noah', 'tunjuk'], ['e', 'Marcus', 'kaget'], ['n', 'Pesanku berpindah dari meja ke meja. Marcus membacanya, lalu mengangguk.'], ['p', 'Noah', ''], ['e', 'Marcus', '']); jejak.push('Marcus menyimpan pesanmu. Dia tahu siapa yang menyuruhnya.'); }
  if (p.isyarat) {
    L.push(['p', 'Noah', 'tutupmulut'], ['t', 600], ['e', 'Toby', 'senang', 'r'], ['U', 'Toby', 'Aku? Aku selalu diam!'], ['p', 'Toby', 'angkat', 'r'], ['u', 'Toby', 'Kambingku juga pendiam.'], ['e', 'Claire', 'marah', 'r'], ['u', 'Toby', 'Mengapa Claire marah?'], ['p', 'Toby', '', 'r'], ['p', 'Noah', ''], ['e', 'Claire', '', 'r'], ['e', 'Toby', '', 'r'], ['n', 'Menurut perhitunganku, Toby tidak mungkin diam.', 'r']);
    jejak.push('Toby melihat isyaratmu. Dia tahu bahwa kamu punya rencana.'); R.push(['isyarat', 'Isyarat', 1], ['Toby', 'Toby berbicara']);
  }
  if (p.kertas) {
    L.push(['n', 'Aku menulis: "Kalian sudah kehilangan dua belas poin. Periksa siapa yang berbicara."'], ['x', 'ambil'], ['e', 'Claire', 'kaget'], ['p', 'Claire', 'pegang'], ['n', 'Claire mengira itu pengumuman panitia yang salah alamat.']); R.push(['kertas', 'Kertas', 1], ['Claire', 'Claire']);
    if (p.pintu) {
      L.push(['j', 'Claire', 'dekatpintu4'], ['p', 'Claire', 'gemetar'], ['x', 'terkunci'], ['e', 'Claire', 'sedih'], ['n', 'Pintunya terkunci. Dua rencanaku saling membatalkan.'], ['p', 'Claire', ''], ['j', 'Claire', 'kursi'], ['e', 'Claire', '']); R.push(['pintu', 'Pintu terkunci', 1]); gagal = 'Claire tidak bisa keluar untuk menempelkan kertas itu.';
    } else {
      tempel = true;
      L.push(['j', 'Claire', 'tangga4'], ['j', 'Claire', 'tangga1'], ['x', 'tempel'], ['p', 'Claire', ''], ['j', 'Claire', 'tangga4'], ['j', 'Claire', 'kursi'], ['e', 'Claire', ''], ['n', 'Itu bohong. Mereka belum kehilangan satu poin pun.'],
        ['j', 'Chloe', 'pintu1'], ['e', 'Chloe', 'kaget'], ['t', 500], ['p', 'Chloe', 'tunjukkiri'], ['U', 'Chloe', 'Siapa yang berbicara?'], ['e', 'Owen', 'kaget'], ['p', 'Owen', 'angkat'], ['u', 'Owen', 'Bukan aku!'], ['e', 'Vivian', 'marah'], ['p', 'Vivian', 'tunjuk'], ['u', 'Vivian', 'Kamu berbohong!'], ['e', 'Adrian', 'kaget'], ['p', 'Adrian', 'angkat'], ['u', 'Owen', 'Aku diam!'], ['u', 'Vivian', 'Tadi kamu berbicara!'], ['u', 'Chloe', 'Kalian berdua, diam!'], ['n', 'Adrian tidak bisa menghentikan mereka tanpa berbicara.']);
      R.push(['tempel', 'Pintu Kelas Satu'], ['Chloe', 'Chloe membacanya'], ['ribut', 'Kelas Satu ribut']);
      if (p.jendela) { L.push(['x', 'angin'], ['n', 'Angin menerbangkan kertas itu keluar jendela. Tidak ada bukti yang tersisa.']); R.push(['jendela', 'Jendela', 1], ['hilang', 'Bukti hilang']); }
      else { L.push(['e', 'Adrian', ''], ['p', 'Adrian', ''], ['j', 'Adrian', 'tangga1'], ['x', 'simpan'], ['n', 'Adrian mencabut kertas itu dan menyimpannya.'], ['j', 'Adrian', 'kursi']); jejak.unshift('Adrian menyimpan kertas itu. Dia tahu bahwa ada orang lain di balik Claire.'); R.push(['Adrian', 'Adrian menyimpan bukti']); }
      L.push(['e', 'Marcus', 'senang'], ['e', 'Ivy', 'senang'], ['u', 'Toby', 'Hebat!']);
    }
  }
  if (!tempel) {
    L.push(['n', 'Kelas Satu mengirim Owen. Mereka ingin memancing Marcus.'], ['e', 'Owen', 'marah'], ['j', 'Owen', 'tangga1'], ['j', 'Owen', 'tangga4'], ['j', 'Owen', 'pintu4']); R.push(['Owen', 'Owen turun']);
    if (p.pintu) {
      L.push(['p', 'Owen', 'gemetar'], ['x', 'terkunci'], ['e', 'Owen', 'sedih'], ['p', 'Owen', ''], ['j', 'Owen', 'tangga4'], ['j', 'Owen', 'tangga1'], ['j', 'Owen', 'kursi'], ['e', 'Owen', ''], ['n', 'Sekarang semuanya diam, bahkan terlalu diam.'], ['t', 900], ['u', 'Toby', 'Sepi sekali, ya.'], ['n', 'Bertahan saja tidak cukup. Mereka juga harus berbicara.']);
      if (!p.kertas) R.push(['pintu', 'Pintu terkunci', 1]); R.push(['Toby', 'Toby bosan']); gagal ||= 'Tidak ada yang terpancing, tetapi Kelas Satu juga tidak berbicara.';
    } else {
      L.push(['p', 'Owen', 'tunjukkiri'], ['x', 'rak'], ['e', 'Marcus', 'marah'], ['e', 'Claire', 'kaget'], ['e', 'Ivy', 'kaget'], ['e', 'Toby', 'kaget', 'r'], ['u', 'Toby', 'Wah!']); R.push(['rak', 'Rak jatuh']);
      if (p.pesan) {
        L.push(['p', 'Marcus', 'tunjuk'], ['j', 'Marcus', 'dekatpintu4'], ['p', 'Owen', 'gemetar'], ['e', 'Owen', 'kaget'], ['U', 'Owen', 'Lepaskan aku!'], ['u', 'Owen', 'Tolong! Adrian!'], ['e', 'Chloe', 'kaget'], ['j', 'Chloe', 'tangga1'], ['u', 'Chloe', 'Owen!'], ['n', 'Itu lima kata. Marcus sendiri tidak bersuara sama sekali.'], ['e', 'Claire', 'sedih']);
        korban.push('Marcus mendapat catatan kekerasan. Suatu hari, catatan itu akan dipakai untuk melawannya.'); R.unshift(['pesan', 'Pesan', 1]); R.push(['Marcus', 'Marcus menangkap Owen'], ['teriak', 'Owen berteriak']);
      } else {
        L.push(['p', 'Marcus', 'gemetar'], ['U', 'Marcus', 'Siapa yang melakukan ini?'], ['u', 'Marcus', 'Keluar kamu!'], ['p', 'Marcus', ''], ['u', 'Claire', 'Marcus, diam!'], ['e', 'Claire', 'sedih'], ['n', 'Selalu saja Marcus yang terpancing.']); R.push(['Marcus', 'Marcus terpancing'], ['teriak', 'Marcus berteriak']);
        gagal ||= p.jendela ? 'Jendela itu tidak mengubah apa-apa di kelas kami.' : '';
      }
    }
  }
  const catatan = korban.length ? 'Hari ke-12. Dia tahu Marcus akan dihukum. Dia tetap melakukannya.' : tempel && !p.jendela ? 'Hari ke-12. Dia membuat orang lain bertindak untuknya. Claire tidak tahu.' : p.isyarat ? 'Hari ke-12. Dia memberi isyarat kepada temannya. Jadi, dia memang punya rencana.' : p.pesan ? 'Hari ke-12. Dia menyiapkan dua rencana. Hanya satu yang terpakai.' : 'Hari ke-12. Aku tidak menemukan apa pun untuk dicatat. Itu yang paling menakutkan.';
  return { langkah: L, rantai: R, jejak, korban, gagal, catatan };
}
const berlaku = (L, nyata) => L.filter(x => x[3] !== (nyata ? 'r' : 'k'));
function hitung(L, nyata) { const P = { 1: 20, 4: 20 }; for (const [c, a, b] of berlaku(L, nyata)) if (/u/i.test(c) && !(nyata && a === 'Toby')) P[KELAS[a]] -= kata(b); return P; }
function segelDari(R) { const P = hitung(R.langkah), w = P[4] > P[1]; return w ? [1, +!R.jejak.length, +!R.korban.length] : [0, 0, 0]; }
if (typeof module !== 'undefined') module.exports = { KELAS, SIFAT, UBAH, kata, susun, hitung, segelDari, berlaku };
