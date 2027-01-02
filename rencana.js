/* Aturan level Ujian Diam. Pemain memilih paling banyak dua perubahan, lalu susun() merangkai kejadiannya.
   Langkah: [perintah, a, b, khusus]. j: jalan, u: ucap (tiap kata mengurangi satu poin), U: ucapan penting dengan sorotan wajah,
   p: pose, e: ekspresi, t: tunggu, n: isi hati Noah, x: kejadian. khusus 'r' hanya tampil di ramalan, 'k' hanya di kenyataan. */
const KELAS = { Vivian: 1, Adrian: 1, Chloe: 1, Owen: 1, Noah: 4, Ivy: 4, Claire: 4, Toby: 4, Marcus: 4, Hale: 0 };
const kata = s => (s.match(/[A-Za-z]+/g) || []).length;
const SIFAT = {
  Noah: 'Ini aku. Kalau aku bergerak, semua orang akan melihat. Jadi, orang lain yang harus bergerak.',
  Ivy: 'Dia melihat semuanya, tetapi tidak pernah mengatakan apa-apa.',
  Claire: 'Dia mematuhi apa pun yang tampak seperti pengumuman resmi.',
  Toby: 'Dia sudah menahan diri selama dua puluh jam. Menurut perhitunganku, dia tidak akan tahan lebih lama.',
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
  if (p.pesan) { L.push(['p', 'Noah', 'tunjuk'], ['e', 'Marcus', 'kaget'], ['n', 'Pesanku berpindah dari meja ke meja. Marcus membacanya, lalu mengangguk.'], ['p', 'Noah', ''], ['e', 'Marcus', '']); jejak.push('Marcus menyimpan pesanku. Dia tahu siapa yang menyuruhnya.'); }
  if (p.isyarat) {
    L.push(['p', 'Noah', 'tutupmulut'], ['t', 600], ['e', 'Toby', 'senang', 'r'], ['U', 'Toby', 'Aku? Aku selalu diam!'], ['p', 'Toby', 'angkat', 'r'], ['u', 'Toby', 'Kambingku juga pendiam.'], ['e', 'Claire', 'marah', 'r'], ['u', 'Toby', 'Mengapa Claire marah?'], ['p', 'Toby', '', 'r'], ['p', 'Noah', ''], ['e', 'Claire', '', 'r'], ['e', 'Toby', '', 'r'], ['n', 'Menurut perhitunganku, Toby tidak mungkin diam.', 'r']);
    jejak.push('Toby melihat isyaratku. Dia tahu bahwa aku punya rencana.'); R.push(['isyarat', 'Isyarat', 1], ['Toby', 'Toby berbicara']);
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
      L.push(['p', 'Owen', 'gemetar'], ['x', 'terkunci'], ['e', 'Owen', 'sedih'], ['p', 'Owen', ''], ['j', 'Owen', 'tangga4'], ['j', 'Owen', 'tangga1'], ['j', 'Owen', 'kursi'], ['e', 'Owen', ''], ['n', 'Sekarang semuanya diam, bahkan terlalu diam.'], ['t', 900], ['u', 'Toby', 'Sepi sekali, bukan?'], ['n', 'Bertahan saja tidak cukup. Mereka juga harus berbicara.']);
      if (!p.kertas) R.push(['pintu', 'Pintu terkunci', 1]); R.push(['Toby', 'Toby bosan']); gagal ||= 'Tidak ada yang terpancing, tetapi Kelas Satu juga tidak berbicara.';
    } else {
      L.push(['p', 'Owen', 'tunjukkiri'], ['x', 'rak'], ['e', 'Marcus', 'marah'], ['e', 'Claire', 'kaget'], ['e', 'Ivy', 'kaget'], ['e', 'Toby', 'kaget', 'r'], ['u', 'Toby', 'Wah!']); R.push(['rak', 'Rak jatuh']);
      if (p.pesan) {
        L.push(['p', 'Marcus', 'tunjuk'], ['j', 'Marcus', 'dekatpintu4'], ['p', 'Owen', 'gemetar'], ['e', 'Owen', 'kaget'], ['U', 'Owen', 'Lepaskan aku!'], ['u', 'Owen', 'Tolong! Adrian!'], ['e', 'Chloe', 'kaget'], ['j', 'Chloe', 'tangga1'], ['u', 'Chloe', 'Owen!'], ['n', 'Itu lima kata. Marcus sendiri tidak bersuara sama sekali.'], ['e', 'Claire', 'sedih']);
        korban.push('Marcus mendapat surat peringatan. Suatu hari, surat itu akan dipakai untuk melawannya.'); R.unshift(['pesan', 'Pesan', 1]); R.push(['Marcus', 'Marcus menangkap Owen'], ['teriak', 'Owen berteriak']);
      } else {
        L.push(['p', 'Marcus', 'gemetar'], ['U', 'Marcus', 'Siapa yang melakukan ini?'], ['u', 'Marcus', 'Keluarlah kamu!'], ['p', 'Marcus', ''], ['u', 'Claire', 'Marcus, diam!'], ['e', 'Claire', 'sedih'], ['n', 'Selalu saja Marcus yang terpancing.']); R.push(['Marcus', 'Marcus terpancing'], ['teriak', 'Marcus berteriak']);
        gagal ||= p.jendela ? 'Jendela itu tidak mengubah apa-apa di kelas kami.' : '';
      }
    }
  }
  if (!gagal && hitung(L)[4] <= hitung(L)[1]) gagal = p.isyarat ? 'Menurut perhitunganku, Toby tidak mungkin diam, dan ucapannya menghabiskan poin kami.' : 'Marcus terpancing, dan kelas kami kehilangan poin.';
  const catatan = korban.length ? 'Hari ke-12. Dia tahu bahwa Marcus akan dihukum. Dia tetap melakukannya.' : tempel && !p.jendela ? 'Hari ke-12. Dia membuat orang lain bertindak untuknya. Claire tidak tahu.' : p.isyarat ? 'Hari ke-12. Dia memberi isyarat kepada temannya. Jadi, dia memang punya rencana.' : p.pesan ? 'Hari ke-12. Dia menyiapkan dua rencana. Hanya satu yang terpakai.' : 'Hari ke-12. Aku tidak menemukan apa pun untuk dicatat. Itu yang paling menakutkan.';
  const retak = [tempel && 'Claire', korban.length && 'Marcus', p.isyarat && 'Toby'].filter(Boolean);
  return { langkah: L, rantai: R, jejak, korban, gagal, catatan, retak };
}
const berlaku = (L, nyata) => L.filter(x => x[3] !== (nyata ? 'r' : 'k'));
function hitung(L, nyata) { const P = { 1: 20, 4: 20 }; for (const [c, a, b] of berlaku(L, nyata)) if (/u/i.test(c) && !(nyata && a === 'Toby')) P[KELAS[a]] -= kata(b); return P; }
function segelDari(R) { const P = hitung(R.langkah), w = P[4] > P[1]; return w ? [1, +!R.jejak.length, +!R.korban.length] : [0, 0, 0]; }

/* ---------- aturan umum untuk level sesudah Ujian Diam ----------
   Langkah tambahan: s: ubah angka kelas, S: tetapkan angka kelas, q: tanda tanya di atas Toby, B: Adrian membalas.
   Kalau hasil susun() memiliki buta: true, Noah tidak bisa melihat akhir Prediction itu. */
const ob = pilih => Object.fromEntries(pilih.map(x => [x, 1]));
function hitungUmum(A, L, nyata) { const P = { ...A.awal }; for (const [c, a, b] of berlaku(L, nyata)) { if (c === 's') P[a] = Math.max(0, Math.min(20, P[a] + b)); else if (c === 'S') P[a] = b; else if (A.kataMahal && /u/i.test(c) && !(nyata && a === 'Toby')) P[KELAS[a]] -= kata(b); } return P; }
function segelUmum(A, R) { return A.menang(hitungUmum(A, R.langkah, !!R.buta)) ? [1, +!R.jejak.length, +!R.korban.length] : [0, 0, 0]; }

/* ---------- Lelang ---------- */
const SIFAT_LELANG = {
  Noah: 'Kalau aku sendiri yang menawar, semua orang akan mengingat wajahku.',
  Ivy: 'Dia sudah membaca label kecil itu. Dia tidak akan mengatakannya kepada siapa pun.',
  Claire: 'Dia tidak bisa berpura-pura. Apa pun yang dia rasakan akan terlihat di wajahnya.',
  Toby: 'Apa pun yang kukatakan kepadanya akan sampai ke dua puluh orang sebelum makan siang. Namun, kalau dia harus memutuskan sendiri, aku tidak bisa lagi meramalkan tindakannya.',
  Marcus: 'Dia mau membantu siapa pun yang memintanya. Dia tidak pernah bertanya untuk apa.',
  Vivian: 'Dia memegang koin kelasnya. Dia suka menaikkan harga barang yang diinginkan orang lain.',
  Adrian: 'Dia tidak membaca barang. Dia membaca wajah orang yang menginginkan barang itu.',
  Chloe: 'Dia percaya kepada apa pun yang tertulis dengan rapi.',
  Owen: 'Dia menertawakan kertas kosong itu paling keras.',
  Hale: 'Bu Hale membacakan aturan lelang sampai habis. Hampir tidak ada yang mendengarkan kalimat terakhirnya.',
};
const UBAH_LELANG = {
  takut: { nama: 'Bisikan', ket: 'Katakan kepada Toby bahwa kelas kami pasti kalah tanpa kunci jawaban. Dia akan menyebarkannya.' },
  label: { nama: 'Label', ket: 'Tunjukkan huruf kecil di label kunci jawaban kepada Claire: "Tahun lalu."' },
  buku: { nama: 'Buku', ket: 'Selipkan satu gagasan di buku perpustakaan yang dipinjam Claire.' },
  tawar: { nama: 'Menawar', ket: 'Aku sendiri yang menawar kunci jawaban itu, dengan wajah takut.' },
  toby: { nama: 'Toby', ket: 'Minta Toby menawar untuk kelas kami. Aku tidak bisa meramalkan apa yang akan dia lakukan.' },
};
function susunLelang(pilih) {
  const p = ob(pilih), buta = !!p.toby, tenang = !!p.label, takut = !!p.takut && !tenang, L = [['n', 'Besok ada lelang. Ujian tulis diadakan dua hari sesudahnya. Angka di papan adalah nilai yang kuperkirakan.']], R = [], jejak = [], korban = [], K = s => { if (buta) s[3] = 'k'; return s; }, T = (...a) => L.push(...a.map(K));
  let gagal = '', kunci = 0, waktu = 0, kertas = 0;
  if (p.label) { L.push(['p', 'Noah', 'tunjuk'], ['e', 'Claire', 'kaget'], ['n', 'Aku menunjukkan huruf kecil di sudut label itu kepada Claire: "Tahun lalu."'], ['p', 'Noah', ''], ['e', 'Claire', '']); R.push(['label', 'Label', 1], ['Claire', 'Claire tahu']); }
  if (p.takut) {
    L.push(['u', 'Noah', 'Tanpa kunci jawaban itu, kita pasti kalah.'], ['e', 'Toby', 'kaget'], ['n', 'Aku mengatakannya kepada Toby, tepat ketika Kelas Satu lewat di depan pintu.'], ['U', 'Toby', 'Tanpa kunci itu, kita kalah!'], ['u', 'Toby', 'Noah sendiri yang mengatakannya!']); R.push(['takut', 'Bisikan', 1], ['Toby', 'Toby menyebarkannya']);
    if (tenang) L.push(['e', 'Toby', ''], ['n', 'Claire mendengarnya juga. Dia tidak takut, karena dia sudah membaca label itu.']);
    else { L.push(['e', 'Toby', ''], ['e', 'Claire', 'sedih'], ['p', 'Claire', 'gemetar'], ['n', 'Sebelum makan siang selesai, seluruh kelas sudah ketakutan. Malam itu, Claire tidak tidur.'], ['p', 'Claire', '']); korban.push('Claire ketakutan selama dua hari. Ketakutannya sungguhan, karena tidak ada yang memberi tahu dia.'); }
  }
  if (p.buku) { L.push(['n', 'Aku menyelipkan secarik catatan di buku perpustakaan yang dipinjam Claire. Isinya satu kalimat dari aturan lelang.']); R.push(['buku', 'Buku', 1]); }
  if (buta) { L.push(['p', 'Noah', 'tunjuk'], ['n', 'Aku meminta Toby menawar untuk kelas kami. Aku tidak memberi tahu dia apa yang harus dia tawar.'], ['p', 'Noah', ''], ['q', 'Toby', '', 'r'], ['n', 'Sejak Ujian Diam, aku tidak bisa lagi meramalkan tindakan Toby. Aku tidak bisa melihat akhirnya.', '', 'r']); R.push(['tanya', 'Toby', 1]); }
  T(['x', 'palu'], ['u', 'Hale', 'Barang pertama adalah kunci jawaban.']);
  if (buta) {
    T(['e', 'Toby', 'senang'], ['p', 'Toby', 'angkat'], ['U', 'Toby', 'Lima puluh koin!'], ['u', 'Toby', 'Ayahku juru lelang!'], ['e', 'Claire', 'kaget']);
    if (p.tawar) { T(['p', 'Noah', 'angkat'], ['e', 'Noah', 'kaget'], ['u', 'Noah', 'Lima puluh lima!'], ['p', 'Noah', ''], ['e', 'Noah', '']); jejak.push('Adrian mengingat wajah yang ikut menawar itu.'); R.push(['tawar', 'Menawar', 1]); }
    T(['u', 'Toby', 'Enam puluh! Tidak, tujuh puluh!'], ['n', 'Dia menawar melawan dirinya sendiri. Semua orang tertawa.'], ['B', 'Orang yang paling berisik di kelas itu menginginkannya. Berarti, seluruh kelas menginginkannya.'], ['p', 'Adrian', 'angkat'], ['u', 'Adrian', 'Delapan puluh.'], ['u', 'Toby', 'Sembilan puluh sembilan!'], ['u', 'Adrian', 'Seratus.'], ['x', 'palu'], ['p', 'Toby', ''], ['p', 'Adrian', ''], ['e', 'Toby', ''],
      ['n', 'Adrian menghabiskan seluruh koinnya. Toby berhenti tepat satu koin di bawahnya.'], ['u', 'Hale', 'Barang kedua adalah waktu tambahan.'], ['p', 'Claire', 'angkat'], ['u', 'Claire', 'Sepuluh koin.'], ['x', 'palu'], ['u', 'Hale', 'Barang terakhir adalah selembar kertas kosong.'], ['u', 'Claire', 'Satu koin.'], ['x', 'palu'], ['p', 'Claire', ''], ['e', 'Claire', '']);
    kunci = 1; waktu = 4; kertas = 1; R.push(['palu', 'Toby menawar'], ['Adrian', 'Adrian menghabiskan koinnya']);
  } else if (p.label && p.tawar) {
    L.push(['p', 'Noah', 'angkat'], ['e', 'Noah', 'kaget'], ['U', 'Noah', 'Enam puluh koin!'], ['B', 'Pemimpin mereka tenang, tetapi anak itu panik. Ada yang tidak beres dengan kunci itu.'], ['x', 'palu'], ['p', 'Noah', ''], ['e', 'Noah', ''], ['n', 'Adrian menurunkan tangannya. Kunci jawaban yang tidak berguna itu menjadi milik kami.'],
      ['u', 'Hale', 'Barang kedua adalah waktu tambahan.'], ['p', 'Adrian', 'angkat'], ['u', 'Adrian', 'Sembilan puluh koin.'], ['x', 'palu'], ['u', 'Hale', 'Barang terakhir adalah selembar kertas kosong.'], ['u', 'Adrian', 'Sepuluh koin.'], ['x', 'palu'], ['p', 'Adrian', ''], ['n', 'Dia membeli kertas kosong itu hanya supaya kami tidak memilikinya.']);
    waktu = 1; jejak.push('Adrian mengingat wajah yang menawar itu.'); R.push(['tawar', 'Menawar', 1], ['Adrian', 'Adrian curiga']); gagal = 'Wajah Claire yang tenang dan wajahku yang panik tidak cocok. Adrian melihatnya.';
  } else if (takut || p.tawar) {
    if (takut) L.push(['p', 'Claire', 'gemetar'], ['e', 'Claire', 'sedih'], ['U', 'Claire', 'Enam puluh koin!']);
    if (p.tawar) { L.push(['p', 'Noah', 'angkat'], ['e', 'Noah', 'kaget'], ['U', 'Noah', takut ? 'Tujuh puluh!' : 'Enam puluh koin!'], ['n', 'Wajahku kuatur supaya tampak takut: alis naik dan napas pendek.']); jejak.push('Adrian mengingat wajah yang menawar itu.'); R.push(['tawar', 'Menawar', 1]); }
    L.push(['B', takut ? 'Ketakutan di wajah Claire itu sungguhan. Berarti, kunci itu sangat berharga.' : 'Anak itu ketakutan. Berarti, kunci itu sangat berharga.'], ['p', 'Adrian', 'angkat'], ['u', 'Adrian', 'Sembilan puluh.'], ['x', 'palu'], ['p', 'Noah', ''], ['e', 'Noah', ''], ['u', 'Hale', 'Barang kedua adalah waktu tambahan.'], ['u', 'Adrian', 'Sepuluh koin.'], ['x', 'palu'], ['p', 'Adrian', ''], ['n', 'Tidak ada yang menawar melawannya. Kelas kami masih memandangi kunci yang lepas.'],
      ['u', 'Hale', 'Barang terakhir adalah selembar kertas kosong.'], ['e', 'Claire', 'sedih'], ['p', 'Claire', ''], ['u', 'Claire', 'Satu koin.'], ['x', 'palu'], ['n', 'Hanya kertas kosong itu yang tersisa untuk kami.']);
    kunci = 1; waktu = 1; kertas = 1; R.push(['Adrian', 'Adrian membeli kunci']); if (takut) R.splice(R.length - 1, 0, ['Claire', 'Claire ketakutan']);
  } else if (tenang) {
    L.push(['n', 'Claire tidak mengangkat tangan untuk kunci itu.'], ['B', 'Pemimpin mereka bahkan tidak melirik kunci itu. Periksa labelnya.'], ['e', 'Adrian', 'senang'], ['n', 'Adrian membaca huruf kecil itu, lalu tersenyum.'], ['e', 'Adrian', ''], ['u', 'Hale', 'Tidak ada penawar. Barang kedua adalah waktu tambahan.'], ['p', 'Claire', 'angkat'], ['u', 'Claire', 'Seratus koin.'], ['p', 'Adrian', 'angkat'], ['u', 'Adrian', 'Seratus koin.'],
      ['n', 'Tawaran kami sama. Menurut aturan, kelas dengan urutan lebih tinggi yang menang.'], ['x', 'palu'], ['p', 'Adrian', ''], ['u', 'Hale', 'Barang terakhir adalah selembar kertas kosong.'], ['u', 'Claire', 'Satu koin.'], ['x', 'palu'], ['p', 'Claire', '']);
    waktu = 1; kertas = 1; R.push(['Adrian', 'Adrian membaca label']); gagal = 'Ketenangan Claire memberi tahu Adrian bahwa kunci itu tidak berharga.';
  } else {
    L.push(['p', 'Claire', 'angkat'], ['u', 'Claire', 'Lima puluh koin.'], ['n', 'Claire menawar dengan tenang. Adrian memandangi wajahnya, lalu membaca label itu.'], ['p', 'Vivian', 'angkat'], ['u', 'Vivian', 'Sembilan puluh.'], ['u', 'Claire', 'Seratus koin.'], ['B', 'Cukup, Vivian. Biarkan mereka memilikinya.'], ['x', 'palu'], ['p', 'Vivian', ''], ['p', 'Claire', ''],
      ['n', 'Koin kami habis untuk kunci itu.'], ['u', 'Hale', 'Barang kedua adalah waktu tambahan.'], ['p', 'Adrian', 'angkat'], ['u', 'Adrian', 'Sepuluh koin.'], ['x', 'palu'], ['p', 'Adrian', ''], ['n', 'Tidak ada yang menawar kertas kosong itu.']);
    kunci = 4; waktu = 1; R.push(['Claire', 'Claire membeli kunci'], ['Adrian', 'Adrian menaikkan harga']); gagal = p.buku ? 'Gagasan di buku itu tidak berguna, karena kertasnya tidak kami beli.' : 'Kelas kami membeli jawaban untuk ujian tahun lalu.';
  }
  T(['x', 'ujian']);
  if (kunci === 1) T(['n', 'Kelas Satu menghafal kunci jawaban itu semalaman. Semua jawabannya untuk ujian tahun lalu.'], ['s', 1, -7]);
  if (kunci === 4) T(['n', 'Kelas kami menghafal kunci jawaban itu semalaman. Semua jawabannya untuk ujian tahun lalu.'], ['s', 4, -4]);
  if (waktu === 1) T(['n', 'Waktu tambahan menolong Kelas Satu sedikit.'], ['s', 1, 2]);
  if (waktu === 4) T(['n', 'Waktu tambahan menolong kami sedikit.'], ['s', 4, 2]);
  if (kertas && p.buku) { T(['n', 'Setiap barang dari lelang boleh dibawa ke ruang ujian. Claire sudah mengisi kertas itu dengan semua rumus.'], ['s', 4, 6]); R.push(['kertas', 'Kertas berisi rumus']); }
  else if (kertas) { T(['n', 'Kertas kosong kami tetap kosong. Tidak ada yang tahu apa yang harus ditulis di sana.']); gagal ||= 'Kertas itu boleh dibawa ke ruang ujian, tetapi tidak ada yang mengisinya.'; }
  if (kunci === 1) R.push(['kunci', 'Kunci tahun lalu']);
  const catatan = buta ? 'Hari ke-61. Dia memintaku menawar tanpa tahu apa yang akan kulakukan. Dia tetap memintanya.' : korban.length ? 'Hari ke-61. Dia membiarkan Claire ketakutan selama dua hari, karena ketakutan yang sungguhan lebih meyakinkan.' : p.tawar ? 'Hari ke-61. Dia berpura-pura takut di depan seluruh sekolah. Aku hampir percaya.' : 'Hari ke-61. Dia membiarkan kelasnya kalah dan tidak berbuat apa-apa.';
  return { langkah: L, rantai: R, jejak, korban, gagal, catatan, buta, hangat: buta, retak: [korban.length && 'Claire', p.buku && kertas && 'Claire'].filter(Boolean) };
}

/* ---------- Bendera ---------- */
const SIFAT_BENDERA = {
  Noah: 'Aku tahu siapa yang menjual rencana kami. Adrian juga tahu bahwa aku tahu.',
  Ivy: 'Dia menggambar denah sekolah, lalu melingkari satu ruangan: Kelas Satu.',
  Claire: 'Dia takut, tetapi dia tetap melakukan apa pun yang menurutnya benar.',
  Toby: 'Dia menjual rencana kami untuk dua potong roti sehari. Apa pun yang dia ketahui akan sampai ke Adrian.',
  Vivian: 'Kalau sebuah pintu terkunci, dia yakin ada sesuatu di baliknya.',
  Adrian: 'Kalau dia mengira sebuah pesan berasal dariku, dia akan menganggapnya jebakan.',
  Chloe: 'Dia memeriksa setiap tempat dengan teliti, satu per satu.',
  Owen: 'Dia selalu memeriksa kelasnya sendiri paling akhir.',
};
const UBAH_BENDERA = {
  bangku: { nama: 'Bangku', ket: 'Minta Claire menyembunyikan bendera kami di bawah bangku Adrian sendiri.' },
  jujur: { nama: 'Jujur', ket: 'Beri tahu Toby tempat bendera yang sebenarnya.' },
  bohong: { nama: 'Bohong', ket: 'Beri tahu Toby tempat palsu: jendela tangga.' },
  pintu: { nama: 'Pintu', ket: 'Kunci pintu kelas kami dari dalam.' },
  percaya: { nama: 'Toby', ket: 'Ceritakan semuanya kepada Toby, lalu biarkan dia memilih. Aku tidak bisa meramalkan pilihannya.' },
};
function susunBendera(pilih) {
  const p = ob(pilih), buta = !!p.percaya && !p.bohong, tempat = p.bangku ? 'kelas1' : 'kelas4', nama = p.bangku ? 'di bawah bangku Adrian' : 'di balik rak kelas kami', L = [['n', 'Ini putaran terakhir. Kelas Satu punya enam puluh menit untuk menemukan bendera kami.']], R = [], jejak = [], korban = [], K = s => { if (buta) s[3] = 'k'; return s; }, T = (...a) => L.push(...a.map(K));
  let gagal = '', lewati = '', terkunci = !!p.pintu && !buta;
  L.push(['x', p.bangku ? 'sembunyibangku' : 'sembunyirak'], ['n', p.bangku ? 'Semalam, Claire menyelipkan bendera itu di bawah bangku Adrian sendiri. Tangannya gemetar, tetapi dia melakukannya.' : 'Bendera kami ada di balik rak. Seluruh kelas melihatku meletakkannya di sana.']);
  if (p.bangku) R.push(['bangku', 'Bangku Adrian', 1], ['Claire', 'Claire meletakkannya']);
  if (p.pintu) { L.push(['x', 'kunci'], ['n', 'Pintu kelas kami sudah kukunci dari dalam.']); R.push(['pintu', 'Pintu terkunci', 1]); }
  const naik = () => T(['j', 'Toby', 'tangga4'], ['j', 'Toby', 'tangga1'], ['j', 'Toby', 'pintu1']), turun = () => T(['j', 'Toby', 'tangga1'], ['j', 'Toby', 'tangga4'], ['j', 'Toby', 'kursi'], ['e', 'Toby', '']);
  if (buta) {
    L.push(['p', 'Noah', 'tunjuk'], ['n', 'Aku menceritakan semuanya kepada Toby: tempat bendera itu, dan bahwa aku tahu dia menjualnya.'], ['p', 'Noah', ''], ['q', 'Toby', '', 'r'], ['n', 'Apa yang akan dia sampaikan kepada Adrian? Aku tidak bisa meramalkannya.', '', 'r']); R.push(['tanya', 'Toby', 1]);
    T(['e', 'Toby', 'sedih'], ['n', 'Toby memandangku lama sekali. Lalu, dia berdiri.']); if (p.pintu) T(['x', 'bukakunci'], ['n', 'Dia membuka kunci pintu itu tanpa bertanya.']);
    naik(); T(['U', 'Toby', 'Adrian! Aku membawa kabar.'], ['u', 'Toby', `Bendera kami ada ${nama}.`], ['u', 'Toby', 'Noah tahu bahwa aku menjualnya kepadamu.'], ['B', 'Kalau Noah tahu, pesan ini pasti jebakan. Periksa semua tempat lain.']); turun(); lewati = tempat; R.push(['Adrian', 'Adrian tidak percaya']);
  } else if (p.jujur && p.bohong) {
    L.push(['p', 'Noah', 'tunjuk'], ['n', 'Aku memberi tahu Toby dua tempat: tempat yang sebenarnya dan jendela tangga.'], ['p', 'Noah', '']); naik(); L.push(['U', 'Toby', 'Adrian! Aku membawa kabar.'], ['u', 'Toby', `Bendera kami ada ${nama}, atau di jendela tangga.`], ['B', 'Dua tempat? Kalau begitu, periksa keduanya.']); turun();
    R.push(['jujur', 'Jujur', 1], ['bohong', 'Bohong', 1], ['Toby', 'Toby menyampaikan keduanya']); gagal = 'Dua pesan yang berbeda hanya membuat Adrian memeriksa keduanya.'; jejak.push('Toby tahu bahwa aku memakainya sebagai corong.');
  } else if (p.jujur) {
    L.push(['p', 'Noah', 'tunjuk'], ['n', 'Aku memberi tahu Toby tempat bendera yang sebenarnya. Dia tahu bahwa aku tahu.'], ['p', 'Noah', '']); naik(); L.push(['U', 'Toby', 'Adrian! Aku membawa kabar.'], ['u', 'Toby', `Bendera kami ada ${nama}.`], ['u', 'Toby', 'Noah sendiri yang memberi tahu aku.'], ['B', 'Noah tahu siapa yang membocorkan rencananya. Jadi, pesan ini pasti bohong.']);
    R.push(['jujur', 'Jujur', 1], ['Toby', 'Toby menyampaikannya'], ['Adrian', 'Adrian tidak percaya']); jejak.push('Toby tahu bahwa aku memakainya sebagai corong.');
    if (terkunci) { L.push(['B', 'Tunggu. Pintu mereka terkunci. Tidak ada orang yang mengunci pintu demi sebuah kebohongan.']); gagal = 'Pintu yang terkunci membuat Adrian percaya kepada pesan itu.'; } else lewati = tempat; turun();
  } else if (p.bohong) {
    L.push(['p', 'Noah', 'tunjuk'], ['n', 'Aku memberi tahu Toby bahwa bendera itu ada di jendela tangga. Itu bohong.'], ['p', 'Noah', '']); if (p.percaya) L.push(['n', 'Aku tidak bisa menceritakan semuanya sambil berbohong. Yang sampai ke telinga Toby hanya kebohongannya.']); if (!p.bangku) L.push(['n', 'Toby tahu bahwa itu bohong, karena dia melihat sendiri tempat bendera itu. Dia tetap menyampaikannya.']); naik(); L.push(['U', 'Toby', 'Adrian! Aku membawa kabar.'], ['u', 'Toby', 'Bendera kami ada di jendela tangga.'], ['B', 'Pesan dari Noah pasti jebakan. Lewati jendela itu dan periksa semua tempat lain.']); turun();
    lewati = 'jendela'; R.push(['bohong', 'Bohong', 1], ['Toby', 'Toby menyampaikannya'], ['Adrian', 'Adrian melewati jendela']); gagal = 'Adrian memang tidak percaya, tetapi dia memeriksa semua tempat yang lain.'; jejak.push('Toby tahu bahwa aku membohonginya.');
  } else if (!p.bangku) {
    L.push(['n', 'Toby melihat sendiri tempat bendera itu. Sebelum lonceng berbunyi, Adrian sudah tahu.'], ['B', 'Pesan ini tidak berasal dari Noah. Berarti, pesan ini benar.']); R.push(['Toby', 'Toby menjualnya'], ['Adrian', 'Adrian percaya']); gagal = 'Toby menjual tempat itu, dan Adrian memercayainya.';
  } else { L.push(['n', 'Toby tidak tahu apa-apa, jadi dia tidak bisa menjual apa-apa.'], ['n', 'Tanpa bocoran, Kelas Satu memeriksa semua tempat satu per satu.']); gagal = 'Tanpa petunjuk apa pun, Adrian memeriksa semuanya, termasuk kelasnya sendiri.'; }
  let urutan = ['kelas4', 'jendela', 'kelas1'].filter(t => t !== lewati), temu = false; if (terkunci) urutan = urutan.slice(0, urutan.indexOf('kelas4') + 1);
  for (const t of urutan) {
    if (t === 'kelas4') {
      T(['e', 'Owen', 'marah'], ['j', 'Owen', 'tangga1'], ['j', 'Owen', 'tangga4'], ['j', 'Owen', 'pintu4']);
      if (terkunci) { L.push(['p', 'Owen', 'gemetar'], ['x', 'terkunci'], ['p', 'Owen', ''], ['e', 'Vivian', 'marah'], ['n', 'Pintu kami terkunci. Vivian yakin ada sesuatu di baliknya.'], ['n', 'Mereka memanggil Bu Hale. Empat puluh menit habis di depan pintu itu.'], ['x', 'bukakunci'], ['e', 'Vivian', '']); }
      T(['p', 'Owen', 'tunjukkiri'], ['x', 'rak'], ['s', 1, 1], ['e', 'Claire', 'kaget'], ['e', 'Ivy', 'kaget']); R.push(['rak', 'Rak dibongkar']);
      if (tempat === t) { T(['x', 'temu'], ['s', 4, -1], ['n', 'Owen menemukan bendera itu di balik rak.'], ['e', 'Claire', 'sedih']); temu = true; }
      else T(['n', 'Owen membongkar rak kami. Tidak ada apa-apa di sana.']);
      T(['p', 'Owen', ''], ['j', 'Owen', 'tangga4'], ['j', 'Owen', 'tangga1'], ['j', 'Owen', 'kursi'], ['e', 'Owen', ''], ['e', 'Claire', temu ? 'sedih' : ''], ['e', 'Ivy', '']);
    } else if (t === 'jendela') { T(['j', 'Chloe', 'pintu1'], ['j', 'Chloe', 'tangga1'], ['x', 'jendela'], ['s', 1, 1], ['n', 'Chloe memeriksa jendela tangga. Tidak ada apa-apa di sana.'], ['j', 'Chloe', 'kursi']); }
    else { T(['p', 'Adrian', 'tunjuk'], ['n', 'Adrian memeriksa kelasnya sendiri paling akhir. Masih ada empat menit.'], ['s', 1, 1]); if (tempat === t) { T(['x', 'temu'], ['s', 4, -1], ['e', 'Adrian', 'senang'], ['n', 'Dia menemukan bendera itu di bawah bangkunya sendiri, lalu tertawa.']); temu = true; } T(['p', 'Adrian', '']); }
    if (temu) break;
  }
  if (!temu) {
    if (terkunci) { T(['n', 'Lonceng akhir berbunyi sebelum mereka sempat memeriksa kelas mereka sendiri.']); korban.push('Bu Hale mencatat pintu terkunci itu sebagai pelanggaran. Claire, ketua kelas kami, menerima surat peringatan.'); }
    T(['x', 'lonceng'], ['e', 'Adrian', 'kaget'], ['n', p.bangku ? 'Ketika lonceng akhir berbunyi, aku mengambil bendera itu dari bawah bangku Adrian, di depan matanya.' : 'Ketika lonceng akhir berbunyi, bendera itu masih ada di balik rak. Mereka tidak pernah memeriksanya.']); R.push(['bendera', 'Bendera aman']); gagal = '';
  } else R.push(['temu', 'Bendera ditemukan']);
  if (temu) jejak.length = 0;
  const catatan = buta ? 'Hari ke-40, tahun kedua. Dia tahu bahwa aku menjual rencananya. Dia tetap menceritakan semuanya, lalu membiarkan aku memilih.' : korban.length ? 'Hari ke-40, tahun kedua. Claire menerima surat peringatan untuk pintu yang tidak dia kunci.' : 'Hari ke-40, tahun kedua. Dia memakai aku untuk mengatakan yang sebenarnya. Aku hanya corong.';
  return { langkah: L, rantai: R, jejak, korban, gagal, catatan, buta, hangat: buta, retak: [korban.length && 'Claire', (p.jujur || p.bohong) && !buta && 'Toby'].filter(Boolean) };
}

/* ---------- Mahkota ---------- */
const SIFAT_MAHKOTA = {
  Noah: 'Sekarang aku pemimpin kelas ini. Kalau kami berada di urutan terakhir, aku yang berjalan ke gerbang.',
  Ivy: 'Dia menggambar sebuah mahkota di sudut bukunya, lalu mencoretnya.',
  Claire: 'Dia akan mengikuti perintahku tanpa bertanya. Itu membuatku tidak nyaman.',
  Toby: 'Jarinya bergerak di atas meja. Dia ingin mengatakan sesuatu, tetapi tidak mengatakannya.',
  Vivian: 'Dia mencatat siapa berutang kepada siapa. Dua kelas lain berutang kepada kelasnya.',
  Adrian: 'Dia tidak pernah mau memimpin sebelum putaran terakhir. Kelas yang memakai mahkota selalu diserang.',
  Chloe: 'Dia tidak tahan mendengar kabar yang belum dia periksa. Dia selalu menemukan sumbernya.',
  Owen: 'Dia hanya takut kepada satu hal: kelasnya jatuh ke urutan terakhir.',
};
const UBAH_MAHKOTA = {
  hadiah: { nama: 'Hadiah', ket: 'Pada putaran pertama, berikan poin kelas kami kepada Kelas Satu. Mereka akan memimpin dan harus memakai mahkota.' },
  serang: { nama: 'Serang', ket: 'Ambil poin dari Kelas Satu sejak putaran pertama.' },
  kabar: { nama: 'Kabar', ket: 'Sebarkan kabar bahwa Kelas Satu mengincar semua kelas.' },
  diam: { nama: 'Diam', ket: 'Jangan mengambil poin dari siapa pun.' },
  akhir: { nama: 'Akhir', ket: 'Pada putaran terakhir, ambil poin dari Kelas Satu.' },
};
function susunMahkota(pilih) {
  const p = ob(pilih), L = [['n', 'Ada lima kelas dan lima putaran. Pemimpin kelas yang berada di urutan terakhir akan dikeluarkan.']], R = [], jejak = [], korban = [], put = n => L.push(['x', 'putaran' + n]), pukul1 = u => L.push(['x', 'keroyok1'], ['S', 1, u]), pukul4 = u => L.push(['x', 'keroyok4'], ['S', 4, u]); let gagal = '';
  put(1);
  if (p.hadiah) {
    L.push(['p', 'Noah', 'tunjuk'], ['n', 'Aku menulis perintah pertama: berikan poin kita kepada Kelas Satu.'], ['p', 'Noah', ''], ['e', 'Claire', 'kaget'], ['S', 1, 1], ['x', 'mahkota'], ['e', 'Adrian', 'kaget'], ['n', 'Kelas Satu memimpin. Mahkota itu diletakkan di kepala Adrian.'], ['e', 'Claire', ''], ['e', 'Adrian', '']); R.push(['hadiah', 'Hadiah', 1], ['mahkota', 'Mahkota untuk Adrian']);
    if (p.serang) {
      put(2); L.push(['p', 'Noah', 'tunjuk'], ['n', 'Perintah kedua: ambil poin dari Kelas Satu.'], ['p', 'Noah', ''], ['S', 1, 2], ['B', 'Mereka memberiku mahkota ini, lalu menyerangku. Semua kelas sudah melihatnya.']); put(3); pukul4(5); L.push(['e', 'Claire', 'sedih'], ['n', 'Sekarang semua kelas mengerti permainanku. Mereka menyerang kami.']); put(5); L.push(['S', 1, 1]);
      R.push(['serang', 'Serang', 1], ['Adrian', 'Adrian membongkarnya'], ['keroyok', 'Kami dikeroyok']); gagal = 'Kelas lain melihat kami menyerang kelas yang baru saja kami beri hadiah. Mereka mengerti permainannya.';
    } else if (p.kabar) {
      L.push(['n', 'Aku juga menyebarkan kabar bahwa Kelas Satu mengincar semua kelas.']); put(2); pukul1(3); put(3); pukul1(4); L.push(['S', 4, 4]); put(4); L.push(['B', 'Chloe menemukan sumber kabar itu dalam satu malam. Aku hanya perlu membacakannya di depan semua kelas.']); pukul4(5); L.push(['S', 1, 3], ['e', 'Claire', 'sedih']); put(5); L.push(['S', 1, 2]);
      R.push(['kabar', 'Kabar', 1], ['Chloe', 'Chloe menemukan sumbernya'], ['keroyok', 'Kami dikeroyok']); gagal = 'Mahkota itu sudah cukup. Kabar bohong hanya memberi Adrian sesuatu untuk dibongkar.'; jejak.push('Semua kelas tahu bahwa kabar itu berasal dari Kelas Empat.');
    } else {
      put(2); pukul1(2); L.push(['n', 'Tiga kelas lain melihat hal yang sama setiap kali mengangkat kepala: mahkota itu.']); if (!p.diam) L.push(['S', 4, 4]);
      put(3); pukul1(3); if (!p.diam) L.push(['S', 4, 3], ['n', 'Tidak ada yang menyerang kelas di urutan bawah. Kami naik tanpa dilihat.']);
      put(4); pukul1(4); if (!p.diam) L.push(['S', 4, 2]); L.push(['e', 'Adrian', 'marah'], ['B', 'Mahkota ini bukan hadiah, melainkan sasaran. Sayangnya, aturan melarangku melepasnya.'], ['e', 'Adrian', '']); R.push(['keroyok', 'Kelas Satu dikeroyok']);
      put(5);
      if (p.akhir) {
        L.push(['x', 'jangan', '', 'k'], ['n', 'Toby mengetuk meja. Aku mendengarnya. Aku tetap menulis perintahku.', '', 'k'], ['p', 'Noah', 'tunjuk'], ['n', 'Perintah terakhir: ambil poin dari Kelas Satu.'], ['p', 'Noah', '']); pukul1(5); L.push(['S', 4, 1], ['e', 'Adrian', 'sedih'], ['e', 'Claire', 'senang'], ['n', 'Kelas Satu jatuh ke urutan terakhir. Kelas Empat berada di puncak.']);
        R.push(['akhir', 'Pukulan terakhir', 1], ['Adrian', 'Adrian jatuh']); korban.push('Adrian Vale harus berjalan ke gerbang.');
      } else if (p.diam) { L.push(['n', 'Kami tidak pernah mengambil poin dari siapa pun. Kami tetap di urutan terakhir.'], ['e', 'Claire', 'sedih']); R.push(['diam', 'Diam', 1]); gagal = 'Adrian jatuh, tetapi kami tidak pernah naik. Kelas yang terakhir tetap kelas kami.'; }
      else { L.push(['n', 'Pada putaran terakhir, aku mengambil poin dari kelas yang paling lemah. Itu langkah yang aman.']); gagal = 'Adrian jatuh, tetapi tidak sampai ke dasar. Kami pun tidak sampai ke puncak.'; }
    }
  } else if (p.serang) {
    L.push(['p', 'Noah', 'tunjuk'], ['n', 'Perintah pertama: ambil poin dari Kelas Satu.'], ['p', 'Noah', ''], ['S', 1, 3], ['S', 4, 4], ['B', 'Aku sudah menduga serangan ini. Dua kelas lain berutang kepada kelasku.']); if (p.kabar) { L.push(['n', 'Kabar yang kusebarkan tidak dipercaya siapa pun. Mereka sudah melihat siapa yang menyerang lebih dahulu.']); jejak.push('Semua kelas tahu bahwa kabar itu berasal dari Kelas Empat.'); }
    put(2); pukul4(5); L.push(['e', 'Claire', 'sedih']); put(3); L.push(['S', 1, 2]); put(5); L.push(['S', 1, 1], ['e', 'Adrian', 'senang'], ['n', 'Pada putaran terakhir, Adrian naik ke puncak dalam satu langkah.']);
    R.push(['serang', 'Serang', 1], ['Vivian', 'Dua kelas membayar utang'], ['keroyok', 'Kami dikeroyok']); gagal = 'Adrian sudah menunggu serangan itu sejak putaran pertama.';
  } else if (p.kabar) {
    L.push(['n', 'Aku menyebarkan kabar bahwa Kelas Satu mengincar semua kelas.']); put(2); pukul1(3); put(3); pukul1(4); L.push(['S', 4, 4]); put(4); L.push(['B', 'Chloe menemukan sumber kabar itu dalam satu malam. Aku hanya perlu membacakannya di depan semua kelas.']); pukul4(5); L.push(['S', 1, 3], ['e', 'Claire', 'sedih']); put(5); L.push(['S', 1, 2]);
    R.push(['kabar', 'Kabar', 1], ['keroyok', 'Kelas Satu diserang'], ['Chloe', 'Chloe menemukan sumbernya'], ['keroyok', 'Kami dikeroyok']); gagal = 'Kabar bohong selalu punya sumber, dan Adrian menemukannya.'; jejak.push('Semua kelas tahu bahwa kabar itu berasal dari Kelas Empat.');
  } else if (p.diam) {
    L.push(['n', 'Kami tidak mengambil poin dari siapa pun. Tidak ada yang memperhatikan kami.']); put(2); L.push(['S', 4, 4]); put(3); L.push(['S', 4, 3], ['n', 'Kelas lain saling menjatuhkan. Kami naik sedikit, hanya karena mereka turun.']); put(5);
    if (p.akhir) L.push(['p', 'Noah', 'tunjuk'], ['n', 'Perintah terakhir: ambil poin dari Kelas Satu.'], ['p', 'Noah', ''], ['B', 'Satu pukulan tidak cukup untuk menjatuhkan kelasku. Belum ada kelas lain yang menyerang kami.']); else L.push(['S', 1, 1], ['e', 'Adrian', 'senang'], ['n', 'Adrian menunggu sampai putaran terakhir, lalu naik ke puncak dalam satu langkah.']);
    R.push(['diam', 'Diam', 1], ['Adrian', 'Adrian menunggu']); gagal = p.akhir ? 'Adrian tetap berada di urutan kedua, dan kami tetap di tengah.' : 'Kami selamat, tetapi Adrian yang mendapat permintaan itu.';
  } else {
    L.push(['n', 'Aku bermain seperti biasa dan mengambil poin dari kelas yang paling lemah.'], ['S', 4, 4]); put(2); L.push(['S', 4, 3], ['n', 'Kelas Dua memimpin, jadi Kelas Dua yang memakai mahkota. Semua kelas menyerangnya.']); put(4); L.push(['S', 4, 2]); put(5);
    if (p.akhir) { L.push(['p', 'Noah', 'tunjuk'], ['n', 'Perintah terakhir: ambil poin dari Kelas Satu.'], ['p', 'Noah', ''], ['B', 'Satu pukulan tidak cukup untuk menjatuhkan kelasku. Belum ada kelas lain yang menyerang kami.'], ['S', 4, 3]); R.push(['akhir', 'Pukulan terakhir', 1]); gagal = 'Adrian tidak pernah memakai mahkota, jadi tidak ada yang membantuku menjatuhkannya.'; }
    else { L.push(['S', 1, 1], ['e', 'Adrian', 'senang'], ['n', 'Adrian menunggu sampai putaran terakhir, lalu naik ke puncak dalam satu langkah.']); gagal = 'Adrian yang mendapat permintaan itu. Dia meminta berkas pendaftaran seorang murid Kelas Empat.'; }
    R.push(['mahkota', 'Mahkota untuk Kelas Dua'], ['Adrian', 'Adrian menunggu']);
  }
  return { langkah: L, rantai: R, jejak, korban, gagal, catatan: 'Hari ke-204, tahun ketiga. Dia menjatuhkan Adrian Vale tanpa bertanya kepada Adrian satu kali pun.', retak: [] };
}

const ATURAN = {
  ujian: { id: 'ujian', nama: 'Ujian Diam', awal: { 1: 20, 4: 20 }, kataMahal: true, UBAH, SIFAT, susun, menang: P => P[4] > P[1], maks: 3 },
  lelang: { id: 'lelang', nama: 'Lelang', awal: { 1: 16, 4: 10 }, UBAH: UBAH_LELANG, SIFAT: SIFAT_LELANG, susun: susunLelang, menang: P => P[4] > P[1], maks: 3 },
  bendera: { id: 'bendera', nama: 'Bendera', awal: { 1: 0, 4: 1 }, UBAH: UBAH_BENDERA, SIFAT: SIFAT_BENDERA, susun: susunBendera, menang: P => P[4] > 0, maks: 3 },
  mahkota: { id: 'mahkota', nama: 'Mahkota', awal: { 1: 2, 4: 5 }, UBAH: UBAH_MAHKOTA, SIFAT: SIFAT_MAHKOTA, susun: susunMahkota, menang: P => P[4] === 1, maks: 2 },
};
if (typeof module !== 'undefined') module.exports = { KELAS, SIFAT, UBAH, kata, susun, hitung, segelDari, berlaku, ATURAN, hitungUmum, segelUmum };
