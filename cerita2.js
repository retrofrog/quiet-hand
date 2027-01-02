/* Tahun Kedua: Diburu. Chapter 7 sampai 10. */

/* ---------- Chapter 7: Surat ---------- */
const CATATAN_BARU = {
  Lena: 'Dia terlalu ramah. Pada hari pertama, dia sudah tahu namaku dan menyebut dirinya penggemar Kelas Empat.',
  Silas: 'Nilai ujian masuknya tertinggi dalam sejarah sekolah. Pada minggu pertama, dia menantang Adrian bermain catur dan membuatnya berkeringat.',
  Wren: 'Dia sopan, sering sakit, dan selalu meminta maaf. Ketika setumpuk nampan jatuh di kantin dan semua orang terlonjak, dia terus mengunyah.',
};
const SURAT = [[2, 1, 2], [1, 3], [3, 1, 1], [2, 2, 1], [1, 2], [3, 2], [1, 1, 2], [2, 3]];
async function bab7() {
  await kartuBab('Tahun Kedua', 'Diburu'); mode('Chapter 7: Surat'); await kamar({ Noah: 250 }, 'cerita pagi'); await kartuBab('Chapter 7', 'Surat');
  await narasi('Tahun kedua dimulai dengan hujan, dua puluh murid baru, dan sepucuk surat tanpa nama di bawah bantalku.', 'Isinya bukan huruf, melainkan titik-titik.');
  await new Promise(r => { const h = el('div', `<h2>Surat tanpa nama</h2><div class="surat">${SURAT.map(p => p.map(g => `<u>${'<i></i>'.repeat(g)}</u>`).join('')).join('')}</div><p class="tulis">Salah satu dari mereka berasal dari Ruang Sunyi.</p><p class="kecil">Aku bisa membacanya. Itulah masalahnya.</p>`, 'halaman'); h.append(tombol('Bakar surat itu', 'utama', () => { tutup.hidden = true; gaduh(.6, .2, 1400); r(); })); tutup.className = 'buku'; tutup.replaceChildren(h); tutup.hidden = false; });
  await pikir('Hanya ada dua orang yang menciptakan bahasa itu. Salah satunya sudah dibawa pergi.', 'Berarti, Ruang Sunyi sudah mempelajarinya.', 'Aku tidak bertanya mengapa seorang pemburu mau memperingatkan buruannya. Kuanggap saja surat itu ancaman.');
  await narasi('Aku membakar surat itu, lalu mencuci tanganku tiga kali.', 'Mereka tidak bisa masuk untuk mengambilku. Jadi, mereka mengirim seorang murid.', 'Aku tidak perlu diseret. Aku hanya perlu diantar ke gerbang.');
  await aula({ Lena: [330, 'senang'], Silas: 540, Wren: [750, 'sedih'] }); mode('Chapter 7: Surat');
  await narasi('Dalam tiga hari, daftarku tinggal tiga nama.'); await bacaOrang(['Lena', 'Silas', 'Wren'], CATATAN_BARU, 'Ketuk setiap murid baru untuk membaca sifat mereka.');
  await bicara('Lena', 'Kakak dari Kelas Empat yang selalu menang, bukan? Aku penggemar kalian!', 'senang'); await pikir('Salah satu dari mereka sedang membacaku, seperti aku membaca mereka bertiga.');
  await kamar({ Noah: 330, Toby: 610 }); mode('Chapter 7: Surat');
  await bicara('Toby', 'Wajahmu serius sekali. Apakah kamu sedang jatuh cinta?', 'senang'); await bicara('Noah', 'Aku sedang berhitung.'); await bicara('Toby', 'Itu lebih menakutkan.', 'kaget');
  await pikir('Aku hampir tersenyum. Aku tidak merencanakannya, jadi aku tidak tahu berapa detik lamanya.'); wajah('Toby');
  await narasi('Di kelas, bangku Marcus masih kosong. Tidak ada yang mau mendudukinya.');
}

/* ---------- Chapter 8: Mata-Mata ---------- */
async function bab8() {
  mode('Chapter 8: Mata-Mata'); await kelas('bendera'); await kartuBab('Chapter 8', 'Mata-Mata');
  await narasi('Ujian tahun itu adalah perebutan bendera. Setiap kelas menyembunyikan satu bendera. Kelas yang benderanya ditemukan akan kalah.', 'Dua kali berturut-turut, Adrian menemukan bendera kami dalam waktu kurang dari sepuluh menit.');
  await pikir('Dia pintar, tetapi tidak sepintar itu. Ada orang di kelasku yang menjual rencana kami.');
  kamera(378, 800, 1.1); await narasi('Aku menyebut tiga tempat kepada tiga orang. Claire mendengar tentang menara air. Ivy mendengar tentang rumah kaca. Toby mendengar tentang rumah perahu.');
  app.classList.add('gelap'); await narasi('Malam itu, lampu senter Kelas Satu bergerak di sekitar rumah perahu.');
  await kamar({ Noah: 330, Toby: [790, 'sedih'] }); mode('Chapter 8: Mata-Mata');
  await narasi('Toby tidak menyangkal. Dia duduk di ranjangnya sambil memeluk lutut.'); await bicara('Toby', 'Adrian memberiku roti tambahan, dua potong sehari. Maafkan aku. Aku memang tidak bisa menolak roti.', 'sedih');
  await pikir('Aku memikirkan roti di mejaku setiap pagi. Jadi, dari sanalah asalnya.', 'Aku bisa menghancurkannya dalam satu hari. Aku menghitung untung ruginya, lalu menyadari bahwa aku sudah memutuskan sebelum mulai menghitung.');
  S.pilih.mata = await pilihDua([{ id: 'dingin', t: '"Kamu masih bisa berguna."', b: 'Aku tidak sanggup mengucapkan "tidak apa-apa". Hanya kalimat itu yang keluar.' }, { id: 'hangat', t: '"Rotinya enak."', b: 'Itu benar. Aku tidak tahu mengapa aku mengatakannya.' }]);
  if (S.pilih.mata === 'dingin') { await bicara('Noah', 'Kamu masih bisa berguna.'); await bicara('Toby', 'Baiklah. Aku akan berguna.', 'sedih'); catat('mata', 'Hari ke-38, tahun kedua. Dia tahu bahwa aku menjual rencananya. Dia berkata bahwa aku masih bisa berguna.'); }
  else { await bicara('Noah', 'Rotinya enak.'); await narasi('Toby menatapku lama sekali. Lalu, dia tertawa sampai terbatuk.'); await bicara('Toby', 'Kamu orang paling aneh yang pernah kukenal, Noah.', 'senang'); catat('mata', 'Hari ke-38, tahun kedua. Dia tahu bahwa aku menjual rencananya. Dia hanya berkata bahwa rotinya enak.', 1); }
  await pikir('Masih ada satu putaran. Rumah perahu itu kosong, jadi Adrian tahu bahwa aku sudah menemukan pembocornya.');
  const H = await Level.main('bendera', berkas), ids = H.ids; terapkan('bendera', H); S.pilih.bangku = ids.includes('bangku') ? 1 : 0; simpan();
  await kelas('bendera'); mode('Chapter 8: Mata-Mata'); for (const x of ['Claire', 'Toby', 'Ivy']) wajah(x, 'senang'); kamera(300, 350, 1.72);
  if (ids.includes('bangku')) { await narasi('Aku mengangkat bendera itu di depan Adrian.'); if (ids.includes('jujur') || ids.includes('percaya')) { await bicaraPolos('Noah', 'Pesan itu benar.'); await bicara('Adrian', 'Ya. Itu kejam sekali.', 'senang'); } else { await bicaraPolos('Noah', 'Kalian tidak sempat memeriksa kelas kalian sendiri.'); await bicara('Adrian', 'Empat puluh menit kami habis di depan pintumu. Itu kejam sekali.', 'senang'); } await narasi('Dia terdengar hampir kagum.'); await pikir('Claire masuk ke kelas itu sendirian semalam. Keberanian itu bukan buatanku.'); }
  else { await bicara('Adrian', 'Bendera itu tidak pernah berpindah dari rak kalian. Itu kejam sekali.', 'senang'); await narasi('Dia terdengar hampir kagum.'); }
  if (H.R.buta) { kamera(sosok.Toby.x, 860, 1.72); await pikir('Toby bisa saja menyelamatkan dirinya dengan berbohong kepada salah satu dari kami. Dia tidak melakukannya.'); }
  else if (H.R.korban.length) { kamera(sosok.Claire.x, 860, 1.72); wajah('Claire', 'sedih'); await narasi('Claire melipat surat peringatannya menjadi kecil sekali, lalu menyimpannya di saku. Dia tidak bertanya siapa yang mengunci pintu itu.'); }
  kamera(); await narasi('Sesudah itu, roti di mejaku tetap datang setiap pagi. Aku tidak bertanya dari mana asalnya.');
}

/* ---------- Chapter 9: Dua Serangan ---------- */
async function bab9() {
  mode('Chapter 9: Dua Serangan'); await kelas('ujian'); $('#kertas').style.opacity = 0; await kartuBab('Chapter 9', 'Dua Serangan');
  await narasi('Serangan pertama datang pada hari Selasa.', 'Setiap malam, aku menempelkan sehelai rambut di celah pintu lokerku. Pagi itu, rambutnya putus.', 'Di dalam loker, ada satu bundel kertas ujian akhir yang dicuri dari ruang guru. Pemeriksaan akan dimulai dua belas menit lagi.');
  await pikir('Panik membutuhkan waktu. Jadi, aku tidak panik.');
  await narasi('Ketika Bu Hale membuka lokerku di depan semua orang, dia hanya menemukan dua buku dan satu payung.');
  await narasi('Bundel itu sudah kembali ke lacinya sendiri, dalam urutan yang sama, dengan debu yang sama.', 'Serangan kedua tidak ditujukan kepadaku.');
  await aula({ Hale: 230, Adrian: 430, Toby: 580, Noah: 700, Claire: 860 }); mode('Chapter 9: Dua Serangan');
  await narasi('Claire dituduh menjual kertas ujian. Ada uang di bawah kasurnya. Ada catatan dengan tulisan tangannya. Ada dua saksi yang menangis dengan sangat meyakinkan.');
  if (S.retak.Claire) await narasi('Sudah beberapa kali aku menggerakkan Claire tanpa sepengetahuannya. Orang yang sering digerakkan tampak seperti orang yang menyimpan rahasia. Sidang tidak memerlukan waktu lama untuk percaya.');
  await pikir('Aku memahami permainannya. Kalau aku diam, Claire akan keluar melalui gerbang, lalu orang berikutnya menjadi sasaran.', 'Kalau aku berbicara, aku tidak akan pernah lagi menjadi murid bernilai lima puluh.');
  kamera(860, 760, 1.3); await narasi('Claire berdiri di tengah ruang sidang. Dia tidak menangis. Dia sedang mencari kesalahannya sendiri, karena dia yakin pasti ada.');
  await bicara('Hale', 'Apakah ada saksi?'); kamera(640, 760, 1.3); sosok.Toby.el.classList.add('balik'); await narasi('Toby menoleh kepadaku, sama seperti tahun lalu.'); sosok.Toby.el.classList.remove('balik');
  S.pilih.claire = await pilihDua([{ id: 'berdiri', t: 'Berdiri', b: 'Aku memikirkan truk ikan dan tas yang jatuh.' }, { id: 'ragu', t: 'Menatap lantai', b: 'Persembunyianku masih utuh. Aku hanya perlu diam satu kali lagi.' }]);
  if (S.pilih.claire === 'ragu') {
    await narasi('Aku menatap lantai. Lantainya sama dengan tahun lalu.'); await bicara('Hale', 'Tidak ada saksi. Kalau begitu, sidang akan membacakan keputusannya.'); gaduh(.3, .15, 500); await melangkah('Toby', 530, 400); kamera(530, 760, 1.3);
    await bicara('Toby', 'Tunggu, Bu! Claire tidak mungkin melakukannya. Dia bahkan mengembalikan pensil yang dia pinjam.', 'kaget'); await narasi('Beberapa orang tertawa.'); await bicara('Hale', 'Itu bukan kesaksian, Toby. Duduklah.');
    wajah('Toby', 'sedih'); kamera(530, 760, 1.3); await narasi('Toby tidak duduk. Dia tidak punya bukti apa pun. Dia hanya berdiri di sana dengan telinga yang memerah, sendirian.'); await pikir('Dia melakukan hal yang tidak kulakukan setahun yang lalu, padahal dia tidak punya empat kalimat.');
    await narasi('Aku berdiri.'); wajah('Toby'); catat('claire', 'Hari ke-88, tahun kedua. Dia diam lagi. Dia baru berdiri sesudah orang lain berdiri lebih dahulu.');
  }
  else { await narasi('Aku berdiri.'); catat('claire', 'Hari ke-88, tahun kedua. Dia berdiri untuk Claire, dan persembunyiannya berakhir.', 1); }
  await melangkah('Noah', 760, 500);
  await bicara('Noah', 'Uang itu dicetak bulan lalu. Lihat nomor serinya. Claire tidak pernah keluar dari tembok ini selama lebih dari setahun.'); await bicara('Noah', 'Catatan itu ditulis di atas meja kayu, sedangkan meja di kamar Claire terbuat dari besi. Lihat bekas serat di bawah hurufnya.');
  await bicara('Noah', 'Saksi pertama berkata bahwa lampu koridor menyala. Lampu itu rusak sejak hari Kamis.'); await bicara('Noah', 'Saksi kedua menangis selama sebelas menit tanpa sekali pun menyeka hidungnya.');
  kamera(); await narasi('Tidak ada yang bersuara.'); await bicara('Noah', 'Masih ada tujuh hal lain. Apakah saya perlu melanjutkan?');
  wajah('Claire', 'kaget'); await narasi('Claire bebas dalam lima menit. Dia memandangku seolah-olah aku baru saja berganti wajah.'); kamera(430, 760, 1.3); wajah('Adrian', 'senang'); await narasi('Di barisan depan, Adrian bertepuk tangan dengan pelan, satu kali.');
  await pikir('Persembunyianku berakhir. Mulai hari itu, setiap orang yang ingin naik akan mencoba menyingkirkanku lebih dahulu.', 'Anehnya, malam itu aku tidur nyenyak.');
  await gerbang({ Noah: 300, Ivy: 470 }, 'cerita pagi'); mode('Chapter 9: Dua Serangan');
  await narasi('Keesokan harinya, Ivy menemukanku di halaman.'); await bicara('Ivy', 'Sudah setahun. Apa yang kamu inginkan?');
  S.pilih.ivy2 = await pilihDua([{ id: 'lulus', t: '"Lulus."', b: 'Jawaban itu selalu berhasil.' }, { id: 'tidaktahu', t: '"Aku tidak tahu."', b: 'Aku belum pernah mengucapkan kalimat itu.' }]);
  if (S.pilih.ivy2 === 'lulus') { await bicara('Noah', 'Lulus.'); await bicara('Ivy', S.pilih.ivy1 === 'lulus' ? 'Kamu mengucapkannya lebih pelan daripada tahun lalu.' : 'Tahun lalu kamu menjawab "tidak ada". Jawaban itu lebih jujur.'); await narasi('Dia menutup bukunya tanpa menulis apa pun.'); }
  else { await bicara('Noah', 'Aku tidak tahu.'); await bicara('Ivy', 'Itu lebih baik.', 'senang'); await narasi('Dia menulis sesuatu, lalu menggarisbawahinya dua kali.'); }
}

/* ---------- Chapter 10: Jebakan ---------- */
async function bab10() {
  mode('Chapter 10: Jebakan'); await aula({ Hale: 230, Lena: 400, Silas: 520, Wren: 640, Toby: 770, Claire: 890 }); await kartuBab('Chapter 10', 'Jebakan');
  await narasi('Anak dari Ruang Sunyi bisa menyembunyikan kepintaran, rasa sakit, dan rasa takut.', 'Namun, tidak ada yang bisa menyembunyikan kebiasaan yang tidak dia sadari.', 'Di sana, pintu sel terbuka sekali sehari, sesudah bunyi dengung yang sangat pelan. Siapa pun yang tidak menghadap pintu dalam satu detik tidak diberi makan.');
  await narasi('Pada upacara pendiri sekolah, semua murid mengheningkan cipta selama satu menit.', 'Aku sudah memasang sebuah alat kecil di belakang panggung. Bunyinya terlalu pelan untuk diperhatikan oleh orang yang tidak pernah menunggunya.');
  tulis('Semua orang menunduk.', true); await new Promise(r => aksi.replaceChildren(tombol('Nyalakan dengung', 'utama', () => { aksi.replaceChildren(); r(); })));
  bunyi(62, 2.4, .16, 'sine'); bunyi(124, 2.4, .05, 'sine'); getar([400, 100, 400]); tulis(''); await jeda(700);
  /* Dua orang menoleh, bukan satu. Toby pulih lebih cepat, dan Noah tidak sedang melihat ke arahnya. */
  for (const n of ['Wren', 'Toby']) { sosok[n].el.classList.add('balik'); wajah(n, 'kaget'); } await jeda(1000); kamera(520, 760, 1.5); await jeda(600); sosok.Toby.el.classList.remove('balik'); wajah('Toby'); await jeda(400);
  await narasi('Hampir semua orang tetap menunduk. Satu murid baru menoleh ke pintu.'); kamera(640, 760, 1.5); await pikir('Anak itu Wren.', 'Lena memang hanya ramah, dan Silas memang hanya pintar. Aku mencoret dua nama itu.');
  sosok.Wren.el.classList.remove('balik'); wajah('Wren');
  await narasi('Aku begitu sibuk mengawasi murid baru sampai aku tidak melihat barisanku sendiri.');
  await gerbang({ Noah: 300, Wren: [560, 'sedih'] }); mode('Chapter 10: Jebakan');
  await narasi('Sesudah aku tahu harus melihat ke mana, sisanya mudah. Dua hari kemudian, aku menemui Wren di dekat gerbang. Semua bukti sudah siap: uangnya, tulisan palsunya, dan pengakuan kedua saksi.', 'Adrian menunggu di ruang guru bersama Bu Hale. Dia membantuku dengan satu syarat, yaitu pertandingan ulang.');
  await bicara('Noah', 'Kamu nomor berapa?'); wajah('Wren', ''); await narasi('Batuknya berhenti. Punggungnya menjadi lurus. Dalam satu tarikan napas, anak yang sakit-sakitan itu lenyap.');
  await bicara('Wren', 'Angkatan kedua tidak memakai nomor. Kami dilatih untuk menjadi kamu. Aku yang paling mirip.'); await bicara('Noah', 'Kalau begitu, kamu tahu bahwa kamu kalah.');
  await narasi('Wren memandangi semua bukti itu. Lalu, dia tertawa. Tawanya tulus, dan itulah yang membuatku berhenti menghitung.');
  await bicara('Wren', 'Kamu hanya memeriksa murid baru. Aku dikirim karena yang pertama terlalu lambat.', 'senang'); await bicara('Wren', 'Dia sudah ada di sini sejak hari pertamamu.', 'senang');
  kamera(); tampakkan('jeruji', 0); tampakkan('pintumobil'); gaduh(.5, .2, 300); await narasi('Sidangnya selesai sore itu dalam sepuluh menit. Wren tidak membela diri.', 'Di gerbang, pintu mobil putih itu terbuka untuknya.'); await keGerbang('Wren'); angkat('Wren'); tampakkan('pintumobil', 0); tampakkan('mobil', 0);
  await narasi('Wren masuk tanpa menoleh. Mobil itu pergi selama satu jam, lalu kembali ke tempatnya.'); tampakkan('mobil'); tampakkan('jeruji');
  await pikir('Seseorang sudah ada di sini sejak hari pertamaku.', 'Aku menghitung ulang semua orang yang kukenal. Untuk pertama kalinya, hitunganku tidak selesai sebelum pagi.');
}
