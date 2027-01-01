/* Naskah dan alur Quiet Hand. Tidak menyentuh tampilan, jadi bisa dijalankan oleh game.js maupun alat/uji.js.
   Setiap hari ada tiga pertemuan. Setiap pertemuan paling banyak meminta satu pilihan dari dua jawaban.
   Format baris: "Nama: ucapan", "Nama[ekspresi]: ucapan", "* isi hati Noah", selain itu narasi.

   Kerangka cerita (jangan diubah tanpa memeriksa petunjuknya):
   - Tiga aturan Paman: ambil nilai tengah, jangan tinggalkan foto, jangan punya teman.
     Aturan pertama membuat Noah ditemukan, aturan kedua menggagalkan Paman, dan melanggar aturan ketiga menyelamatkan Noah.
   - Ketua Kelas Satu adalah Adrian. Adegan gembok di depan Toby adalah sandiwara. Tiga petunjuk lain benar.
   - Ivy dibayar Yayasan Ashby (milik Paman) untuk mencari Noah. Jam di sudut gambarnya adalah laporan. Dia tidak pernah mengirimnya.
   - Adrian meniru tulisan Quiet Hand selama tiga tahun. Pada malam kedua dia mengenali Noah, lalu berbohong karena Vivian mengawasinya.
   - Bu Hale mengawasi ujian masuk tiga tahun lalu dan mengenali Noah sejak hari pertama. */
const LAWAN = ['Adrian', 'Vivian', 'Owen', 'Chloe'];
const KAWAN = ['Claire', 'Toby', 'Marcus', 'Ivy'];
const WAKTU = { 1: ['Pagi', 'Siang', 'Sore'], 2: ['Pagi', 'Siang', 'Sore'], 3: ['Pagi', 'Siang', 'Sore'] };
const TEMUI = { 1: ['Ivy', 'Toby', 'Marcus'], 2: ['Marcus', 'Toby', 'Adrian'], 3: ['Ivy', 'Claire', 'Vivian'] };
const BATAS = 60, PERLU = 2, KETUA = 'Adrian';
const TANTANGAN = ['Memenangi lomba dayung', 'Menebak ketua Kelas Satu', 'Melindungi ketua Kelas Empat'];

const PETUNJUK = {
  curiga: ['Jangan sampai ketahuan', 'Batang merah di atas adalah kecurigaan. Jangan sampai penuh.'],
  hari1: ['Cara bermain', 'Temui tiga orang setiap hari, lalu pilih jawaban Noah. Jawaban yang tulus membantu temanmu, tetapi membuat Noah sedikit lebih dicurigai.'],
  petunjuk: ['Petunjuk pertama', 'Setiap petunjuk mencoret satu nama di buku catatan. Ingat juga dari mana petunjuk itu berasal.'],
};

function baru() {
  return { versi: 4, fase: 'prolog', hari: 1, slot: 0, curiga: 0, catatan: [], tanda: {}, temu: {}, jawab: {}, petunjuk: {}, riwayat: [], lomba: 0, khianat: 0, kanan: 0, tebakan: '', menang: null };
}

/* ---------- alat bantu ---------- */
function curiga(G, n) { const a = G.curiga; G.curiga = Math.max(0, Math.min(100, a + n)); return G.curiga > a ? `Kecurigaan +${G.curiga - a}` : ''; }
const FAKTA = {
  Adrian: 'Adrian tidak bisa membuka peti makanan. Ketua memegang kuncinya. (Dilihat Toby)',
  Chloe: 'Chloe mengobrol dengan Toby pada pukul 19.00. Ketua harus berada di pos pada waktu itu.',
  Owen: 'Owen mengikuti lomba dayung. Ketua tidak boleh ikut.',
  Vivian: 'Vivian mencuci piring pada pukul 19.00. Ketua harus berada di pos pada waktu itu. (Digambar Ivy)',
};
function catat(G, n) { G.tanda[n] = true; G.catatan.push(FAKTA[n]); return `Petunjuk baru: ${n} dicoret`; }
function ingat(G, t) { G.riwayat.push({ h: G.hari, t }); }
async function petunjuk(ui, G, k) { if (!G.petunjuk[k]) { G.petunjuk[k] = 1; await ui.petunjuk(...PETUNJUK[k]); } }
async function jawab(ui, G, siapa, id, latar, tulus, aman) {
  const p = await ui.pilih([{ id: 'tulus', t: tulus.t, b: tulus.b, c: 5 }, { id: 'aman', t: aman.t, b: aman.b }]), q = p === 'tulus' ? tulus : aman; G.jawab[id] = p; ingat(G, q.i);
  await ui.adegan(latar, `Noah: ${q.t}\n${q.l.trim()}`, siapa); return p === 'tulus' ? [`${siapa} percaya kepadamu`, curiga(G, 5)] : [];
}

/* ---------- pertemuan ---------- */
const TEMU = {
  async Ivy1(ui, G) {
    await ui.adegan('danau', `
Ivy menggambar danau. Di sudut kertasnya, dia menulis jam, seperti biasa.
Ivy: Saat ujian minggu lalu, kamu selesai dalam sepuluh menit. Sisanya, kamu hanya berpura-pura berpikir.
${G.jawab.ujian === '100' ? '* Jadi, bukan hanya nilai seratus itu yang dia perhatikan.' : '* Tiga bulan aku berhati-hati. Ternyata ada yang memperhatikan.'}
Ivy: Kamu sudah tahu semua jawabannya, bukan?`, 'Ivy');
    return jawab(ui, G, 'Ivy', 'ivy1', 'danau',
      { t: 'Ya. Tolong jangan beri tahu siapa pun.', b: 'Aku belum pernah mengakuinya kepada siapa pun.', i: 'Aku mengaku kepada Ivy.', l: 'Pensil Ivy berhenti sebentar.\nIvy[sedih]: Aku tidak akan memberi tahu siapa pun. Aku berjanji.\n* Dia mengatakannya seperti orang yang baru saja mengambil keputusan besar.' },
      { t: 'Tidak. Aku hanya menebak.', b: 'Lebih aman kalau dia tidak tahu.', i: 'Aku berbohong kepada Ivy.', l: 'Ivy: Begitu, ya.\nDia kembali menggambar, tetapi pensilnya tidak bergerak.\n* Dia tidak percaya. Anehnya, dia terlihat lega.' });
  },
  async Toby1(ui, G) {
    ingat(G, 'Toby bercerita bahwa Adrian tidak bisa membuka peti makanan.');
    await ui.adegan('kemah', `
Toby[sedih]: Aku gagal meminta gula ke Kelas Satu. Peti makanan mereka terkunci.
Toby: Adrian sendiri yang mencoba membukanya. Dia menarik gemboknya keras-keras sampai semua orang menoleh!
Toby: Katanya, kuncinya ada pada orang lain.
* Ketua memegang kunci peti makanan. Jadi, Adrian bukan ketua.
Noah: Sayang sekali. Teh tanpa gula itu pahit.
Toby[senang]: Tenang! Kambing tetanggaku juga minum teh tanpa gula, dan dia baik-baik saja.`, 'Toby');
    const e = catat(G, 'Adrian'); await petunjuk(ui, G, 'petunjuk'); return [e];
  },
  async Marcus1(ui, G) {
    await ui.adegan('danau', `
Marcus mendayung sampai kedua tangannya lecet dan berdarah.
Marcus: Ayahku menjual perahunya supaya aku bisa bersekolah di sini.
Marcus[marah]: Jadi, aku harus menang. Jangan suruh aku berhenti.`, 'Marcus');
    return jawab(ui, G, 'Marcus', 'marcus1', 'danau',
      { t: 'Duduk. Tanganmu harus dibalut dahulu.', b: 'Aku terbiasa merawat lukaku sendiri. Paman tidak suka dokter bertanya-tanya.', i: 'Aku membalut tangan Marcus.', l: 'Aku membalut tangannya dengan rapi. Terlalu rapi.\nMarcus: Kamu sering melakukan ini?\nNoah: Dahulu.\nMarcus[senang]: Terima kasih. Aku tidak akan bertanya lagi.' },
      { t: 'Baik. Semangat, ya.', b: 'Tangannya bukan urusanku.', i: 'Aku membiarkan Marcus berlatih dengan tangan berdarah.', l: 'Marcus mengangguk, lalu kembali mendayung.\n* Noda merah di dayungnya melebar. Aku melihatnya, lalu pergi.' });
  },
  async Marcus2(ui, G) {
    await ui.adegan('danau', `
Marcus[sedih]: Di awal aku selalu memimpin, lalu tenagaku habis.
Marcus: Kalau malam ini aku kalah, apa yang harus kukatakan kepada ayahku?
* Aku tahu cara memperbaikinya.`, 'Marcus');
    return jawab(ui, G, 'Marcus', 'marcus2', 'danau',
      { t: 'Jangan terlalu cepat di awal. Simpan tenagamu untuk mengejar.', b: 'Dia akan menang. Dia juga akan bertanya dari mana aku tahu.', i: 'Aku memberi tahu Marcus cara memenangi lomba.', l: 'Marcus mencobanya sekali. Waktunya lebih cepat sembilan detik.\nMarcus[kaget]: Sejak kapan kamu paham cara mendayung?\nNoah: Aku hanya menghitung napasmu.' },
      { t: 'Aku tidak paham cara mendayung.', b: 'Aman, tetapi malam ini dia akan kalah.', i: 'Aku tahu cara membantu Marcus, tetapi aku diam saja.', l: 'Marcus: Ya, tentu saja. Mengapa aku bertanya kepadamu?\n* Dia tidak bermaksud jahat. Dia hanya memercayai kebohonganku.' });
  },
  async Toby2(ui, G) {
    await ui.adegan('kemah', `
Toby: Maaf, semalam aku terlambat. Aku mengobrol dengan Chloe dari pukul tujuh kurang sampai setengah delapan.
* Pada pukul 19.00, ketua harus menandatangani buku di pos. Jadi, Chloe bukan ketua.
Toby: Malam ini dia mengajakku mengobrol lagi. Dia pasti akan bertanya siapa ketua kita.
Toby[sedih]: Aku tahu dia hanya mencari informasi. Namun, hanya dia yang setiap hari bertanya bagaimana kabarku.`, 'Toby');
    const c = catat(G, 'Chloe'); ingat(G, 'Dari cerita Toby, aku tahu bahwa Chloe bukan ketua.');
    return [...await jawab(ui, G, 'Toby', 'toby2', 'kemah',
      { t: 'Mulai besok, aku yang akan bertanya.', b: 'Ini sebuah janji. Aku tidak terbiasa berjanji.', i: 'Aku berjanji akan menanyakan kabar Toby setiap hari.', l: 'Toby[kaget]: Kamu sungguh-sungguh?\nToby[senang]: Kalau begitu, biar aku yang mengecoh Chloe. Akan kukatakan bahwa ketua kita Ivy!\n* Aku tidak memintanya. Dia melindungi Claire karena dia ingin melakukannya.' },
      { t: 'Terserah kamu saja.', b: 'Aman, tetapi dia akan membocorkan rahasia kami.', i: 'Aku membiarkan Toby menemui Chloe sendirian.', l: 'Toby: Oh. Baiklah.\nToby[senang]: Tenang, aku pandai menjaga rahasia!\n* Dia sama sekali tidak pandai menjaga rahasia.' }), c];
  },
  async Adrian2(ui, G) {
    await ui.adegan('danau', `
Adrian Vale duduk sendirian di ujung dermaga. Aku sudah menghindarinya selama tiga bulan.
Adrian: Kamu dari Kelas Empat, bukan? Duduklah. Aku ingin mengatakan sesuatu kepada orang yang tidak akan dipercaya siapa pun.
Adrian: Nilai seratus yang membuatku terkenal itu bukan milikku. Ayahku membayar seseorang. Dia menyebutnya Quiet Hand.
Adrian[sedih]: Supaya tidak ketahuan, aku harus belajar meniru tulisan orang itu. Sudah tiga tahun aku menulis dengan tulisan orang lain.
* Aku mengenal nama Adrian Vale. Selama dua jam, nama itu pernah menjadi milikku.`, 'Adrian');
    return jawab(ui, G, 'Adrian', 'adrian2', 'danau',
      { t: 'Kamu boleh berhenti berpura-pura.', b: 'Aku juga ingin mendengar kalimat itu.', i: 'Aku menghibur Adrian, walaupun dia lawan kami.', l: 'Adrian menoleh. Untuk pertama kalinya, dia benar-benar melihatku.\nAdrian[kaget]: Tidak ada yang pernah mengatakan itu kepadaku.\nAdrian[senang]: Kamu orang yang aneh, Noah. Aku akan mengingatnya.' },
      { t: 'Nilai seratus pasti menyenangkan.', b: 'Jawaban murid biasa. Dia tidak akan curiga.', i: 'Aku berpura-pura tidak memahami kesedihan Adrian.', l: 'Adrian: Ya. Semua orang mengira begitu.\nDia kembali menatap air.' });
  },
  async Ivy3(ui, G) {
    await ui.adegan('kemah', `
Ivy mengemasi tasnya, padahal ujian belum selesai.
Ivy: Nilaiku paling rendah di kelas. Kalau kita kalah, akulah yang dikeluarkan. Lebih baik aku bersiap.
Ivy: Sebelum itu, lihat gambar ini. Aku membuatnya pada malam pertama, pukul 19.00.
Di gambar itu, Vivian sedang mencuci piring di tepi danau, dan Owen membersihkan dayungnya. Di dekat tenda, ada dua kursi kosong.
* Pada pukul 19.00, ketua berada di pos. Jadi, Vivian bukan ketua. Padahal, hanya namanya yang tersisa.`, 'Ivy');
    const c = catat(G, 'Vivian'); ingat(G, 'Gambar Ivy menunjukkan bahwa Vivian bukan ketua.');
    await ui.adegan('kemah', `
Angin membalik halaman buku itu. Halaman berikutnya adalah gambarku. Halaman setelahnya juga.
"Noah, pukul 07.10." "Noah, pukul 12.30." "Noah, selesai dalam sepuluh menit."
* Tiga bulan. Setiap hari, lengkap dengan jamnya. Ini bukan buku gambar. Ini laporan.
Ivy[kaget]: Noah! Aku bisa menjelaskannya.`, 'Ivy');
    return [...await jawab(ui, G, 'Ivy', 'ivy3', 'kemah',
      { t: 'Jelaskan. Aku mendengarkan.', b: 'Paman melarangku memercayai siapa pun. Kali ini, aku ingin mencoba.', i: 'Aku memilih untuk mendengarkan penjelasan Ivy.', l: `
Ivy: Yayasan Ashby membayar sekolahku dan sekolah banyak anak lain. Tiga bulan lalu, kami semua diminta mencari seorang anak yang hilang.
Ivy: Kata mereka, keluarganya rindu.
Ivy: Mereka hanya memberi kami satu petunjuk: murid yang nilainya selalu tepat lima puluh.
* Aturan pertama Paman. Dia yang mengajariku bersembunyi, jadi dia tahu di mana harus mencari.
Ivy: Aku menemukanmu pada bulan pertama. Lalu, aku melihat betapa takutnya kamu setiap kali pintu kelas dibuka.
Ivy[sedih]: Aku tetap mencatat karena aku takut menolak mereka, tetapi laporanku tidak pernah kukirim.
Ivy: Karena itu, hari Senin mereka akan datang sendiri, dan beasiswaku akan dicabut.
* Itulah alasan sebenarnya tas itu dikemas.` },
      { t: 'Tidak perlu. Aku tidak peduli.', b: 'Siapa pun yang membayarnya, lebih aman kalau aku menjauh.', i: 'Aku menolak mendengarkan penjelasan Ivy.', l: 'Ivy membuka mulut, lalu menutupnya lagi.\nIvy[sedih]: Baik. Aku mengerti.\n* Paman benar. Teman adalah saksi.' }), c];
  },
  async Claire3(ui, G) {
    await ui.adegan('danau', `
Claire: Kertas yang dibawa Adrian semalam adalah lembar ujian masuknya. Dahulu lembar itu dipajang di Kelas Satu.
Claire: Pada minggu pertama, tulisan Adrian tiba-tiba berubah menjadi sama persis dengan lembar itu. Aku bertanya mengapa.
Claire: Ayahnya mendengar hal itu, dan seminggu kemudian aku dipindahkan.
Claire[sedih]: Sejak itu aku takut bertanya. Mungkin aku memang tidak pantas menjadi ketua.`, 'Claire');
    return jawab(ui, G, 'Claire', 'claire3', 'danau',
      { t: 'Kamu dihukum karena kamu benar. Justru karena itu, kamu pantas menjadi ketua.', b: 'Dia dihukum karena kebohonganku. Setidaknya dia harus tahu bahwa dia benar.', i: 'Aku meyakinkan Claire bahwa dia pantas menjadi ketua.', l: 'Claire diam cukup lama.\nClaire[kaget]: Kamu terdengar seperti orang yang tahu jawabannya.\nClaire[senang]: Aku tidak akan bertanya dari mana. Terima kasih, Noah.' },
      { t: 'Jangan dipikirkan. Sebentar lagi selesai.', b: 'Kalau dia terus bertanya, dia akan sampai kepadaku.', i: 'Aku menghindari pertanyaan Claire.', l: 'Claire: Kamu benar. Maaf sudah bercerita.\nDia berdiri, lalu kembali menjadi ketua yang selalu tegar.' });
  },
  async Vivian3(ui, G) {
    const bocor = G.jawab.toby2 !== 'tulus', tolak = G.kanan ? 'Simpan saja fotonya. Aku tidak akan mengkhianati mereka.' : 'Aku lebih suka Kelas Empat.';
    await ui.adegan('hutan', `
Vivian menungguku di jalan setapak. Sebuah kunci tergantung di lehernya, di luar kemejanya.
${G.tanda.Vivian ? '* Kunci peti makanan? Padahal, Ivy melihatnya mencuci piring pada pukul 19.00. Ada yang tidak cocok.' : '* Kunci peti makanan? Jadi, dialah ketuanya. Mudah sekali.'}
${G.kanan ? `Vivian: Foto tulisanmu masih ada di ponselku.
${bocor ? 'Vivian: Toby berkata bahwa ketua kalian Claire. Katakan bahwa itu benar, dan aku akan menghapus fotonya.' : 'Vivian: Toby berkata bahwa ketua kalian Ivy. Aku tidak yakin dia jujur. Beri tahu aku yang sebenarnya, dan aku akan menghapus fotonya.'}` : `${bocor ? 'Vivian: Toby berkata bahwa ketua kalian Claire. Aku tidak yakin dia jujur. Pastikan untukku, dan aku akan membantumu pindah ke Kelas Satu.' : 'Vivian: Toby berkata bahwa ketua kalian Ivy. Aku tidak yakin dia jujur. Beri tahu aku yang sebenarnya, dan aku akan membantumu pindah ke Kelas Satu.'}
Vivian: Pikirkan baik-baik. Di Kelas Satu, tidak ada murid yang pernah dikeluarkan.`}`, 'Vivian');
    const p = await ui.pilih([{ id: 'tolak', t: tolak, b: 'Aneh. Ternyata itu bukan kebohongan.' }, { id: 'khianat', t: 'Ketua kami Claire.', b: 'Mungkin aku akan selamat. Kelas Empat belum tentu.' }]);
    G.jawab.vivian3 = p;
    if (p === 'tolak') { ingat(G, 'Aku menolak tawaran Vivian.'); await ui.adegan('hutan', `Noah: ${tolak}\n${G.kanan ? 'Vivian[kaget]: Kamu baru mengenal mereka tiga bulan.\nNoah: Tiga bulan itu lebih berharga daripada seluruh hidupku sebelumnya.' : 'Vivian[kaget]: Tidak ada orang yang lebih suka Kelas Empat.\nNoah: Sekarang ada satu.'}`, 'Vivian'); return []; }
    G.khianat = 1; ingat(G, 'Aku memberi tahu Vivian bahwa ketua kami adalah Claire.'); await ui.adegan('hutan', 'Noah: Ketua kami Claire.\nVivian[senang]: Keputusan yang cerdas.\n* Dahulu Paman juga selalu berkata begitu.', 'Vivian'); return ['Kelas Satu tahu bahwa ketuamu Claire'];
  },
};

/* ---------- alur cerita ---------- */
const FASE = {
  async prolog(ui, G) {
    await ui.adegan('kota', `
Orang-orang kaya di kota ini mempunyai rahasia. Jika anak mereka tidak cukup pintar, mereka menelepon pamanku.
Lalu, aku datang. Aku duduk di kursi anak itu, memakai namanya, dan mengerjakan ujiannya.
Tidak ada yang tahu siapa aku. Mereka hanya menyebutku Quiet Hand.
Paman sendiri tidak pernah muncul di depan umum. Terlalu banyak orang yang bisa mengenalinya. Dia hanya memberiku tiga aturan.
Pertama, kalau ingin bersembunyi, ambil nilai tengah: tepat lima puluh. Tidak ada yang mengingat nilai tengah.
Kedua, jangan pernah difoto. Ketiga, jangan punya teman. Teman adalah saksi.
Aku sudah mengerjakan ratusan ujian, tetapi tidak satu pun memakai namaku. Aku ingin menjadi murid biasa.
Tiga bulan lalu, aku naik kereta malam dan tidak pernah kembali. Di kereta itu, aku memilih nama untuk diriku sendiri: Noah.
* Jika Paman menemukanku, aku harus kembali menjadi orang lain.`, 'Noah');
    await ui.adegan('kelas', `
Aku mendaftar ke Akademi Wexley. Dahulu aku pernah mengerjakan ujian di gedung ini. Dari jendelanya, aku melihat murid-murid tertawa.
Itulah dua jam terbaik dalam hidupku, walaupun aku memakai nama orang lain.
Aku menulis surat pendaftaran dengan tangan kananku, untuk terakhir kalinya.
Anehnya, sekolah ini langsung menerimaku tanpa bertanya, bahkan tanpa meminta biaya.
Murid di sini dibagi menjadi empat kelas. Kelas Satu untuk yang terbaik. Aku ditempatkan di Kelas Empat, kelas terbawah.
Paman pasti sedang mencariku. Jadi, sejak hari pertama aku menulis dengan tangan kiri, dan nilaiku selalu tepat lima puluh.`, 'Noah');
    await ui.adegan('kelas', `
Claire: Semuanya, duduk! Bu Hale sudah datang.
Claire selalu mengatur kami, walaupun tidak ada yang memintanya. Dahulu dia murid Kelas Satu, dan tidak ada yang tahu mengapa dia dipindahkan.
Toby[senang]: Bu, kambing tetangga saya memakan buku catatan saya!
Toby duduk di depanku. Ceritanya selalu tentang kambing, dan selalu dipotong orang.
Marcus: Duduk, Toby.
Marcus adalah anak nelayan. Suaranya galak, tetapi dialah yang selalu meminjamkan pensil.
Di dekat jendela, Ivy menggambar tanpa suara. Kadang-kadang aku merasa dia sedang melihatku.`, 'Claire');
    await ui.adegan('kelas', `
Bu Hale: Simpan buku kalian. Hari ini ada ujian harian.
Bu Hale: Rata-rata kelas ini biasanya lima puluh.
Entah mengapa, dia menatapku ketika mengatakannya.
* Aku tahu semua jawabannya. Nilai berapa yang sebaiknya kudapat?`, 'Bu Hale');
    const p = await ui.pilih([{ id: '50', t: 'Lima puluh', b: 'Aturan pertama. Tidak ada yang mengingat nilai tengah.' }, { id: '100', t: 'Seratus', b: 'Sekali saja, aku ingin nilai itu menjadi milikku. Semua orang akan menoleh.' }]);
    G.jawab.ujian = p;
    await ui.adegan('kelas', p === '50' ? 'Bu Hale: Noah, lima puluh. Lagi.\nTidak ada yang menoleh.\n* Sempurna.' : 'Bu Hale[kaget]: Noah, seratus. Ini pertama kalinya di Kelas Empat.\nSeluruh kelas menoleh kepadaku. Toby bahkan bertepuk tangan.\n* Rasanya hangat. Rasanya juga berbahaya.', 'Bu Hale');
    if (p === '100') await ui.efek([curiga(G, 25)]); await petunjuk(ui, G, 'curiga'); G.fase = 'umum';
  },
  async umum(ui, G) {
    await ui.adegan('danau', `
Seminggu kemudian, bus sekolah membawa kami ke Danau Merrow untuk ujian khusus.
Bu Hale: Selama tiga hari, Kelas Empat akan melawan Kelas Satu dalam tiga tantangan.
Bu Hale: Pertama, lomba dayung. Kedua, tebak siapa ketua rahasia lawan. Ketiga, jangan sampai lawan menebak ketua kalian.
Bu Hale: Jika Kelas Empat memenangi kurang dari dua, murid dengan nilai terendah akan dikeluarkan.
Bu Hale: Jika kalian memenangi ketiganya, satu murid akan mendapat beasiswa penuh dari sekolah.`, 'Bu Hale');
    await ui.adegan('pospagi', `
Bu Hale: Ada tiga aturan untuk ketua. Dia memegang satu-satunya kunci peti makanan kelasnya.
Bu Hale: Setiap pukul 19.00, dia harus menandatangani buku di pos kelasnya sendiri. Tidak ada orang lain yang boleh mendekat.
Bu Hale: Selain itu, ketua tidak boleh mengikuti lomba dayung.
* Jadi, siapa pun yang melanggar salah satunya pasti bukan ketua.`, 'Bu Hale');
    await ui.adegan('kemah1', `
Kelas Empat diwakili lima orang: Claire, Marcus, Toby, Ivy, dan aku.
Kelas Satu hanya mengirim empat orang. Mereka merasa itu sudah cukup.
Adrian: Semoga kalian menikmati danaunya.
Adrian Vale, murid terbaik di sekolah ini. Dia masuk dengan nilai seratus, dan semua orang mengaguminya.
Vivian: Jangan terlalu ramah, Adrian. Ayahmu memintaku mengawasimu, bukan menemanimu.
Vivian selalu berada satu langkah di belakang Adrian. Matanya tidak pernah ikut tersenyum.
Owen[senang]: Aku yang mendayung! Semoga menang! Eh, maksudku, semoga kami yang menang.
Chloe[senang]: Toby! Nanti malam kita mengobrol, ya!`, 'Adrian');
    await ui.adegan('kemah', `
Claire: Aku ketua kita. Hanya kita berlima yang boleh tahu.
Semua orang menatap Toby.
Toby[kaget]: Mengapa semua orang melihatku?
* Kami akan kalah, kecuali ada yang membantu dari belakang. Tidak ada yang boleh tahu siapa orangnya.`, 'Claire');
    await petunjuk(ui, G, 'hari1'); G.fase = 'siang';
  },
  async siang(ui, G) {
    while (G.slot < 3) {
      await ui.simpan(G);
      const n = await ui.hub(G, TEMUI[G.hari].filter(n => !G.temu[n + G.hari])), ef = await TEMU[n + G.hari](ui, G);
      G.temu[n + G.hari] = 1; G.slot++; await ui.efek(ef.filter(Boolean));
    }
    G.fase = 'malam' + G.hari;
  },
  async malam1(ui, G) {
    await ui.adegan('api', `
Malam pertama. Claire baru kembali dari pos. Toby belum kembali juga.
Marcus: Mengapa kalian bisa berada di Kelas Empat? Aku yang pertama menjawab. Aku tertidur saat ujian, karena semalaman aku membantu ayahku melaut.
Claire: Aku terlalu banyak bertanya.
Ivy: Aku menggambar di lembar jawaban.
Semua orang tertawa, lalu menatapku.
${G.jawab.ujian === '100' ? 'Noah: Selama tiga bulan, nilaiku selalu lima puluh. Seratus itu hanya kebetulan.' : 'Noah: Nilaiku lima puluh. Tidak ada yang menarik.'}
* Aturan ketiga: jangan punya teman. Malam itu, untuk pertama kalinya, aku ingin melanggarnya.`, 'Marcus');
    G.hari = 2; G.slot = 0; G.fase = 'siang';
  },
  async malam2(ui, G) {
    G.lomba = G.jawab.marcus2 === 'tulus' ? 1 : 0;
    await ui.adegan('lomba', `
Malam kedua. Marcus melawan Owen dalam lomba dayung.
${G.lomba ? `Marcus membiarkan Owen memimpin. Di paruh kedua, dia mulai mengejar.
Marcus menang dengan selisih setengah panjang perahu!
Marcus[senang]: Ayah harus mendengar ini!
Dia mencari wajahku di antara penonton, lalu mengangguk.` : `Marcus memimpin sejak awal. Lalu, di tengah danau, tenaganya habis.
Marcus[sedih]: Maaf, semuanya. Maaf, Ayah.
* Aku bisa mencegahnya, tetapi aku diam saja.`}
* Ketua tidak boleh ikut lomba. Jadi, Owen juga bukan ketua. Hanya Vivian yang tersisa.`, 'Marcus');
    ingat(G, 'Aku mencoret nama Owen karena dia mengikuti lomba.');
    await ui.efek([G.lomba ? 'Lomba dayung: menang' : 'Lomba dayung: kalah', catat(G, 'Owen')]);
    await ui.adegan('api', G.jawab.toby2 === 'tulus' ? `
Setelah lomba, Chloe duduk di sebelah Toby.
Toby: Jangan beri tahu siapa pun, ya. Ketua kami Ivy.
Chloe[senang]: Tentu. Rahasiamu aman.
* Dia langsung berlari ke kemahnya. Claire aman.` : `
Setelah lomba, Chloe duduk di sebelah Toby. Toby membisikkan sesuatu, lalu wajahnya langsung pucat.
Toby[kaget]: Aduh. Aku menyebut nama Claire.
* Kelas Satu sudah tahu siapa ketua kami.`, 'Toby');
    await ui.efek([G.jawab.toby2 === 'tulus' ? 'Kelas Satu mengira ketuamu Ivy' : 'Kelas Satu tahu bahwa ketuamu Claire']);
    await ui.adegan('api', `
Larut malam, Adrian mendatangi kami satu per satu. Vivian berdiri di belakangnya sambil memegang ponsel.
Adrian: Ayahku mencari pemilik tulisan ini. Katanya, orang itu mungkin bersembunyi di sekolah ini.
Dia menunjukkan selembar kertas ujian yang sudah menguning. Bagian namanya dilipat ke belakang. Lalu, dia mengulurkan pena.
Adrian: Tolong tulis satu kalimat di sini.
* Itu tulisan tangan kananku, tiga tahun yang lalu. Ayahnya pasti takut aku akan membuka rahasia mereka.`, 'Adrian');
    const p = await ui.pilih([{ id: 'kiri', t: 'Tulis dengan tangan kiri', b: 'Tulisan tangan kiriku jelek. Semoga itu cukup.' }, { id: 'kanan', t: 'Tulis dengan tangan kanan', b: 'Aku lelah bersembunyi. Namun, Vivian akan melihatnya.' }]);
    ingat(G, p === 'kiri' ? 'Aku menyembunyikan tulisanku dari Adrian.' : 'Aku menulis dengan tangan kananku sendiri.');
    await ui.adegan('api', p === 'kiri' ? `
Hurufku miring ke segala arah. Adrian menatap satu huruf sedikit terlalu lama.
Vivian: Bagaimana?
Adrian: Bukan dia.
Dia mengatakannya agak keras, lalu melipat kertasku dan memasukkannya ke saku.
* Kertas orang lain dia kembalikan. Mengapa kertasku tidak?` : `
Tanganku bergerak dengan sendirinya. Sudah lama aku tidak menulis seperti ini.
Adrian[kaget]: Jangan. Berhenti menulis.
Terlambat. Vivian sudah memotret kertas itu.
Vivian[senang]: Terima kasih, Quiet Hand. Ayah Adrian akan senang sekali.
* Sekarang aku hanya bisa membantu kelasku sebelum semuanya berakhir.`, 'Adrian');
    if (p === 'kanan') { G.kanan = 1; await ui.efek([curiga(G, 100)]); }
    G.hari = 3; G.slot = 0; G.fase = 'siang';
  },
  async malam3(ui, G) {
    await ui.adegan('api', `
Malam terakhir. Sebentar lagi kami harus menebak.
${G.jawab.toby2 === 'tulus' ? 'Toby duduk di sebelahku. Tadi pagi aku menanyakan kabarnya, dan dia bercerita tentang kambing sampai buburnya dingin.\n' : ''}Claire: Kumpulkan semua petunjuk. Siapa ketua Kelas Satu?
* Sejak melihat gambar Ivy, aku takut membuka buku catatanku. Sekarang aku harus membukanya.`, 'Claire');
    await ui.tebak(G);
    await ui.adegan('api', `
* Empat nama, dan keempatnya tercoret. Itu tidak mungkin. Salah satu petunjuk pasti palsu.
* Semua orang melihat Owen mendayung. Toby sendiri yang mengobrol dengan Chloe. Kedua petunjuk itu pasti benar.
* Tinggal dua. Apakah gambar Ivy yang palsu, atau gembok yang ditarik Adrian?`, 'Noah');
    const p = await ui.pilih([
      { id: 'Adrian', t: 'Aku percaya kepada Ivy. Ketuanya Adrian.', b: 'Adrian menarik gembok itu keras-keras, tepat di depan Toby. Dia tahu Toby akan menceritakannya.' },
      { id: 'Vivian', t: 'Ivy berbohong. Ketuanya Vivian.', b: 'Ivy diam-diam mencatat semua kegiatanku. Lagi pula, Vivian memakai kunci di lehernya.' }]);
    G.tebakan = p; ingat(G, p === 'Adrian' ? 'Aku memilih untuk memercayai Ivy.' : 'Aku memilih untuk tidak memercayai Ivy.');
    await ui.adegan('api', p === 'Adrian' ? `
Noah: Ivy, kursi siapa saja yang kosong di gambarmu?
Ivy memandangku, lalu mengerti. Dia berdiri dan menunjukkan gambarnya kepada semua orang.
Ivy: Kursi Chloe dan kursi Adrian. Chloe sedang bersama Toby. Jadi, hanya Adrian yang tidak diketahui keberadaannya.
Toby[kaget]: Jadi, gembok itu sandiwara? Dia sengaja melakukannya di depanku supaya aku menceritakannya?
Claire[senang]: Ivy, kamu luar biasa!` : `
Noah: Jangan percaya gambar itu. Ketuanya Vivian.
Semua orang menoleh kepada Ivy.
Ivy[sedih]: Aku tidak pernah mengubah gambarku.
Dia menutup bukunya dan tidak berkata apa-apa lagi.`, 'Ivy');
    G.fase = 'hasil';
  },
  async hasil(ui, G) {
    const h = hitung(G); G.akhir = h.akhir; G.menang = h.menang;
    await ui.adegan('pos', `
Bu Hale membuka buku panitia di depan kedua kelas.
Bu Hale: Ketua Kelas Satu adalah Adrian. Kelas Empat menebak ${G.tebakan}. ${h.benar ? 'Benar!' : 'Salah.'}
${h.benar ? 'Adrian[senang]: Jadi, sandiwara gembokku kurang meyakinkan. Kunci sepeda di leher Vivian juga tidak membantu.' : 'Adrian: Sayang sekali. Padahal, gembok itu hanya sandiwara, dan kunci di leher Vivian adalah kunci sepeda.'}
Bu Hale: Ketua Kelas Empat adalah Claire. Kelas Satu menebak ${h.aman ? 'Ivy. Salah!' : 'Claire. Benar.'}
${h.aman ? 'Chloe[kaget]: Toby! Kamu membohongiku?\nToby[senang]: Aku belajar dari kambing. Wajahnya selalu jujur, padahal buku catatanku sudah habis dimakannya.' : [G.jawab.toby2 !== 'tulus' && 'Toby menundukkan kepala.', G.khianat && 'Vivian melirikku, lalu tersenyum. Claire melihatnya.'].filter(Boolean).join('\n')}`, 'Bu Hale');
    await ui.hasil(h.baris, h.menang); await ui.kilas(G.riwayat); G.fase = 'akhir';
  },
  async akhir(ui, G) { const a = AKHIR[G.akhir]; for (const [l, siapa, t] of a.adegan(G)) await ui.adegan(l, t, siapa); await ui.akhir(G.akhir, a, G); G.fase = 'tamat'; },
};

const TULUS = ['ivy1', 'marcus1', 'marcus2', 'toby2', 'adrian2', 'ivy3', 'claire3'];
function hitung(G) {
  const benar = G.tebakan === KETUA, aman = G.jawab.toby2 === 'tulus' && !G.khianat, baris = [[TANTANGAN[0], !!G.lomba], [TANTANGAN[1], benar], [TANTANGAN[2], aman]], menang = baris.filter(b => b[1]).length, tulus = TULUS.filter(k => G.jawab[k] === 'tulus').length;
  const akhir = G.kanan || G.curiga >= BATAS ? 'kanan' : menang < PERLU ? 'kosong' : menang === 3 && tulus === TULUS.length ? 'limapuluh' : 'sendiri';
  return { benar, aman, baris, menang, tulus, akhir };
}

const SURAT = `Surat itu dari Yayasan Ashby, yang membayar sekolah Ivy. Isinya: "Cari murid yang nilainya selalu tepat lima puluh."
Aku mengenal tanda tangannya. Itu tanda tangan Paman.
* Aturan pertama. Dia yang mengajariku bersembunyi, jadi dia tahu di mana harus mencari.`;
const AKHIR = {
  kosong: { judul: 'Bangku Kosong', petunjuk: 'Kelas Empat memenangi kurang dari dua tantangan.', adegan: G => [
    ['pos', 'Bu Hale', `
Bu Hale: Kelas Empat ${G.menang ? 'hanya memenangi satu tantangan' : 'tidak memenangi satu tantangan pun'}. Sesuai aturan, Ivy harus meninggalkan sekolah ini.
Claire menangis. Marcus menendang batu ke danau. Toby tidak bercerita apa-apa.
Ivy[sedih]: Tidak apa-apa. Tasku sudah siap.
Sebelum naik ke mobil, dia menatapku, seolah-olah ingin mengatakan sesuatu. Dia tidak jadi mengatakannya.`],
    ['kelas', 'Noah', `
Hari Senin, bangku di dekat jendela kosong. Bu Hale memberiku buku gambar dan sepucuk surat. Ivy menitipkannya untukku.
${G.jawab.ivy3 === 'tulus' ? 'Itu surat dari Yayasan Ashby yang pernah dia ceritakan. Di bawahnya ada tumpukan laporan tentang diriku.' : SURAT + '\nDi bawah surat itu ada tumpukan laporan tentang diriku.'}
Tidak satu pun pernah dikirim.
Di halaman terakhir, Ivy menulis: "Hari Senin mereka datang. Jangan mendapat nilai lima puluh."`],
    ['kelas', 'Crane', `
Siang itu, seorang pria berjas hitam berdiri di depan kelas.
Crane: Saya mencari murid yang nilainya selalu lima puluh.
Bu Hale membuka buku nilai. Nilaiku hari itu enam puluh tiga. Semua angka lima puluh di samping namaku juga sudah berubah.
* Aku tidak pernah mengubahnya.
Crane menutup buku itu, lalu pergi mencari di sekolah lain.
* Ivy menyelamatkanku. Aku bisa menjawab semua soal di dunia, tetapi aku tidak menyelamatkannya.`]] },
  kanan: { judul: 'Tangan Kanan', petunjuk: 'Keluarga Vale mengetahui siapa Noah sebenarnya.', adegan: G => [
    ['danau', 'Adrian', `
Pagi-pagi sekali, Adrian menungguku di dermaga.
Adrian[sedih]: ${G.kanan ? 'Vivian sudah mengirim foto itu kepada ayahku pada malam itu juga. Aku tidak sempat menghentikannya.' : 'Nilai seratus, balutan yang rapi, lalu Marcus yang tiba-tiba menang. Vivian mencatat semuanya dan melaporkannya kepada ayahku.'}
Adrian: Ayahku langsung menelepon pamanmu.
Adrian: Selama ini aku ingin bertemu denganmu. Aku hanya ingin meminta maaf karena telah mencuri dua jam dari hidupmu.
Noah: Jangan. Itu dua jam terbaikku.`],
    ['danau', 'Crane', `
Sebuah mobil hitam berhenti di tepi danau. Seorang pria berjas membukakan pintu.
Crane: Pamanmu sudah menunggu. Minggu depan ada tiga ujian.
Bu Hale berdiri di depan mobil itu. Crane menunjukkan surat bahwa Paman adalah waliku yang sah. Perlahan-lahan, Bu Hale menepi.
${G.menang >= PERLU ? 'Di kejauhan, Kelas Empat sedang merayakan kemenangan. Toby melambaikan tangan. Dia mengira aku akan segera kembali.' : 'Ivy berdiri di dekat bus dengan tasnya. Hari ini, kami berdua pergi.'}
Ivy berlari mengejar mobil itu, lalu menyelipkan selembar gambar melalui jendela.
Itu gambar wajahku. Seumur hidupku, tidak pernah ada satu pun foto diriku. Kini ada satu gambar.
* Di sudutnya, dia tidak menulis jam. Dia menulis namaku: Noah.`]] },
  sendiri: { judul: 'Tidak Ada yang Tahu', petunjuk: 'Kelas Empat selamat, tetapi Noah belum cukup memercayai teman-temannya untuk meminta tolong.', adegan: G => [
    ['api', 'Claire', `
${G.menang === 3 ? 'Bu Hale: Kelas Empat memenangi ketiga tantangan. Tidak ada yang dikeluarkan, dan beasiswa penuh diberikan kepada Ivy.' : 'Bu Hale: Kelas Empat memenangi dua tantangan. Tidak ada yang dikeluarkan.'}
Claire[senang]: Kita berhasil! Kita semua pulang bersama!
${G.khianat ? (G.jawab.toby2 !== 'tulus' ? 'Toby terus meminta maaf karena membocorkan nama Claire. Aku tidak mengatakan bahwa aku juga melakukannya.' : 'Claire: Aku melihat Vivian tersenyum kepadamu.\nDia mengatakannya dengan pelan, hanya kepadaku. Aku tidak bisa menjawab.') : G.tebakan !== KETUA ? 'Ivy duduk agak jauh dari api unggun. Tidak ada yang meminta maaf kepadanya, termasuk aku.' : G.jawab.toby2 !== 'tulus' ? 'Toby terus meminta maaf kepadanya. Aku tahu bahwa aku bisa mencegah hal itu.' : !G.lomba ? 'Marcus masih memandangi danau. Aku tahu bahwa aku bisa membantunya menang.' : 'Semua orang berpelukan. Aku bertepuk tangan dari tempatku duduk.'}`],
    ['api', 'Ivy', `
Setelah semua orang tidur, Ivy menghampiriku.
${G.jawab.ivy3 === 'tulus' ? 'Ivy[sedih]: Yayasan itu datang hari Senin. Mereka akan mencari murid yang nilainya selalu lima puluh.' : 'Dia menyerahkan sepucuk surat tanpa berkata apa-apa.\n' + SURAT + '\nIvy[sedih]: Aku tidak pernah mengirim laporanku. Namun, hari Senin mereka akan datang.'}
${G.menang === 3 ? '* Ivy tidak memerlukan uang mereka lagi. Namun, mereka tidak akan berhenti mencariku di sini.' : '* Kalau dia tidak melapor, beasiswanya dicabut. Kalau dia jujur, aku tertangkap.'}
Noah: Kirim laporanmu besok. Katakan bahwa anak itu sudah pergi.
Ivy[kaget]: Itu bohong.
Noah: Besok, itu tidak akan menjadi kebohongan.`],
    ['fajar', 'Bu Hale', `
Sebelum matahari terbit, aku berjalan ke stasiun. Bu Hale berdiri di ujung jalan, seolah-olah sudah menungguku.
Bu Hale: Ibu masih menyimpan surat pendaftaranmu. Pintu sekolah tidak pernah Ibu kunci.
Dia menyerahkan sebuah tiket, lalu pergi tanpa bertanya apa-apa.
* Semua orang selamat. Di antara teman-temanku, hanya Ivy yang tahu mengapa aku pergi.
* Seandainya aku lebih memercayai mereka, mungkin aku tidak perlu pergi.`]] },
  limapuluh: { judul: 'Lima Puluh', petunjuk: 'Noah selalu tulus, dan Kelas Empat memenangi ketiga tantangan.', adegan: () => [
    ['fajar', 'Ivy', `
Bu Hale: Kelas Empat memenangi ketiga tantangan. Beasiswa penuh dari sekolah diberikan kepada satu murid pilihan kalian.
Aku menunjuk Ivy. Marcus ikut menunjuknya, padahal ayahnya sudah menjual perahu. Lalu, semua orang melakukan hal yang sama.
Ivy menangis sampai gambarnya basah.
* Dia tidak memerlukan uang Paman lagi. Namun, hari Senin orang-orang itu tetap datang.
Menjelang fajar, aku mengambil tasku. Empat orang sudah duduk di depan tendaku.
Ivy: Kamu mau pergi tanpa berpamitan?
* Aturan ketiga: teman adalah saksi.
Noah: Aku harus menceritakan sesuatu kepada kalian.
Aku menceritakan semuanya. Ketika aku selesai, matahari sudah terbit.
Marcus: Jadi, mereka mencari murid yang nilainya selalu lima puluh?
Toby[senang]: Aku punya ide. Ini ide terbaikku sejak urusan kambing.`],
    ['kelas', 'Crane', `
Hari Senin, seorang pria berjas hitam berdiri di depan kelas.
Crane: Saya dari Yayasan Ashby. Kami mencari seorang anak yang hilang. Nilainya selalu tepat lima puluh.
Bu Hale: Kebetulan sekali. Saya baru saja memeriksa ujian pagi ini.
Bu Hale: Claire, lima puluh. Marcus, lima puluh. Ivy, lima puluh. Noah, lima puluh.
Toby[senang]: Saya juga lima puluh, Bu! Itu nilai tertinggi saya!
Dua puluh murid Kelas Empat. Dua puluh nilai lima puluh.
Crane: Lucu sekali. Di mana foto murid-murid ini? Di mana data murid barunya?
Bu Hale: Menurut buku ini, tidak ada murid baru. Apakah Anda sendiri tidak punya foto anak itu?
* Crane belum pernah melihat wajahku, dan Paman tidak pernah mengizinkanku difoto. Aturan kedua.`],
    ['kelas', 'Crane', `
Crane mengeluarkan selembar kertas tua.
Crane: Kami punya contoh tulisannya. Semua murid, tulis satu kalimat. Tangan kanan.
Ruangan itu menjadi sunyi. Aku mengambil pena dengan tangan yang gemetar.
Adrian: Tidak perlu.
Adrian Vale berdiri di pintu. Dia mengambil pena itu dari tanganku, lalu menulis satu kalimat di papan tulis.
Setiap hurufnya sama persis.
Adrian: Itu tulisan saya. Semua guru di sini bisa memastikannya. Sudah tiga tahun saya menulis seperti itu.
Crane[kaget]: Kamu putra Tuan Vale. Kamu klien kami!
Bu Hale: Klien? Saya kira Anda datang dari sebuah yayasan.
Crane menutup mulutnya. Semuanya sudah terlambat.`],
    ['kelas', 'Adrian', `
Sore itu, Crane keluar dari sekolah bersama dua orang polisi. Adrian menceritakan semuanya kepada mereka, termasuk nilai seratusnya.
Dua hari kemudian, Paman ditangkap. Claire ditawari kembali ke Kelas Satu. Dia menolak.
Noah: Bagaimana kamu tahu bahwa aku membutuhkanmu?
Adrian: Aku mengenali mobil Crane. Dia sering datang ke rumahku. Kertasmu juga masih ada di sakuku.
Noah: Pada malam kedua, kamu berkata bahwa itu bukan aku.
Adrian: Aku berbohong. Vivian sedang mengawasi kita.
Adrian: Hurufmu miring, tetapi caramu menutup huruf "g" tetap sama. Aku melatih huruf itu selama tiga tahun.
Adrian[senang]: Kamu menyuruhku berhenti berpura-pura. Jadi, aku berhenti.`],
    ['kelas', 'Bu Hale', `
Setelah kelas kosong, Bu Hale mengembalikan lembar ujianku. Ada angka 50 dengan tinta merah. Di bawahnya, ada tulisan kecil.
"Tiga tahun lalu, Ibu mengawasi ujian masuk. Seorang anak selesai dalam sepuluh menit, lalu menatap ke luar jendela."
"Ibu baru sadar ketika Adrian yang sebenarnya masuk kelas. Ibu melapor, lalu dipindahkan ke Kelas Empat, sama seperti Claire."
"Sejak itu, Ibu menyesal karena tidak sempat menolong anak itu."
"Ketika surat pendaftaranmu tiba, Ibu langsung mengenali tulisannya. Selamat datang di Akademi Wexley, Noah."
* Rata-rata kelas ini biasanya lima puluh. Dia sengaja menjaganya di angka itu supaya nilaiku tidak mencolok.`],
    ['danau', 'Ivy', `
Ivy memberiku sebuah gambar. Lima orang duduk di sekitar api unggun, dan salah satunya sedang tertawa. Itu aku.
Noah: Kamu lupa menulis jamnya.
Ivy[senang]: Itu bukan laporan lagi.
Minggu berikutnya, Bu Hale membagikan soal ujian yang baru.
* Aku membaca soal pertama, lalu memindahkan pena ke tangan kananku.`]] },
};

async function jalankan(ui, G) { while (G.fase !== 'tamat') { await ui.simpan(G); await FASE[G.fase](ui, G); } return G; }

if (typeof module !== 'undefined') module.exports = { LAWAN, KAWAN, WAKTU, TEMUI, TEMU, TANTANGAN, PETUNJUK, AKHIR, BATAS, PERLU, KETUA, baru, jalankan, hitung };
