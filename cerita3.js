/* Tahun Ketiga: Perang. Chapter 11 sampai 15, dan empat akhir cerita. */

/* ---------- Chapter 11: Mahkota ---------- */
async function bab11() {
  await kartuBab('Tahun Ketiga', 'Perang'); mode('Chapter 11: Mahkota'); await kamar({ Noah: 330, Toby: 610 }); await kartuBab('Chapter 11', 'Mahkota');
  await pikir('Seseorang sudah ada di sini sejak hari pertamaku. Orang itu selalu mengamatiku.', 'Orang itu cukup pintar untuk menemukanku, padahal orang lain tidak bisa.', 'Selama setahun, aku mengawasi semua orang. Orang itu tidak membuat satu kesalahan pun.', 'Bagaimana seorang pemburu bisa tiba sebelum buruannya? Aku menyimpan pertanyaan itu di tempat aku menyimpan pipa air.', 'Aku memeriksa semua nama, termasuk Toby. Aku mencoret namanya dalam satu detik. Anak dari Ruang Sunyi tidak tertawa sampai tersedak, dan tidak lupa di mana dia menaruh sepatunya.', 'Hanya satu nama yang tersisa, dan aku tidak menyukai jawaban itu: Adrian.');
  await bicara('Toby', 'Aku mencari tahu untukmu. Ini salinan buku pendaftaran. Lihat tanggalnya.'); await bicara('Toby', 'Murid lain mendaftar berbulan-bulan sebelum tahun ajaran dimulai. Dia mendaftar dua hari sebelum kamu.'); await pikir('Aku memeriksa kertas, tinta, dan cap sekolahnya. Salinan itu asli.', 'Adrian memang membantuku menjatuhkan Wren. Pemburu yang lambat tentu senang kalau saingannya disingkirkan.');
  await kelas('mahkota'); mode('Chapter 11: Mahkota');
  await narasi('Ujian terakhir kami bernama Mahkota. Ada lima kelas dan lima putaran. Pada setiap putaran, setiap kelas mengambil poin dari satu kelas pilihannya, atau memberikan poinnya kepada kelas lain.', 'Kelas yang memimpin sesudah putaran pertama harus memakai mahkota sampai ujian selesai.', 'Pemimpin kelas yang menang mendapat satu permintaan, apa pun itu. Pemimpin kelas yang berada di urutan terakhir akan dikeluarkan.');
  kamera(378, 800, 1.1); await narasi('Sejak sidang Claire, Kelas Empat memilihku sebagai pemimpin. Claire sendiri yang mengusulkannya.');
  await pikir('Aku sudah tahu apa yang akan kuminta: lulus hari itu juga, dengan identitas baru.', 'Adrian harus berada di urutan terakhir, dan Kelas Empat harus berada di puncak.');
  const H = await Level.main('mahkota', berkas); terapkan('mahkota', H);
  await gerbang({ Hale: 150, Noah: 330, Adrian: 540 }, 'cerita pagi'); mode('Chapter 11: Mahkota');
  await narasi('Adrian mengemasi barangnya dengan rapi, seperti biasa. Aku mengantarnya ke gerbang.'); await pikir('Aku ingin melihat wajahnya ketika dia kembali kepada mereka.');
  await bicara('Adrian', 'Kamu mengira aku musuhmu. Lucu sekali.'); await bicara('Adrian', 'Hanya kamu yang membuatku betah di sini.', 'senang'); wajah('Adrian');
  kamera(); tampakkan('jeruji', 0); gaduh(.5, .2, 300); await narasi('Gerbang terbuka. Dia melangkah keluar.'); await keGerbang('Adrian');
  await narasi('Mobil putih itu tidak bergerak. Pintunya tetap tertutup. Orang di dalamnya membalik halaman koran tanpa mengangkat kepala.');
  await pikir('Untuk Wren, pintu itu terbuka.', 'Untuk Marcus, pintu itu tetap tertutup.', 'Aku berdiri di gerbang itu, dan untuk pertama kalinya dalam hidupku, aku salah menghitung manusia.');
  await bicara('Noah', 'Satu permintaan. Apakah benar saya boleh meminta apa pun?'); await bicara('Hale', 'Apa pun itu.');
  await pikir('Aku bisa meminta identitas baru, jendela, dan laut. Aku bersembunyi selama tiga tahun untuk satu kalimat itu.', 'Namun, akulah yang salah menghitung. Dia tidak boleh membayarnya.');
  await bicara('Noah', 'Kembalikan dia.'); kamera(); wajah('Adrian', 'kaget'); const o = sosok.Adrian; pose('Adrian', '', 'jalan'); o.s = 1.3; letak('Adrian', 540, 1010, 1500); await jeda(1500); pose('Adrian'); tampakkan('jeruji');
  await narasi('Adrian menoleh. Selama tiga tahun, aku belum pernah melihatnya kehabisan kata.');
  await bicara('Adrian', S.pilih.adrian === 'sangkal' ? 'Dahulu kamu berkata bahwa kamu tidak mengerti maksudku. Sekarang aku yang tidak mengerti maksudmu. Mengapa kamu membuang permintaanmu untukku?' : S.pilih.adrian === 'diam' ? 'Dahulu kamu hanya mengunyah roti ketika aku bertanya. Sekarang kamu membuang permintaanmu untukku. Mengapa?' : 'Kamu membuang permintaanmu untuk orang yang baru saja kamu kalahkan. Mengapa?');
  S.pilih.minta = await pilihDua([{ id: 'dia', t: '"Aku salah menuduhmu."', b: 'Dia berhak mendengarnya dariku.' }, { id: 'ragu', t: '"Aku masih memerlukan lawan."', b: 'Dia tidak perlu tahu apa yang kukira tentang dirinya.' }]);
  if (S.pilih.minta === 'dia') { await bicara('Noah', 'Aku salah menuduhmu. Kukira kamu dikirim untuk membawaku pulang.'); await bicara('Adrian', 'Ke mana mereka mau membawamu pulang?'); await bicara('Noah', 'Mereka mau membawaku ke tempat yang tidak punya jendela.'); await bicara('Adrian', 'Kalau begitu, jangan pulang.', 'senang'); wajah('Adrian'); catat('minta', 'Hari ke-204, tahun ketiga. Dia memakai satu-satunya permintaannya untuk Adrian. Sesudah itu, mereka berbicara lama di gerbang.', 1); }
  else { await bicara('Noah', 'Aku masih memerlukan lawan.'); await bicara('Adrian', 'Kamu berbohong. Ketika gerbang itu terbuka, wajahmu seperti wajah orang yang salah hitung.', ''); await bicara('Adrian', 'Aku tidak akan bertanya. Hadiahnya kuterima.'); catat('minta', 'Hari ke-204, tahun ketiga. Dia memakai satu-satunya permintaannya untuk Adrian. Sesudah itu, dia pergi tanpa banyak berbicara.'); }
  S.lv.mahkota.n = 3; simpan(); toast('Segel "Tanpa korban" diraih.'); bunyi(784, .4, .1);
  await pikir('Kalau bukan Adrian, lalu siapa?', 'Salinan itu asli, tetapi hanya satu halaman. Di buku pendaftaran yang sebenarnya, pasti ada nama lain pada tanggal yang sama.', 'Seseorang memilih halaman itu untukku. Aku tidak pernah memberi tahu dia apa yang sedang kucari.');
  await narasi('Aku menaiki tangga asrama. Ada sembilan puluh enam anak tangga. Aku tidak berlari.');
}

/* ---------- Chapter 12: Toby ---------- */
async function bab12() {
  mode('Chapter 12: Toby'); await kamar({ Toby: 790 }, 'cerita gelap toby'); await kartuBab('Chapter 12', 'Toby', 'Chapter ini diceritakan oleh orang lain.'); const p = S.pilih, percaya = (S.lv.lelang?.buta || 0) + (S.lv.bendera?.buta || 0);
  [392, 494, 440, 523, 494].forEach((f, i) => bunyi(f, .5, .05, 'sine', i * .35));
  await narasi('Hal pertama yang kupelajari tentang berbicara adalah ini: orang tidak suka kalau kita diam terlalu lama.', 'Aku mempelajarinya dari radio. Selama tiga bulan, aku menirukan seorang penyiar sampai tenggorokanku berdarah. Namanya Toby. Aku mengambil namanya juga.', 'Tugasku mudah. Aku harus menjadi temannya, mencatat semua dosanya, lalu menghancurkannya.');
  await narasi('Aku tiba dua hari lebih awal. Aku memilih ranjang yang menempel ke dinding, karena aku tidak pernah bisa tidur di tempat lain.', 'Aku melatih kalimat pertamaku kepada sebuah lemari. Lalu, pintu terbuka, dan di sanalah dia berdiri. Dia Empat. Ternyata, dia lebih pendek daripada yang kubayangkan.');
  await narasi('Di kartu ujian nomor dua belas, ada gambar seekor kambing. Dahulu kami berdebat selama seminggu tentang suaranya. Jadi, pada menit pertama, aku bertanya: "Kamu suka kambing?"', p.kambing === 'hangat' ? 'Dia menjawab bahwa dia belum pernah melihat kambing. Dia berbohong kepadaku dengan kalimat yang benar.' : 'Dia hanya menyebut sebuah nama palsu. Dia tidak berkedip. Kupikir dia sudah lupa.');
  await narasi('Malam itu, aku mengetuk dinding.'); await mintaKetuk(POLA.sana, 'Ketuk dinding di samping ranjang: "Kamu di sana?"'); sembunyiPola();
  await narasi('Dia tidak menjawab. Aku menyalakan radio, supaya aku bisa berpura-pura bahwa dia tidak mendengarku karena radio itu.');
  if (p.tanya) await narasi('Suatu malam sesudah itu, dia mengetuk dinding itu lebih dahulu. Aku menjawab dengan dua ketukan, lalu ketakutan, lalu mengeraskan radio.');
  await narasi('Dahulu, di Ruang Sunyi, dia pernah mengetuk sebuah kalimat yang tidak pernah kulupakan: "Aku ingin tahu rasa roti yang masih hangat."', 'Jadi, aku bangun pukul lima setiap pagi dan mencuci panci di dapur, supaya juru masak memberiku sepotong. Ketika panci saja tidak cukup, aku menjual rencana kelas kepada Adrian.', p.roti === 'hangat' ? 'Pada hari kedua, dia berterima kasih. Aku hampir menjatuhkan piringnya.' : 'Dia memakannya setiap hari selama tiga tahun. Dia tidak pernah bertanya mengapa.');
  await narasi('Aku membuat orang tertawa. Itu tidak ada dalam tugasku.', 'Pada bulan kedua, Marcus tertawa sampai susu keluar dari hidungnya, dan aku berpikir: jadi, begini rasanya bersuara.');
  await narasi('Ketika teka-teki itu dipasang, aku mengetuk pegangan tangga: "Jangan."', 'Ketika dia menulis perintah untuk menjatuhkan Adrian, aku mengetuknya lagi, padahal akulah yang membuatnya percaya kepada kebohongan itu.', 'Aku menipunya dan memperingatkannya pada hari yang sama. Aku tidak bisa menjelaskannya.');
  if (percaya) await narasi(`${percaya > 1 ? 'Dua kali' : 'Satu kali'}, dia memercayaiku tanpa melihat akhirnya lebih dahulu. Padahal, dia selalu melihat akhir segala hal.`, 'Aku tetap mencatatnya, padahal itu bukan dosa.');
  await narasi(p.claire === 'ragu' ? 'Ketika Claire dituduh, dia menatap lantai lagi. Aku berdiri sebelum sempat berpikir. Aku tidak punya bukti. Aku hanya punya cerita tentang sebatang pensil.' : 'Ketika Claire dituduh, dia berdiri. Halaman itu tidak bisa kupakai untuk menjatuhkannya. Seharusnya aku kecewa. Ternyata, aku lega.');
  if (S.retak.Toby) await narasi(`${S.retak.Toby > 1 ? 'Dua kali' : 'Satu kali'}, dia memakaiku untuk rencananya, dan dia tahu bahwa aku mengerti. Aku mencatatnya dengan tulisan yang sangat rapi.`);
  await narasi('Setiap tahun, pada upacara pendiri sekolah, seorang pria dari yayasan menjabat tanganku dan berbisik, "Selesaikan." Setiap tahun aku menjawab, "Sebentar lagi."', 'Pada tahun kedua, mereka mengirim Wren karena aku terlalu lambat. Aku menyelipkan sepucuk surat di bawah bantalnya, dengan titik-titik kami. Dia mengira surat itu ancaman.', 'Pada upacara pendiri sekolah, ada bunyi dengung yang sangat pelan. Aku menoleh ke pintu sebelum sempat berpikir. Dia sedang mengawasi murid baru, jadi dia tidak melihatku.');
  await narasi('Pada malam Marcus dikeluarkan, aku bertanya kepadanya, "Kamu tahu sesuatu, bukan?"', 'Kalau dia menjawab "ya", aku akan membakar seluruh catatanku malam itu juga.', 'Dia menjawab, "Tidak." Malam itu, untuk pertama kalinya, aku menulis halaman yang bisa menjatuhkannya.');
  await narasi('Dari jendela kamar ini, gerbang terlihat jelas. Hari ini aku melihat Adrian melangkah keluar, lalu melangkah masuk lagi.');
  [392, 494, 440, 523, 494].forEach((f, i) => bunyi(f, .5, .05, 'sine', i * .35));
  await narasi('Sekarang aku mendengar langkahnya di tangga. Ada sembilan puluh enam anak tangga. Dia tidak berlari. Dia sudah tahu.');
  tulis('Radio itu masih menyala.', true); await new Promise(r => aksi.replaceChildren(tombol('Matikan radio', 'utama', () => { aksi.replaceChildren(); r(); })));
  bunyi(200, .12, .1, 'square'); tulis(''); await jeda(1400); await narasi('Untuk pertama kalinya dalam tiga tahun, kamar ini sunyi.');
}

/* ---------- Chapter 13: Orang di Seberang Dinding ---------- */
/* Kalimat Noah dari awal cerita muncul lagi, dicoret, lalu ditulis ulang dengan jujur. */
async function ralat(daftar) {
  const h = el('div'); tutup.className = 'ralat'; tutup.replaceChildren(h); tutup.hidden = false;
  for (const [lama, ...baru] of daftar) {
    const a = el('p', '', 'lama'), k = el('small', 'Ketuk untuk melanjutkan'); a.textContent = lama; h.replaceChildren(a, k); await ketukTutup(); a.classList.add('dicoret'); gaduh(.25, .12, 3000); getar(30); await jeda(800);
    for (const t of baru) { const b = el('p', '', 'baru'); b.textContent = t; h.insertBefore(b, k); await ketukTutup(); }
  }
  tutup.hidden = true;
}
async function bab13() {
  mode('Chapter 13: Orang di Seberang Dinding'); await kamar({ Noah: 110, Toby: 790 }); await kartuBab('Chapter 13', 'Orang di Seberang Dinding');
  await narasi('Pintu terbuka. Untuk pertama kalinya dalam tiga tahun, kamar kami sunyi.'); await melangkah('Noah', 300);
  await narasi('Toby duduk di ranjangnya, menghadap pintu. Dia tidak tersenyum. Tanpa suara, wajahnya seperti milik orang lain.', 'Dia mengangkat satu jari, lalu mengetuk dinding.');
  tulis(''); pose('Toby', '', 'ketuk'); await pola(POLA.sana, 'Kamu di sana?'); pose('Toby'); await jeda(500); sembunyiPola();
  await pikir('Kakiku tidak mau bergerak.'); await bicara('Noah', 'Kamu Tujuh.');
  await bicara('Toby', 'Dahulu, selama enam tahun, aku sering membayangkan suaramu. Pada hari pertama di kamar ini, aku tahu bahwa suaramu biasa saja.');
  kamera(); await narasi('Pada awal cerita ini, aku menulis beberapa hal kepadamu. Aku harus memperbaikinya.');
  await ralat([
    ['Lalu, aku menjawab pertanyaan di layar. Tujuh salah menjawab.', 'Pertanyaannya adalah: "Apakah kalian berdua punya cara untuk berkomunikasi?" Kalau kami berdua menjawab tidak, kami berdua akan hidup di lantai atas, di kamar yang punya jendela. Kalau salah satu mengaku, hanya dia yang menang.', 'Tujuh mengetuk: "Jawab tidak. Kita berdua." Aku membalas: "Aku di sini." Lalu, aku menulis seluruh bahasa kami di layar itu, sampai ke ketukan dan lelucon yang terakhir.'],
    ['Pintuku terbuka. Tidak ada yang bisa kulakukan untuknya.', 'Aku bisa menjawab "tidak". Itu hanya satu kata. Aku menghitung kemungkinan bahwa dia akan mengkhianatiku, dan angkanya tidak nol.'],
    ['Aku tidak merasakan apa-apa.', 'Ketika pintuku terbuka, Tujuh masih mengetuk: "Kamu di sana? Kamu di sana?" Aku mendengarnya sampai ke ujung lorong. Aku masih mendengarnya.'],
    ['Pasti pipa air.', 'Aku tahu. Sebagian dari diriku sudah tahu sejak malam pertama. Aku memilih untuk tidak menulisnya.'],
  ]);
  await bicara('Noah', 'Mengapa tidak kamu selesaikan pada minggu pertama?');
  await bicara('Toby', 'Lampu merah itu bukan kebetulan. Kartu ujian tentang Wexley itu juga bukan kebetulan.'); await bicara('Toby', 'Mereka membiarkanmu lari, karena mereka tahu ke mana kamu akan pergi: satu-satunya sekolah yang tidak bisa mereka masuki.'); await bicara('Toby', 'Aku sudah menunggu di sini dua hari sebelum kamu datang.');
  await bicara('Toby', 'Direktur tidak hanya ingin kamu pulang. Dia ingin kamu memiliki sesuatu dahulu, lalu kehilangannya.'); await bicara('Toby', 'Katanya, sesudah itu, tidak akan ada lagi yang bisa melukaimu.'); await bicara('Toby', 'Jadi, aku harus menjadi sahabatmu. Aku tidak tahu bahwa bagian itu akan mudah.', 'sedih');
  await bicara('Noah', 'Aku mencoret namamu dalam satu detik.'); await bicara('Toby', 'Aku tahu. Mereka melatihku untuk itu: berisik, ceroboh, dan hangat. Orang seperti itu tidak akan kamu periksa dua kali.'); await pikir('Itu hanya benar separuhnya. Aku tidak memeriksanya dua kali karena aku tidak ingin menemukan apa pun.');
  kamera(506, 774, 1.5); await narasi('Di mejanya, ada bekas segi empat pada debu, seukuran sebuah map tebal.'); await bicara('Noah', 'Apa isi map itu?');
  await bicara('Toby', 'Semuanya ada di sana. Halaman Marcus yang paling tebal.', 'sedih'); await bicara('Toby', 'Wren memalsukan bukti, dan karena itulah dia kalah. Aku tidak perlu memfitnahmu, Noah. Aku hanya menulis apa yang benar-benar kamu lakukan.', 'sedih');
  await pikir('Itu serangan yang sempurna. Tidak ada celah di dalamnya, karena tidak ada satu pun kebohongan.');
  await bicara('Toby', 'Pria dari yayasan itu datang pagi ini dan mengambil map itu. Katanya, tiga tahun sudah cukup.', 'sedih'); await bicara('Toby', 'Sidangnya besok pukul delapan. Kalau kamu pulang, aku bebas. Itu janji mereka.'); await bicara('Noah', 'Apakah kamu percaya?'); await bicara('Toby', 'Tidak. Namun, aku pernah memercayai orang yang lebih buruk.');
  kamera(); await narasi('Dia berbaring menghadap dinding. Malam itu, tidak ada radio.', 'Bahasa kami tidak pernah memiliki kata untuk "maaf".');
  tulis('Menjelang pagi, dinding itu masih ada di sana.', true); const g = await dengar($('.dinding'), { batas: 11000 });
  if (g?.join() === '2,2') { S.pilih.maaf = 1; bunyi(660, .18, .07); await pikir('Aku memakai kalimat yang seharusnya kuketuk tiga tahun yang lalu: "Aku di sini."'); await narasi('Lama sekali tidak ada jawaban. Aku mendengar napasnya berubah. Dia tidak mengetuk balik.', 'Kurasa itu adil.'); catat('maaf', 'Malam terakhir. Dia mengetuk dinding: "Aku di sini." Aku tidak menjawab. Aku tetap mencatatnya.', 1); }
  else if (g) await pikir('Tanganku mengetuk sesuatu yang bukan kata. Dia tidak bergerak.', 'Aku tahu kalimat mana yang seharusnya kuketuk. Aku tidak mengetuknya.');
  else await pikir('Aku tidak mengetuk. Sampai pagi, kami berdua berpura-pura tidur.');
}

/* ---------- Chapter 14: Daftar ---------- */
/* Daftar Toby berisi pilihan pemain sendiri. Pilihan yang hangat dibaca dengan suara lebih pelan. */
async function bacaDaftar() {
  const c = el('div', '<h2>Map Toby</h2>', 'catatan'), k = el('small', 'Ketuk untuk melanjutkan'); c.append(k); tutup.className = 'daftar'; tutup.replaceChildren(c); tutup.hidden = false; tutup.scrollTop = 0;
  for (const x of daftarCatatan()) { const p = el('p', '', x.h ? 'pelan' : ''); p.textContent = x.t; c.insertBefore(p, k); bunyi(x.h ? 330 : 200, .2, .05, 'sine'); tutup.scrollTop = tutup.scrollHeight; await ketukTutup(); }
  tutup.hidden = true;
}
async function bab14(langsung) {
  mode('Chapter 14: Daftar'); await aula({ Hale: 230, Adrian: 430, Claire: 560, Toby: 700, Noah: 860 }); if (!langsung) await kartuBab('Chapter 14', 'Daftar');
  if (!langsung) {
    await narasi('Seluruh sekolah hadir. Di luar gerbang, mobil putih itu menyalakan mesinnya.'); kamera(700, 760, 1.3);
    await narasi('Toby membacakan daftarnya sendiri. Suaranya datar. Tanpa lelucon, dia terdengar seperti orang yang membaca nama-nama di makam.', hangat() === 1 ? 'Satu baris dia baca dengan suara yang lebih pelan.' : hangat() ? 'Beberapa baris dia baca dengan suara yang lebih pelan.' : 'Dia tidak berhenti satu kali pun.');
    await bacaDaftar();
    kamera(560, 760, 1.3); wajah('Claire', 'kaget'); await narasi(S.retak.Claire ? 'Claire menutup mulutnya. Setiap kali dia mengira sedang bertindak sendiri, ternyata akulah yang menggerakkannya.' : 'Claire menutup mulutnya. Dia baru mengerti mengapa kelas kami tiba-tiba selalu menang.'); kamera(); await narasi('Orang-orang di barisan Kelas Empat mulai menggeser kursi mereka, menjauh dariku.');
  }
  await bicara('Hale', 'Terdakwa dituduh mengatur hasil ujian dan menyembunyikan kesaksian. Terdakwa boleh berbicara.');
  await pikir('Aku punya empat belas cara untuk memenangi sidang ini. Map itu hanya punya satu kelemahan, yaitu penulisnya.', 'Namanya palsu, dokumennya palsu, dan masa lalunya palsu. Kalau aku membuktikannya, Toby yang akan dikeluarkan. Aku hanya perlu menjual Tujuh sekali lagi.');
  kamera(700, 760, 1.3); await narasi('Toby sudah tahu. Dia mengangguk kecil, seperti orang yang mempersilakan.');
  kamera(860, 760, 1.3); await pikir('Aku memandang juru tulis di sudut ruangan, yang mencatat setiap kata.', 'Salinan lengkap sidang akan dikirim kepada keluarga semua murid. Ada empat ratus keluarga: hakim, wartawan, menteri, dan nelayan.', 'Ruang Sunyi bertahan selama belasan tahun karena tidak ada seorang pun yang pernah berbicara.');
  /* Pilihan terakhir tidak bisa dilihat lebih dahulu. */
  app.className = 'ramalan'; mode('Prediction'); tulis('?', true); [392, 330, 466].forEach((f, i) => bunyi(f, .4, .1, 'sine', i * .18)); await jeda(1700); app.className = 'cerita'; mode('Chapter 14: Daftar');
  await pikir('Aku mencoba melihat akhirnya. Tidak ada apa-apa di sana.', 'Untuk pertama kalinya, aku harus memilih tanpa melihat lebih dahulu.');
  const a = await pilihDua([{ id: 'bukti', t: 'Buktikan bahwa Toby palsu', b: 'Aku hanya memerlukan empat menit.' }, { id: 'akui', t: 'Akui semuanya', b: 'Semua yang tertulis di map itu benar.' }, { id: 'diam', t: 'Tetap diam', b: 'Aku sudah pernah diam di ruangan ini.' }]);
  if (a === 'bukti') return akhirMahakarya();
  if (a === 'diam') return hangat() >= 4 ? akhirTukar() : akhirGerbang(false);
  await bicara('Noah', 'Semua yang tertulis di map itu benar. Saya mengakuinya.'); await bicara('Noah', 'Mohon tulis ini lebih dahulu: Marcus tidak bersalah. Dia dikeluarkan karena saya diam.'); await bicara('Noah', 'Pelakunya murid Kelas Dua sendiri. Saya melihatnya dari jendela perpustakaan.'); kamera(860, 800, 1.5); await narasi('Juru tulis itu menulis.');
  const b = await pilihDua([{ id: 'sunyi', t: 'Sebutkan Ruang Sunyi', b: 'Empat ratus keluarga akan membacanya.' }, { id: 'cukup', t: 'Berhenti di sini', b: 'Toby akan bebas. Itu sudah cukup.' }]);
  if (b === 'cukup') return akhirGerbang(true);
  await bicara('Noah', 'Sekarang, mohon tulis yang ini juga. Nama saya bukan Noah.'); await bicara('Noah', 'Selama sembilan tahun, saya tinggal di sebuah tempat bernama Ruang Sunyi, empat puluh meter di bawah gedung arsip di Jalan Harrow nomor sembilan.'); await bicara('Noah', 'Ada dua puluh empat anak di sana. Saya akan menyebutkan nomor mereka satu per satu.');
  kamera(); await narasi('Seorang pria dari yayasan sekolah berdiri di barisan belakang. Aku mengenali jam tangannya. Aku pernah diperlihatkan kepadanya.'); await bicaraPolos('Pria dari yayasan', 'Cukup. Sidang ini ditutup.');
  kamera(430, 760, 1.3); await narasi('Semua orang menoleh kepada ketua dewan murid. Adrian Vale merapikan kertas di depannya.', 'Kemarin, aku mengusirnya dari sekolah ini. Kemarin juga, aku memberikan kebebasanku untuk membawanya kembali.');
  await bicara('Adrian', 'Hanya saya yang boleh menutup sidang. Terdakwa belum selesai berbicara. Silakan dilanjutkan.'); if (S.pilih.minta === 'dia') await narasi('Dia memandangku sekilas. Kemarin, aku memberi tahu dia tentang tempat yang tidak punya jendela. Ternyata, dia mengingatnya.');
  kamera(860, 760, 1.3); await narasi('Aku menyebutkan nomor pertama, lalu nomor kedua. Pada nomor empat, aku berkata, "Itu saya." Suaraku serak. Aku belum pernah berbicara sepanjang itu.', 'Pada nomor tujuh, aku berhenti.'); gaduh(.3, .15, 500); await narasi('Ada bunyi kursi bergeser.');
  await bicara('Toby', 'Tujuh tidak dibawa pergi. Tujuh ada di sini.'); await melangkah('Toby', 770, 700); kamera(815, 760, 1.3);
  await narasi('Dia berjalan ke tengah ruangan dan berdiri di sebelahku. Tangannya gemetar. Tanganku juga.', 'Di atas meja terdakwa, jarinya bergerak.');
  tulis(''); pose('Toby', '', 'ketuk'); await pola(POLA.sini, 'Aku di sini.'); pose('Toby'); await jeda(700); sembunyiPola();
  await narasi('Kami melanjutkan daftar itu bergantian, sampai nomor dua puluh empat.');
  return bab15();
}

/* ---------- Chapter 15: Dua Sel Kosong (akhir cerita terbaik) ---------- */
async function bab15() {
  mode('Chapter 15: Dua Sel Kosong'); await gerbang({ Ivy: 120, Claire: 250, Noah: 400, Toby: 640 }, 'cerita pagi'); await kartuBab('Chapter 15', 'Dua Sel Kosong');
  await narasi('Dua hari kemudian, kami berdua dikeluarkan. Aturan tetap aturan. Bu Hale harus berhenti dua kali untuk menarik napas ketika membacakan keputusannya.', 'Claire menunggu di dekat gerbang. Aku sudah menyiapkan diri untuk ditampar.');
  if ((S.retak.Claire || 0) > 1) { guncang(); gaduh(.2, .5, 900); await narasi('Dia menamparku. Aku sudah memperkirakannya, dan aku pantas menerimanya.'); } else await narasi('Dia tidak menamparku.');
  await bicara('Claire', 'Dari semua kemenangan itu, apakah ada satu saja yang benar-benar milikku?');
  if (S.pilih.bangku) await bicara('Noah', 'Ketika bendera kita disembunyikan di Kelas Satu, kamu yang masuk ke sana dan meletakkannya, padahal kamu gemetar. Aku tidak bisa membuat orang menjadi berani.');
  else await bicara('Noah', 'Ketika kamu dituduh, kamu berdiri di tengah ruangan dan mencari kesalahanmu sendiri, bukan mencari orang untuk disalahkan. Itu bukan buatanku.');
  await narasi('Dia menatapku lama, mencari kebohongan. Kali ini tidak ada.');
  await narasi('Ivy memberiku selembar gambar. Isinya sebuah kamar kosong, seperti biasa. Di gambar itu, pintunya terbuka.'); await bicara('Ivy', 'Ini tahun ketiga. Apa yang kamu inginkan?');
  kamera(640, 870, 1.3); await narasi('Aku memandang Toby, yang berdiri di dekat gerbang dengan satu tas kecil dan sebuah radio.');
  await pilihDua([{ id: 'kambing', t: '"Aku ingin tahu bagaimana cerita kambing itu berakhir."', b: 'Kali ini aku tidak menghitung jawabannya.' }]); await bicara('Noah', 'Aku ingin tahu bagaimana cerita kambing itu berakhir.');
  await bicara('Ivy', S.pilih.ivy1 === 'lulus' && S.pilih.ivy2 === 'lulus' ? 'Dua kali kamu menjawab "lulus". Baru kali ini kamu menjawab dengan jujur.' : 'Itu jawaban yang jujur.', 'senang'); await narasi('Ivy tersenyum. Dia tidak menulis apa-apa. Dia hanya menutup bukunya.', 'Lalu, dia menyerahkan secarik kertas titipan Adrian. Isinya hanya satu kalimat: "Aku masih menagih pertandingan ulang."'); wajah('Ivy');
  kamera(); tampakkan('jeruji', 0); tampakkan('direktur'); gaduh(.5, .2, 300); await narasi('Gerbang terbuka. Direktur berdiri di samping mobil putih itu, persis seperti dalam ingatanku.');
  await bicaraPolos('Direktur', 'Kamu kalah. Aku melatihmu untuk selalu menemukan jalan menang. Mengapa kamu memilih jalan ini?'); await narasi('Dia terdengar benar-benar heran.');
  await pikir('Aku mencari angkanya. Angka itu tidak ada.'); await bicara('Noah', 'Aku tidak menghitungnya.');
  kamera(); tampakkan('pintumobil'); await narasi('Dia membuka pintu mobil. Lalu, dia melihat ke arah jalan, dan tangannya berhenti.');
  for (const i of ['mobil', 'pintumobil']) $('#' + i).style.transform = 'translate(-46px, -44px) scale(.6)'; $('#direktur').style.transform = 'translate(-70px, -30px) scale(.8)'; tampakkan('truk'); tampakkan('antre'); gaduh(.8, .25, 200);
  await narasi('Sebuah truk ikan tua berhenti melintang di tengah jalan. Di belakangnya ada satu mobil lagi, lalu tiga. Sejauh mata memandang, jalan yang menanjak ke sekolah itu penuh.', 'Pria dari yayasan itu melarang kantor sekolah mengirim apa pun. Dia lupa pada satu aturan: salinan sidang adalah satu-satunya surat yang boleh keluar, dan ketua dewan murid yang menandatangani pengirimannya.', 'Malam itu juga, Adrian dan seluruh Kelas Satu menyalin catatan sidang sampai pagi. Dia sendiri yang menyerahkan empat ratus amplop kepada tukang pos di gerbang, ditambah satu amplop untuk seorang nelayan.', 'Dua hari sudah cukup bagi mereka untuk membaca, saling menelepon, dan berangkat.');
  await dariGerbang('Marcus', 540); wajah('Marcus', 'marah'); await narasi('Marcus turun dari truk. Dia lebih tinggi sekarang. Di tangannya ada setumpuk kertas, dan halaman pertamanya kusut, seperti sudah diremas lalu diratakan lagi.');
  await bicara('Marcus', 'Kamu tahu bahwa aku tidak bersalah.', 'marah'); await bicara('Noah', 'Ya.');
  await bicara('Marcus', S.pilih.tangga === 'hangat' ? 'Kamu duduk di sebelahku malam itu, dan kamu tahu.' : 'Kamu melihatku menangis malam itu, dan kamu tahu.', 'marah'); await bicara('Noah', 'Ya.');
  if (S.pilih.marcus === 'tatap') { await bicara('Marcus', 'Di ruang sidang itu, kamu menatapku. Perlu dua tahun bagiku untuk mengerti arti tatapan itu.', 'marah'); await bicara('Noah', 'Ya.'); }
  if (S.retak.Marcus) { await bicara('Marcus', 'Surat peringatan pada Ujian Diam itu juga ulahmu.', 'marah'); await bicara('Noah', 'Ya.'); }
  kamera(470, 870, 1.3); gaduh(.3, .6, 700); getar(140); guncang(); wajah('Noah', 'kaget'); await narasi('Dia memukulku, tepat di rahang. Aku bisa menghindar. Aku tidak menghindar.'); wajah('Noah'); wajah('Marcus', 'sedih'); await narasi('Aku jatuh terduduk. Lalu, dia menarikku berdiri dan membuka pintu truknya.');
  await bicara('Marcus', 'Masuklah, kalian berdua. Baunya memang tidak enak.', ''); kamera();
  await narasi('Aku menoleh sekali lagi. Orang-orang mengelilingi Direktur dan bertanya, semuanya sekaligus, semakin lama semakin keras.', 'Dia membuka mulutnya, tetapi tidak menemukan satu kata pun.');
  await narasi('Salah seorang ibu di jalan itu adalah hakim. Malam itu, polisi membuka pintu putih di Jalan Harrow. Di dalamnya, ada sembilan belas anak dari angkatan kedua. Perlu waktu lama untuk meyakinkan mereka bahwa mereka boleh menjawab.');
  for (const n of ['Noah', 'Toby', 'Marcus']) { keGerbang(n, 1600); await jeda(350); } await jeda(1500); for (const n of ['Noah', 'Toby', 'Marcus']) angkat(n);
  await narasi('Truk itu melaju ke arah laut dengan jendela terbuka. Ada angin, bunyi mesin, dan ayah Marcus yang bersenandung dengan nada sumbang.', 'Aku belum pernah mendengar begitu banyak suara sekaligus.', 'Di pangkuanku ada sepotong roti dari dapur Wexley. Aku membaginya menjadi dua.');
  await bicaraPolos('Toby', 'Rotinya masih hangat.');
  await narasi('Lalu, dia diam. Jarinya bergerak di atas pintu truk. Kali ini dia tidak memakai tiga kalimat lama itu. Dia memakai bahasa kami yang lengkap.'); tulis(''); await jeda(ketukPola([1, 3, 2, 1], .12) + 200); await pikir('Dia mengetuk: "Ceritakan sesuatu."');
  await bicaraPolos('Noah', 'Aku tidak punya cerita.'); tulis(''); await jeda(ketukPola([2, 1, 1, 3], .12) + 200); await pikir('Dia mengetuk lagi: "Karang saja. Aku melakukannya selama tiga tahun."');
  await narasi('Aku berpikir lama sekali.'); await bicaraPolos('Noah', 'Dahulu, ayahku beternak kambing.');
  await narasi('Bahu Toby mulai berguncang. Aku memerlukan satu detik untuk mengerti bahwa dia sedang tertawa.', 'Aku memerlukan satu detik lagi untuk menyadari bahwa aku juga tertawa, dan aku sama sekali tidak menghitungnya.', 'Aku terus bercerita. Ketika kambing itu sampai di balai kota, aku menoleh.', 'Toby sudah tertidur, tanpa radio.');
  tamat('sel');
}

/* ---------- tiga akhir cerita yang lain ---------- */
async function akhirMahakarya() {
  await bicara('Noah', 'Saksi ini memakai nama palsu. Saya bisa membuktikannya.'); kamera();
  await narasi('Aku memerlukan empat menit. Aku menunjukkan nama seorang penyiar radio, tanggal pendaftaran, dan tanda tangan yang tidak pernah sama.', 'Toby tidak membantah satu kali pun.');
  await gerbang({ Noah: 250, Toby: 540 }, 'cerita gelap', { pintumobil: 1 }); mode('Akhir cerita'); tampakkan('jeruji', 0);
  await narasi('Di gerbang, pintu mobil putih itu terbuka untuknya.'); await keGerbang('Toby');
  tulis(''); pose('Toby', '', 'ketuk'); await pola(POLA.sana, 'Kamu di sana?'); await pola(POLA.sana, 'Kamu di sana?'); sembunyiPola(); await narasi('Sebelum masuk, Toby mengetuk pagar besi.'); await pikir('Aku tidak mengetuk balik.'); angkat('Toby'); tampakkan('pintumobil', 0); tampakkan('jeruji');
  app.className = 'cerita pagi'; tampakkan('jeruji', 0); tampakkan('direktur'); tampakkan('pintumobil');
  await narasi('Aku lulus sebagai murid terbaik, dengan identitas baru.', 'Pada hari kelulusan, mobil putih itu masih menunggu. Direktur hanya membukakan pintunya.'); await bicaraPolos('Direktur', 'Kamu boleh pergi ke mana saja.');
  await pikir('Aku memikirkan semua tempat yang bisa kudatangi, dan semua orang yang menungguku di sana.', 'Daftarnya kosong.'); await keGerbang('Noah'); angkat('Noah'); tampakkan('pintumobil', 0);
  await narasi('Aku masuk ke mobil itu sendiri.'); tamat('mahakarya');
}
async function akhirGerbang(mengaku) {
  kamera();
  if (mengaku) await narasi('Aku tidak menyebut Ruang Sunyi. Juru tulis itu menunggu, lalu meletakkan penanya.'); else await narasi('Aku tidak membantah dan tidak mengaku. Aku menatap lantai sampai Bu Hale membacakan keputusannya.');
  await gerbang({ Noah: 300 }, 'cerita gelap', { pintumobil: 1 }); mode('Akhir cerita'); tampakkan('jeruji', 0);
  await narasi('Aku dikeluarkan, lalu berjalan ke gerbang sendirian. Toby bebas.'); await keGerbang('Noah'); angkat('Noah'); tampakkan('pintumobil', 0);
  await narasi('Kubayangkan, malam itu dia menyalakan radio, lalu mematikannya lagi.');
  await adegan('putih', {}, 'cerita putih'); mode('Akhir cerita'); kamera(700, 600, 1.3); for (const i of ['#layar', '#pintu']) $(i).style.opacity = 0;
  await narasi('Di sebuah sel putih, aku mengetuk dinding setiap malam, kepada sel sebelah yang kosong.'); await mintaKetuk(POLA.sana, 'Ketuk dinding kanan: "Kamu di sana?"');
  tulis(''); await jeda(1600); await narasi('Pada malam keseratus, ada yang menjawab. Ketukannya kikuk, seperti ketukan anak kecil yang baru belajar.'); tulis(''); await pola(POLA.sini, 'Aku di sini.'); await jeda(900); sembunyiPola();
  tamat('gerbang', mengaku ? 'gerbang' : 'diam');
}
async function akhirTukar() {
  kamera(700, 760, 1.3); await narasi('Aku tetap diam. Toby menunggu, lalu menutup mapnya.'); await bicara('Toby', 'Semua ini palsu. Saya yang mengarangnya.'); await bicara('Toby', 'Saya memang pandai mengarang. Tanyakan saja kepada kambing saya.', 'senang');
  kamera(); await narasi('Semua orang tertawa. Aku tidak.', 'Bu Hale juga tidak. Saksi yang mengarang tuduhan dikeluarkan hari itu juga.');
  await gerbang({ Noah: 250, Toby: [540, 'senang'] }, 'cerita pagi', { pintumobil: 1 }); mode('Akhir cerita'); tampakkan('jeruji', 0);
  pose('Toby', 'angkat'); await narasi('Di gerbang, Toby melambaikan tangan seperti orang yang hendak berlibur.'); pose('Toby'); await keGerbang('Toby'); angkat('Toby'); tampakkan('pintumobil', 0); gaduh(.3, .3, 400);
  await narasi('Lalu, dia masuk ke mobil putih itu, dan pintunya ditutup.');
  await kamar({ Noah: 250 }); mode('Akhir cerita'); [392, 494, 440, 523, 494].forEach((f, i) => bunyi(f, .5, .05, 'sine', i * .35));
  await narasi('Radio di kamar kami tetap menyala sampai hari kelulusan.', 'Ketika menerima identitas baruku, aku diminta mengisi sebuah alamat tujuan.'); await pikir('Aku menulis: Jalan Harrow nomor sembilan.');
  tamat('tukar');
}
const PENUTUP = {
  sel: 'Dua sel di Ruang Sunyi sekarang kosong. Tidak ada yang mengetuk dindingnya lagi.',
  mahakarya: 'Noah menang tanpa kehilangan apa pun, karena dia tidak memiliki apa pun.',
  gerbang: 'Noah mau berkorban, tetapi dia tidak menceritakan Ruang Sunyi kepada siapa pun.',
  diam: 'Noah tidak menjual Toby, tetapi dia juga tidak mengatakan apa-apa kepada siapa pun.',
  tukar: 'Noah cukup hangat untuk membuat Toby ragu, tetapi tidak cukup berani untuk mengaku.',
};
function tamat(id, penutup = id) {
  S.akhir[id] = 1; S.tamat = 1; S.bab = 14; simpan(); app.className = 'cerita gelap'; mode('Akhir cerita'); tulis(''); aksi.replaceChildren(); const n = Object.keys(S.akhir).length, d = el('div', `<small>Akhir cerita</small><h1 class="sedang">${AKHIR[id]}</h1><p>${PENUTUP[penutup]}</p><p>${n === 4 ? 'Kamu sudah melihat keempat akhir cerita. Terima kasih sudah bermain sampai habis.' : `Kamu sudah melihat ${n} dari 4 akhir cerita. Pilihan di ruang sidang menentukan akhir yang lain. Satu akhir hanya terbuka kalau Noah cukup sering bersikap hangat sejak Chapter 2.`}</p>`, 'judul tamat'), b = el('div', '', 'baris');
  b.append(tombol('Kembali ke sidang', 'utama', () => { tutup.hidden = true; diam(bab14(true)); }), tombol('Buku catatan', 'lain', bukaBuku), tombol('Menu utama', 'lain', () => location.reload())); d.append(b);
  tutup.className = 'awal'; tutup.replaceChildren(d); tutup.hidden = false; [523, 659, 784, 1047].forEach((f, i) => bunyi(f, .6, .08, 'sine', i * .22));
}
