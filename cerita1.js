/* Tahun Pertama: Bersembunyi. Chapter 1 sampai 6. */

/* ---------- Chapter 1: Pintu Putih ---------- */
async function bab1() {
  await adegan('putih', {}, 'cerita putih'); mode('Chapter 1: Pintu Putih'); kamera(700, 600, 1.3); await kartuBab('Chapter 1', 'Pintu Putih');
  const D = $('#dunia'); for (const i of ['#layar', '#pintu']) D.querySelector(i).style.opacity = 0;
  await narasi('Dindingnya putih. Lantainya putih. Lampunya tidak pernah padam.', 'Kami menyebutnya Ruang Sunyi. Di sini, berbicara itu dilarang.', 'Kami tidak punya nama. Aku Empat.', 'Setiap bulan kami diuji. Beberapa kali dalam setahun, anak dengan nilai terendah dibawa pergi.', 'Pada tahun ketiga, aku mendengar sesuatu dari balik dinding kanan.');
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
  await narasi('Ujian terakhir hanya berisi satu pertanyaan. Pertanyaan yang sama muncul di layar selku dan di layar Tujuh.', 'Ujian itu menentukan siapa yang akan keluar.');
  tulis(''); await pola([2, 1, 3, 1, 2], ' '); await narasi('Tujuh mengetuk sesuatu dengan cepat.'); await mintaKetuk(POLA.sini, 'Jawab dia.'); sembunyiPola(); S.pilih.janji = 1;
  await narasi('Lalu, aku menjawab pertanyaan di layar.', 'Tujuh salah menjawab.'); D.querySelector('#layar').style.opacity = 0; D.querySelector('#pintu').style.opacity = 1; gaduh(.5, .25, 300);
  await narasi('Pintuku terbuka. Tidak ada yang bisa kulakukan untuknya.');
  const area = $('.dinding'), diamkan = () => tulis('Tanganku tidak mau bergerak.', true); area.addEventListener('pointerdown', diamkan); let ulang = true; (async () => { while (ulang) { await pola(POLA.sana, 'Kamu di sana?'); await jeda(500); } })();
  await narasi('Dari balik dinding, Tujuh masih mengetuk.'); await pikir('Aku tidak mengetuk balik.'); ulang = false; area.removeEventListener('pointerdown', diamkan); await jeda(300); sembunyiPola();
  kamera(260, 690, 1.6); await narasi('Direktur menungguku di lorong. Itulah pertama kalinya seseorang berbicara kepadaku tanpa memberi perintah.');
  await bicaraPolos('Direktur', 'Kami memerlukan sembilan tahun dan dua puluh empat anak untuk mendapat satu hasil yang sempurna.');
  await narasi('Dia meletakkan tangan di bahuku. Aku menghitung: empat detik. Itu cukup lama untuk tampak hangat, dan cukup singkat untuk tidak berarti apa-apa.');
  await bicaraPolos('Direktur', 'Kamu adalah mahakarya kami, Empat.'); await pikir('Aku tidak merasakan apa-apa. Menurut catatan mereka, itulah yang membuatku sempurna.');
}

/* ---------- Chapter 2: Nilai Tengah ---------- */
const CATATAN_NOAH = {
  Claire: 'Dia pemimpin yang tidak tahan melihat kesalahan, terutama kesalahannya sendiri. Dia bisa digerakkan dengan rasa bersalah.',
  Marcus: 'Tinjunya cepat, tetapi hatinya lebih cepat luluh. Dia bisa digerakkan dengan rasa setia.',
  Ivy: 'Dia pendiam dan suka menggambar kamar-kamar kosong. Dia terlalu jeli. Aku harus menjaga jarak darinya.',
  Toby: 'Dia badut kelas. Dia tidak berbahaya.',
};
async function bab2() {
  await kartuBab('Tahun Pertama', 'Bersembunyi'); mode('Chapter 2: Nilai Tengah'); await kelas('ujian', 'cerita'); angkat('Noah'); await kartuBab('Chapter 2', 'Nilai Tengah');
  await narasi('Lima bulan kemudian, Direktur membawaku ke kota untuk diperlihatkan kepada para pembeli. Aku melarikan diri di lampu merah.', 'Tujuanku Akademi Wexley. Aku mengenal sekolah itu dari sebuah kartu ujian. Wexley menerima siapa pun yang lulus ujian masuk, tanpa bertanya dari mana asalnya.', 'Temboknya tinggi, dan selama tiga tahun muridnya tidak boleh keluar, menelepon, atau dikunjungi.', 'Siapa pun yang lulus mendapat identitas baru yang dilindungi hukum. Sesudah itu, Ruang Sunyi tidak akan pernah bisa menemukanku lagi.', 'Hanya ada satu bahaya. Murid yang dikeluarkan akan diantar sampai ke gerbang, dan di luar gerbang itu ada mobil putih yang tidak pernah pergi.', 'Mereka tahu bahwa aku ada di balik tembok ini, tetapi mereka tidak bisa masuk. Selama aku tidak menonjol, tidak ada orang yang punya alasan untuk menyingkirkanku.');
  await pikir('Rencanaku sederhana. Jangan menang, jangan kalah, jangan diingat siapa pun.');
  await narasi('Di formulir pendaftaran, aku menulis nama yang kulihat di truk roti pagi itu: Noah.', 'Nilai ujian masukku tepat lima puluh. Aku ditempatkan di Kelas Empat, kelas yang selalu kalah.');
  await kamar({ Toby: 610, Noah: 110 }, 'cerita');
  await narasi('Teman sekamarku sedang berbicara ketika aku membuka pintu. Tidak ada orang lain di sana. Mungkin dia berbicara kepada lemari.'); await melangkah('Noah', 330);
  await bicara('Toby', 'Akhirnya kamu datang! Aku Toby. Aku sudah memilih ranjang yang menempel ke dinding, tetapi kita bisa berunding.', 'senang'); await bicara('Toby', 'Kamu suka kambing? Ayahku beternak kambing.', 'senang');
  S.pilih.kambing = await pilihDua([{ id: 'dingin', t: '"Noah."', b: 'Nama saja sudah cukup. Tidak ada yang mengingat orang pendiam.' }, { id: 'hangat', t: '"Noah. Aku belum pernah melihat kambing."', b: 'Itu benar. Seharusnya aku tidak mengatakannya.' }]);
  if (S.pilih.kambing === 'hangat') { await bicara('Noah', 'Noah. Aku belum pernah melihat kambing.'); await bicara('Toby', 'Kamu belum pernah melihatnya? Kalau begitu, nanti kugambarkan satu di dinding kelas!', 'kaget'); catat('kambing', 'Hari ke-1. Dia berkata bahwa dia belum pernah melihat kambing. Itu benar.', 1); }
  else { await bicara('Noah', 'Noah.'); await bicara('Toby', 'Hanya itu jawabanmu? Baiklah. Aku akan berbicara untuk kita berdua.', 'senang'); catat('kambing', 'Hari ke-1. Dia hanya menyebut sebuah nama. Nama itu pun bukan miliknya.', 0, true); }
  await bicara('Toby', 'Di kampungku, pernah ada seekor kambing yang berjalan sendiri ke balai kota. Ceritanya panjang.', 'senang'); await narasi('Dia tidak pernah menyelesaikan cerita itu. Setiap kali dia memulainya, cerita lain menyela.');
  wajah('Toby'); app.classList.add('gelap'); await melangkah('Toby', 790); kamera();
  await narasi('Malam itu, dia menyalakan radio kecil dan tidak mematikannya.', 'Katanya, dia tidak bisa tidur kalau terlalu sepi.');
  tulis(''); [392, 494, 440, 523].forEach((f, i) => bunyi(f, .5, .03, 'sine', i * .4)); await jeda(1500); await pola(POLA.sana, '', .05); await pikir('Pipa air, pikirku.'); sembunyiPola();
  app.classList.remove('gelap'); app.classList.add('pagi'); $('#roti').style.opacity = 1; await melangkah('Toby', 560, 700);
  await narasi('Keesokan paginya, ada sepotong roti yang masih hangat di mejaku.'); await bicara('Toby', 'Roti itu dari dapur. Aku kenal juru masaknya. Ayahku juga pembuat roti.', 'senang'); await bicara('Noah', 'Kemarin ayahmu beternak kambing.');
  await bicara('Toby', 'Pagi dia membuat roti, sore dia mengurus kambing. Orang kampungku rajin-rajin.', 'senang');
  S.pilih.roti = await pilihDua([{ id: 'hangat', t: '"Terima kasih."', b: 'Hanya dua kata, tetapi aku belum pernah mengucapkannya kepada siapa pun.' }, { id: 'dingin', t: 'Makan tanpa berkata apa-apa', b: 'Memakan roti tidak meninggalkan jejak.' }]);
  $('#roti').style.opacity = 0; bunyi(500, .08, .08);
  if (S.pilih.roti === 'hangat') { await bicara('Noah', 'Terima kasih.'); await bicara('Toby', 'Besok dan lusa akan kubawakan lagi.', 'senang'); catat('roti', 'Hari ke-2. Dia berterima kasih untuk sepotong roti.', 1); }
  else { await narasi('Aku memakannya sampai habis. Toby menungguku mengatakan sesuatu, lalu tertawa sendiri.'); catat('roti', 'Hari ke-2. Dia memakan roti itu tanpa berkata apa-apa.', 0, true); }
  await kelas('ujian'); kamera(378, 800, 1.1);
  await narasi('Aku mempelajari kelasku seperti mempelajari sebuah ujian.'); await bacaOrang(['Claire', 'Marcus', 'Ivy', 'Toby'], CATATAN_NOAH, 'Ketuk setiap temanku untuk membaca sifatnya.');
  await pikir('Aku menutup berkas Toby paling cepat. Lama sekali aku tidak membukanya lagi.');
}

/* ---------- Chapter 3: Ujian Diam ---------- */
async function bab3() {
  mode('Chapter 3: Ujian Diam'); await kelas('ujian'); await kartuBab('Chapter 3', 'Ujian Diam');
  await narasi('Di Wexley, kelas bertarung melawan kelas. Pada akhir tahun, kelas yang berada di urutan terakhir harus melepas satu murid.', 'Kelas Empat selalu berada di urutan terakhir.');
  kamera(412, 225, 1.5); await narasi('Ujian pertama kami bernama Ujian Diam. Selama dua puluh empat jam, setiap kata yang diucapkan mengurangi satu poin dari kelas pembicaranya.');
  kamera(300, 350, 1.72); await narasi('Lawan kami adalah Kelas Satu, yang dipimpin oleh Adrian Vale.', 'Dia tidak pernah meninggikan suara, karena semua orang selalu diam ketika dia berbicara.');
  await bicara('Claire', 'Kita pasti kalah.', 'sedih'); kamera(378, 800, 1.1); for (const n of ['Claire', 'Marcus', 'Ivy']) wajah(n, 'marah'); await narasi('Semua orang menatap Toby.'); await bicara('Toby', 'Mengapa kalian melihatku?', 'kaget');
  [784, 784, 784].forEach((f, i) => bunyi(f, .5, .1, 'sine', i * .5)); await narasi('Lalu, lonceng berbunyi.'); await pikir('Bagi orang lain, kesunyian ini berat. Bagiku, rasanya seperti pulang.', 'Aku bisa melihat apa yang akan terjadi sebelum terjadi. Di Ruang Sunyi, kami menyebutnya Prediction.');
  const H = await Level.main('ujian', berkas); terapkan('ujian', H);
  await kelas('ujian'); mode('Chapter 3: Ujian Diam'); for (const x of ['Claire', 'Marcus', 'Toby', 'Ivy']) wajah(x, 'senang'); kamera(378, 800, 1.1);
  await narasi('Kelas Empat menang untuk pertama kalinya dalam enam tahun.'); await bicara('Marcus', 'Kita menang! Kita benar-benar menang!', 'senang');
  await narasi('Semua orang membicarakan keajaiban terbesar hari itu: selama dua puluh empat jam, Toby tidak mengucapkan satu kata pun.'); await bicara('Toby', 'Aku sendiri heran! Rahangku sampai pegal karena terlalu lama ditutup!', 'senang');
  await pikir('Aku ikut tertawa. Aku menghitungnya: dua detik, dengan mulut sedikit terbuka.');
  if (H.R.korban.length) { wajah('Marcus', 'sedih'); await narasi('Sore itu, Marcus dipanggil ke ruang guru. Dia kembali dengan selembar surat peringatan, dan dia tidak menatap siapa pun.'); }
  kamera(300, 350, 1.72);
  if (H.R.jejak.some(t => /Adrian/.test(t))) await narasi('Di lantai atas, Adrian memegang kertas dari pintu itu, lalu memandangi kami satu per satu.', 'Dia sedang mencari tangan yang menggerakkan semua itu.');
  else await narasi('Di lantai atas, Adrian memeriksa pintu kelasnya. Tidak ada apa-apa di sana.', 'Dia tetap memandangi kami satu per satu, seperti orang yang baru saja menemukan lawan.');
  await kamar({ Noah: 250, Toby: 790 });
  await narasi('Malam itu, di antara suara radio, aku mendengarnya lagi.'); tulis(''); await pola(POLA.sana, '', .05); sembunyiPola();
  await pikir('Aku menahan napas sampai pagi. Pasti pipa air.', 'Aku, yang tidak pernah salah hitung, memilih untuk percaya kepada pipa air.');
}

/* ---------- Chapter 4: Lelang ---------- */
async function bab4() {
  mode('Chapter 4: Lelang'); await kelas('lelang'); await kartuBab('Chapter 4', 'Lelang');
  await narasi('Ujian kedua adalah lelang. Setiap kelas mendapat seratus koin untuk membeli bantuan bagi ujian tulis dua hari kemudian.', 'Ada tiga barang: kunci jawaban, waktu tambahan, dan selembar kertas kosong.');
  await bicara('Owen', 'Siapa yang mau membeli kertas kosong?', 'senang'); await narasi('Semua orang menertawakan kertas kosong itu.');
  await narasi('Bu Hale, guru pengawas kami, membacakan aturan lelang sampai habis.'); await bicara('Hale', 'Aturan terakhir: setiap barang dari lelang boleh dibawa ke ruang ujian.');
  await pikir('Hampir tidak ada yang mendengarkan kalimat itu.', 'Di ruangan yang melarang catatan apa pun, selembar kertas yang boleh diisi apa saja adalah barang paling mahal di sekolah ini.', 'Lalu, aku membaca label kunci jawaban itu. Di sudutnya ada huruf yang sangat kecil: "Tahun lalu."');
  kamera(300, 350, 1.72); await pikir('Kelas Satu belum membacanya. Aku hanya perlu membuat mereka menginginkan barang yang salah.');
  kamera(sosok.Toby.x, 860, 1.72); await pikir('Ada satu masalah. Sejak Ujian Diam, aku tidak bisa lagi meramalkan tindakan Toby.', 'Kalau dia hanya meneruskan ucapanku, aku masih bisa melihat akhirnya. Kalau aku membiarkannya memutuskan sendiri, Prediction berhenti di sebuah tanda tanya.');
  const H = await Level.main('lelang', berkas), ids = H.ids; terapkan('lelang', H);
  await kelas('lelang'); mode('Chapter 4: Lelang'); for (const x of ['Claire', 'Marcus', 'Toby', 'Ivy']) wajah(x, 'senang'); kamera(378, 800, 1.1);
  await narasi(ids.includes('buku') ? 'Kami menang lagi. Seluruh kelas memuji Claire.' : 'Kami menang lagi.');
  if (ids.includes('buku')) { await bicara('Claire', 'Gagasan itu muncul begitu saja ketika aku membaca buku perpustakaan. Aku sendiri heran.', 'senang'); await pikir('Aku mengangguk bersama yang lain.'); }
  if (H.R.buta) { await bicara('Toby', 'Ayahku bukan juru lelang. Aku hanya gugup, lalu angka-angka itu keluar sendiri!', 'senang'); await pikir('Dia berhenti tepat satu koin di bawah batas Adrian. Orang gugup tidak berhitung serapi itu.', 'Aku menyimpan pikiran itu di tempat aku menyimpan pipa air.'); }
  else if (H.R.korban.length) { wajah('Claire', 'sedih'); await narasi('Claire tertawa bersama yang lain, tetapi tangannya masih gemetar. Dia belum tidur nyenyak selama dua hari.'); }
  else await pikir('Semua orang mengingat wajahku yang ketakutan di ruang lelang. Itu wajah yang kubuat sendiri.');
  kamera(300, 350, 1.72); await narasi('Di lantai atas, Adrian tidak marah. Dia melakukan sesuatu yang lebih buruk: dia berpikir.');
}

/* ---------- Chapter 5: Teka-Teki ---------- */
async function bab5() {
  mode('Chapter 5: Teka-Teki'); await kelas('ujian'); $('#kertas').style.opacity = 0; $('#tempel').style.opacity = 1; await kartuBab('Chapter 5', 'Teka-Teki');
  kamera(820, 380, 1.72); await narasi('Seminggu kemudian, selembar teka-teki ditempel di dekat pintu Kelas Satu. Hadiahnya libur selama tiga hari.', 'Dalam dua hari, enam puluh satu murid mencobanya. Ada yang berdiri di sana berjam-jam.');
  await langkah('Toby', 'tangga4', 'tangga1', 'pegangan'); await langkah('Noah', 'tangga4', 'tangga1'); kamera(840, 380, 1.72);
  await narasi('Aku lewat di depannya bersama Toby.'); await pikir('Aku membacanya selama lima detik, sampai ke baris keempat.');
  pose('Toby', '', 'ketuk'); const a = terjemah(POLA.jangan); await jeda(ketukPola(POLA.jangan, .12) + 300); pose('Toby');
  await pikir(a ? `Jari Toby mengetuk pegangan tangga: "${a}"` : 'Jari Toby mengetuk pegangan tangga: tiga ketukan, lalu satu. Dia memang tidak bisa diam.', 'Aku terus berjalan.');
  await langkah('Noah', 'tangga4', 'kursi'); await langkah('Toby', 'tangga1', 'tangga4', 'kursi'); app.classList.add('pagi');
  await narasi('Sore harinya, Adrian turun ke kelas kami dan duduk di depanku.'); await langkah('Adrian', 'tangga1', 'tangga4', 'depannoah');
  await bicara('Adrian', 'Teka-teki itu salah. Di baris keempat, aku mengubah satu angka. Tidak ada orang yang bisa menyelesaikannya.', 'senang'); await narasi('Aku mengunyah rotiku.');
  await bicara('Adrian', 'Enam puluh satu orang mencobanya, karena mereka tidak tahu. Orang malas bahkan tidak membacanya.'); await bicara('Adrian', 'Namun, ada satu orang yang membacanya selama lima detik, sampai ke baris keempat, lalu pergi.');
  await bicara('Adrian', 'Aku duduk di balik pintu kelasku selama dua hari, Noah. Aku hanya ingin melihat siapa yang tidak mencoba.', 'senang');
  S.pilih.adrian = await pilihDua([{ id: 'sangkal', t: '"Aku tidak mengerti maksudmu."', b: 'Penyangkalan yang buruk masih lebih aman daripada pengakuan.' }, { id: 'diam', t: 'Diam dan terus mengunyah', b: 'Apa pun yang kukatakan akan menjadi bukti.' }]);
  if (S.pilih.adrian === 'sangkal') { await bicara('Noah', 'Aku tidak mengerti maksudmu.'); await bicara('Adrian', 'Tentu saja kamu tidak mengerti.', 'senang'); } else await narasi('Aku terus mengunyah. Adrian menunggu, lalu mengangguk, seolah-olah diamku adalah jawaban.');
  await bicara('Adrian', 'Aku tidak akan memberi tahu siapa pun. Sudah lama sekali aku tidak punya lawan.', 'senang'); wajah('Adrian'); await langkah('Adrian', 'tangga4', 'tangga1', 'kursi'); app.classList.remove('pagi');
  kamera(105, 860, 1.72); await pikir('Itulah kekalahan pertamaku. Aku memeriksa perasaanku, seperti biasa.', 'Anehnya, aku menemukan sesuatu. Rasanya hampir seperti senang.');
}

/* ---------- Chapter 6: Bangku Kosong ---------- */
async function bab6() {
  mode('Chapter 6: Bangku Kosong'); await kelas('ujian'); await kartuBab('Chapter 6', 'Bangku Kosong');
  await narasi('Dua kemenangan tidak cukup. Pada akhir tahun, Kelas Empat masih berada di urutan terakhir. Satu murid harus pergi.', 'Pada minggu yang sama, seorang murid Kelas Dua dipukul sampai pingsan di tangga timur.');
  kamera(sosok.Marcus.x, 860, 1.72); wajah('Marcus', 'sedih'); await narasi('Marcus sedang berada di dekat sana. Korban itu pernah menertawakan ayahnya. Tangan Marcus lecet.', 'Sekolah tidak perlu lagi memilih siapa yang harus pergi. Sidang itu yang memilihkan.');
  if (S.retak.Marcus) await narasi('Surat peringatan dari Ujian Diam masih ada di berkasnya. Surat itu dibacakan lebih dahulu.');
  await aula({ Hale: 230, Adrian: 430, Toby: 580, Noah: 700, Marcus: [860, 'sedih'] }); mode('Chapter 6: Bangku Kosong');
  await bicara('Hale', 'Saya akan membacakan aturan sidang. Terdakwa boleh berbicara. Saksi boleh berbicara.'); await bicara('Hale', 'Hanya ketua dewan murid yang boleh menutup sidang.');
  kamera(430, 760, 1.3); await narasi('Ketua dewan murid adalah Adrian Vale. Dia terpilih pada bulan pertama, tanpa lawan.');
  await bicara('Hale', 'Salinan lengkap sidang akan dikirim kepada keluarga semua murid. Itulah satu-satunya surat yang boleh keluar dari tembok ini.');
  await pikir('Aku tahu bahwa Marcus tidak bersalah. Dari jendela perpustakaan, aku melihat pelakunya.', 'Aku mengingat waktunya, sepatunya, dan tangan yang dia pakai. Aku bisa menyelamatkan Marcus dengan empat kalimat.', 'Sesudah empat kalimat itu, semua orang akan bertanya bagaimana murid bernilai lima puluh bisa mengingat sepatu orang dari jarak enam puluh meter.');
  await bicara('Hale', 'Apakah ada saksi?'); kamera(640, 760, 1.3); sosok.Toby.el.classList.add('balik'); await narasi('Toby menoleh kepadaku sekejap.'); sosok.Toby.el.classList.remove('balik');
  await pikir('Aku tidak akan berdiri. Aku sudah memutuskannya sebelum Bu Hale selesai bertanya.');
  S.pilih.marcus = await pilihDua([{ id: 'lantai', t: 'Menatap lantai', b: 'Aku tidak ingin melihat wajahnya.' }, { id: 'tatap', t: 'Menatap Marcus', b: 'Aku tetap akan diam. Setidaknya, aku tidak akan berpaling.' }]);
  if (S.pilih.marcus === 'tatap') { kamera(860, 760, 1.3); await narasi('Aku tetap diam, tetapi aku tidak berpaling. Di antara seratus wajah, mata Marcus berhenti padaku.', 'Dia mengerutkan dahi. Dia belum mengerti apa yang dia lihat.'); catat('marcus', 'Hari ke-190. Dia tahu bahwa Marcus tidak bersalah. Dia diam, tetapi dia tidak berpaling.'); }
  else { await narasi('Aku menatap lantai.'); catat('marcus', 'Hari ke-190. Dia tahu bahwa Marcus tidak bersalah. Dia menatap lantai.'); }
  await bicara('Hale', 'Tidak ada saksi. Marcus dikeluarkan dari Akademi Wexley.'); kamera(860, 760, 1.3); await narasi('Marcus tidak berteriak. Untuk pertama kalinya, dia tidak berteriak.');
  await gerbang({ Marcus: [300, 'sedih'], Noah: 80 }); mode('Chapter 6: Bangku Kosong');
  await narasi('Malam itu, Marcus duduk di halaman dekat gerbang dengan satu tas kecil.');
  S.pilih.tangga = await pilihDua([{ id: 'hangat', t: 'Duduk di sebelahnya', b: 'Aku tidak tahu apa yang harus kukatakan. Aku tetap berjalan ke sana.' }, { id: 'dingin', t: 'Melihat dari jauh', b: 'Orang yang diam di ruang sidang tidak berhak menghiburnya.' }]);
  if (S.pilih.tangga === 'hangat') { await melangkah('Noah', 200); await narasi('Dia menangis tanpa menutupi wajahnya. Aku duduk di sebelahnya.', 'Aku menghitung: tiga detik sebelum menepuk bahunya, dua detik sebelum melepaskannya.'); await bicara('Marcus', 'Terima kasih. Hanya kamu yang datang.', 'sedih'); catat('tangga', 'Malam itu, dia duduk di sebelah Marcus. Dia satu-satunya yang datang.', 1); }
  else { await narasi('Dari jauh, aku melihatnya menangis tanpa menutupi wajahnya. Tidak ada yang datang.'); catat('tangga', 'Malam itu, dia melihat Marcus dari jauh. Dia tidak mendekat.'); }
  await kamar({ Noah: 250, Toby: 790 }); mode('Chapter 6: Bangku Kosong');
  await bicara('Toby', 'Kamu tahu sesuatu, bukan?'); await bicara('Noah', 'Tidak.'); await narasi('Toby mengangguk. Malam itu, radionya menyala lebih keras daripada biasanya.');
  await gerbang({ Marcus: 520, Noah: 250, Ivy: 130 }, 'cerita pagi', { truk: 1 }); mode('Chapter 6: Bangku Kosong');
  await narasi('Pagi harinya, gerbang dibuka untuk Marcus.'); tampakkan('jeruji', 0); gaduh(.5, .2, 300); await keGerbang('Marcus'); angkat('Marcus');
  await narasi('Ayahnya menunggu di samping truk ikan yang sudah tua, lalu memeluknya begitu erat sampai tasnya jatuh.', 'Di belakang truk itu, mobil putih tetap diam. Orang di dalamnya bahkan tidak mengangkat kepala.'); await pikir('Marcus bukan orang yang mereka tunggu.'); tampakkan('jeruji', 1);
  await bicara('Ivy', S.pilih.marcus === 'tatap' ? 'Kamu menatap Marcus sampai dia keluar. Orang yang tidak tahu apa-apa akan menatap hakim.' : 'Kamu menatap lantai. Orang yang tidak tahu apa-apa akan menatap hakim.'); await narasi('Aku tidak menjawab.');
  await bicara('Ivy', 'Aku tidak akan bertanya mengapa. Aku hanya ingin tahu satu hal.'); await bicara('Ivy', 'Apa yang kamu inginkan, Noah?');
  S.pilih.ivy1 = await pilihDua([{ id: 'lulus', t: '"Lulus."', b: 'Itu jawaban yang paling aman.' }, { id: 'kosong', t: '"Tidak ada."', b: 'Itu jawaban yang paling dekat dengan kebenaran.' }]);
  await bicara('Noah', S.pilih.ivy1 === 'lulus' ? 'Lulus.' : 'Tidak ada.'); await narasi('Dia menulis sesuatu di sudut gambarnya.');
  await bicara('Ivy', S.pilih.ivy1 === 'lulus' ? 'Itu jawaban yang bagus. Tahun depan aku akan bertanya lagi, kalau-kalau kamu ingin menjawab dengan jujur.' : 'Itu hampir jujur. Tahun depan aku akan bertanya lagi.');
}
