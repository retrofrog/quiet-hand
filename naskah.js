/* Naskah dan alur Quiet Hand. Tidak menyentuh tampilan, jadi bisa dijalankan oleh game.js maupun alat/uji.js.
   Setiap hari ada tiga pertemuan. Setiap pertemuan paling banyak meminta satu pilihan dari dua jawaban.
   Format baris: "Nama: ucapan", "Nama[ekspresi]: ucapan", "* isi hati Noah", selain itu narasi. */
const LAWAN = ['Adrian', 'Vivian', 'Owen', 'Chloe'];
const KAWAN = ['Claire', 'Toby', 'Marcus', 'Ivy'];
const WAKTU = { 1: ['Siang', 'Sore', 'Malam'], 2: ['Pagi', 'Siang', 'Sore'], 3: ['Pagi', 'Siang', 'Sore'] };
const TEMUI = { 1: ['Ivy', 'Toby', 'Marcus'], 2: ['Marcus', 'Toby', 'Adrian'], 3: ['Ivy', 'Claire', 'Vivian'] };
const BATAS = 60, PERLU = 2;
const TANTANGAN = ['Memenangi lomba dayung', 'Menebak ketua Kelas Satu', 'Melindungi ketua Kelas Empat'];

const PETUNJUK = {
  curiga: ['Jangan sampai ketahuan', 'Batang merah di atas adalah kecurigaan. Jangan sampai penuh.'],
  hari1: ['Cara bermain', 'Temui tiga orang setiap hari, lalu pilih jawaban Noah. Jawaban yang tulus membantu temanmu, tetapi membuat Noah sedikit lebih dicurigai.'],
  bukti: ['Bukti pertama', 'Setiap bukti otomatis mencoret satu nama. Nama yang tersisa pada hari ketiga adalah ketua Kelas Satu.'],
};

function acak(a, r) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function baru(r = Math.random) {
  const [L, x, y, z] = acak(LAWAN, r);
  return { versi: 3, fase: 'prolog', hari: 1, slot: 0, curiga: 0, L, bukan: { kunci: z, dayung: x, piring: y }, fakta: {}, catatan: [], tanda: {}, temu: {}, jawab: {}, petunjuk: {}, riwayat: [], lomba: 0, khianat: 0, kanan: 0, penyampai: '', menang: null };
}

/* ---------- alat bantu ---------- */
function curiga(G, n) { const a = G.curiga; G.curiga = Math.max(0, Math.min(100, a + n)); return G.curiga > a ? `Kecurigaan +${G.curiga - a}` : ''; }
const FAKTA = {
  kunci: s => `${s} tidak memegang kunci peti makanan. Ketua pasti memegangnya.`,
  dayung: s => `${s} mengikuti lomba dayung. Ketua tidak boleh ikut.`,
  piring: s => `${s} mencuci piring pada pukul 19.00. Ketua harus berada di pos panitia pada waktu itu.`,
};
function catat(G, k) { const s = G.bukan[k]; G.fakta[k] = 1; G.tanda[s] = true; G.catatan.push(FAKTA[k](s)); return `Bukti: ${s} bukan ketua`; }
function ingat(G, t) { G.riwayat.push({ h: G.hari, t }); }
async function petunjuk(ui, G, k) { if (!G.petunjuk[k]) { G.petunjuk[k] = 1; await ui.petunjuk(...PETUNJUK[k]); } }
/* Dua jawaban: yang tulus membantu dengan sedikit risiko, yang lain aman tetapi tidak tulus. */
async function jawab(ui, G, siapa, id, latar, tulus, aman) {
  const p = await ui.pilih([{ id: 'tulus', t: tulus.t, b: tulus.b, c: 5 }, { id: 'aman', t: aman.t, b: aman.b }]), q = p === 'tulus' ? tulus : aman; G.jawab[id] = p; ingat(G, q.i);
  await ui.adegan(latar, `Noah: ${q.t}\n${q.l}`, siapa); return p === 'tulus' ? [`${siapa} percaya kepadamu`, curiga(G, 5)] : [];
}

/* ---------- pertemuan ---------- */
const TEMU = {
  async Ivy1(ui, G) {
    await ui.adegan('danau', `
Pensil Ivy bergerak pelan. Dia tidak menoleh.
Ivy: Saat ujian minggu lalu, kamu sudah tahu semua jawabannya, bukan?
* Tiga bulan aku berhati-hati. Ternyata ada yang melihat.`, 'Ivy');
    return jawab(ui, G, 'Ivy', 'ivy1', 'danau',
      { t: 'Ya. Tolong jangan beri tahu siapa pun.', b: 'Aku belum pernah mengakuinya kepada siapa pun.', i: 'Aku mengaku kepada Ivy.', l: 'Ivy[senang]: Tidak akan. Pasti melelahkan, ya.\n* Tidak ada yang pernah mengatakan itu kepadaku.' },
      { t: 'Tidak. Aku hanya menebak.', b: 'Lebih aman kalau dia tidak tahu.', i: 'Aku berbohong kepada Ivy.', l: 'Ivy: Begitu, ya.\nDia kembali menggambar.\n* Dia tidak percaya. Dia hanya tidak ingin memaksaku.' });
  },
  async Toby1(ui, G) {
    const s = G.bukan.kunci; ingat(G, `Dari cerita Toby tentang gula, aku tahu bahwa ${s} bukan ketua.`);
    await ui.adegan('kemah', `
Toby[sedih]: Aku gagal meminta gula ke dapur Kelas Satu. Peti makanan mereka terkunci.
Toby: ${s} sudah mencoba membukanya, tetapi kuncinya ada pada orang lain.
* Hanya ketua yang memegang kunci. Jadi, ${s} bukan ketua.
Noah: Sayang sekali. Teh tanpa gula itu pahit.
Toby[senang]: Lain kali aku akan membawa satu karung dari rumah!`, 'Toby');
    const e = catat(G, 'kunci'); await petunjuk(ui, G, 'bukti'); return [e];
  },
  async Marcus1(ui, G) {
    await ui.adegan('danau', `
Marcus mendayung sampai kedua tangannya lecet dan berdarah.
Marcus[marah]: Besok aku harus menang. Jangan suruh aku berhenti.`, 'Marcus');
    return jawab(ui, G, 'Marcus', 'marcus1', 'danau',
      { t: 'Duduk. Tanganmu harus dibalut dahulu.', b: 'Balutanku terlalu rapi. Semoga dia tidak bertanya.', i: 'Aku membalut tangan Marcus.', l: 'Marcus: Ayahku nelayan. Dia juga selalu lupa membalut tangannya.\nMarcus[senang]: Terima kasih, Noah.' },
      { t: 'Baik. Semangat, ya.', b: 'Tangannya bukan urusanku.', i: 'Aku membiarkan Marcus berlatih dengan tangan berdarah.', l: 'Marcus mengangguk, lalu kembali mendayung.\n* Noda merah di dayungnya melebar. Aku melihatnya, lalu pergi.' });
  },
  async Marcus2(ui, G) {
    await ui.adegan('danau', `
Marcus[sedih]: Di awal aku selalu memimpin, lalu tenagaku habis.
Marcus: Kalau malam ini aku kalah, mereka akan menertawakan kita lagi.
* Aku tahu cara memperbaikinya.`, 'Marcus');
    return jawab(ui, G, 'Marcus', 'marcus2', 'danau',
      { t: 'Jangan terlalu cepat di awal. Simpan tenagamu untuk mengejar.', b: 'Dia akan menang. Dia juga akan bertanya dari mana aku tahu.', i: 'Aku memberi tahu Marcus cara memenangi lomba.', l: 'Marcus mencobanya sekali. Waktunya lebih cepat sembilan detik.\nMarcus[kaget]: Sejak kapan kamu paham soal mendayung?\nNoah: Aku hanya menghitung napasmu.' },
      { t: 'Aku tidak paham soal mendayung.', b: 'Aman, tetapi malam ini dia akan kalah.', i: 'Aku tahu cara membantu Marcus, tetapi aku diam saja.', l: 'Marcus: Ya, tentu saja. Mengapa aku bertanya kepadamu?\n* Dia tidak bermaksud jahat. Dia hanya memercayai kebohonganku.' });
  },
  async Toby2(ui, G) {
    await ui.adegan('kemah', `
Toby: Chloe dari Kelas Satu mengajakku mengobrol malam ini. Dia pasti akan bertanya siapa ketua kita.
Toby[sedih]: Aku tahu dia hanya mencari informasi. Namun, hanya dia yang setiap hari bertanya bagaimana kabarku.`, 'Toby');
    return jawab(ui, G, 'Toby', 'toby2', 'kemah',
      { t: 'Mulai besok, aku yang akan bertanya.', b: 'Ini janji. Aku tidak terbiasa membuat janji.', i: 'Aku berjanji akan menanyakan kabar Toby setiap hari.', l: 'Toby[kaget]: Kamu sungguh-sungguh?\nToby[senang]: Kalau begitu, biar aku yang mengerjai Chloe. Akan kukatakan bahwa ketua kita Ivy!\n* Dia akan melindungi Claire, dan aku bahkan tidak memintanya.' },
      { t: 'Terserah kamu saja.', b: 'Aman, tetapi dia akan membocorkan rahasia kami.', i: 'Aku membiarkan Toby menemui Chloe sendirian.', l: 'Toby: Oh. Baiklah.\nToby[senang]: Tenang, aku pandai menjaga rahasia!\n* Dia sama sekali tidak pandai menjaga rahasia.' });
  },
  async Adrian2(ui, G) {
    await ui.adegan('danau', `
Adrian duduk sendirian di dermaga. Dia murid terbaik Kelas Satu.
Adrian: Tiga tahun lalu, aku masuk ke sekolah ini dengan nilai seratus. Namun, anak lain yang mengerjakan ujianku.
Adrian[sedih]: Sejak itu, semua orang menunggu nilai seratus yang berikutnya. Aku lelah.
* Anak itu aku.`, 'Adrian');
    return jawab(ui, G, 'Adrian', 'adrian2', 'danau',
      { t: 'Kamu boleh berhenti berpura-pura.', b: 'Aku juga ingin mendengar kalimat itu.', i: 'Aku menghibur Adrian, walaupun dia lawan kami.', l: 'Adrian[kaget]: Tidak ada yang pernah mengatakan itu kepadaku.\nAdrian[senang]: Terima kasih. Kamu orang yang aneh, Noah.' },
      { t: 'Nilai seratus pasti menyenangkan.', b: 'Jawaban murid biasa. Dia tidak akan curiga.', i: 'Aku berpura-pura tidak memahami kesedihan Adrian.', l: 'Adrian: Ya. Semua orang mengira begitu.\nDia kembali menatap air.' });
  },
  async Ivy3(ui, G) {
    await ui.adegan('kemah', `
Ivy sudah mengemasi tasnya, padahal ujian belum selesai.
Ivy: Nilaiku paling rendah di kelas. Kalau kita kalah, akulah yang dikeluarkan.
Ivy[sedih]: Aku bersiap sekarang supaya nanti tidak merepotkan siapa pun.`, 'Ivy');
    const e = await jawab(ui, G, 'Ivy', 'ivy3', 'kemah',
      { t: 'Bongkar tasmu. Kamu tidak akan pergi ke mana-mana.', b: 'Aku tidak pernah menjanjikan hasil. Kali ini aku melakukannya.', i: 'Aku berjanji bahwa Ivy tidak akan dikeluarkan.', l: 'Ivy[kaget]: Kamu baru saja terdengar seperti orang lain.\nIvy[senang]: Atau mungkin baru sekarang kamu terdengar seperti dirimu sendiri.' },
      { t: 'Semoga kita menang.', b: 'Kalimat yang aman. Aku tidak menjanjikan apa-apa.', i: 'Aku tidak berani menjanjikan apa pun kepada Ivy.', l: 'Ivy: Ya. Semoga.\nDia menutup ritsleting tasnya.' });
    const s = G.bukan.piring; ingat(G, `Gambar Ivy menunjukkan bahwa ${s} bukan ketua.`);
    await ui.adegan('kemah', `
Ivy lalu membuka buku gambarnya. Di sudut kertas tertulis: "Malam pertama, pukul 19.00".
Ivy: Ini ${s}. Dia sedang mencuci piring di tepi danau.
* Pada pukul 19.00, ketua harus berada di pos panitia. Jadi, ${s} bukan ketua.`, 'Ivy');
    return [...e, catat(G, 'piring')];
  },
  async Claire3(ui, G) {
    await ui.adegan('danau', `
Claire: Dahulu aku berada di Kelas Satu. Adrian memintaku memberi kesaksian palsu tentang seorang teman. Aku menolak.
Claire[sedih]: Seminggu kemudian, aku dipindahkan ke Kelas Empat. Mungkin aku memang tidak pantas menjadi ketua.`, 'Claire');
    return jawab(ui, G, 'Claire', 'claire3', 'danau',
      { t: 'Kamu dihukum karena jujur. Justru itu alasan kami memilihmu.', b: 'Aku sungguh berpikir begitu.', i: 'Aku mengatakan kepada Claire bahwa dia pantas menjadi ketua.', l: 'Claire diam cukup lama.\nClaire[senang]: Kamu orang pertama yang mengatakan itu. Terima kasih.' },
      { t: 'Jangan dipikirkan. Sebentar lagi selesai.', b: 'Aku tidak ingin terlibat terlalu jauh.', i: 'Aku menghindari pembicaraan dengan Claire.', l: 'Claire: Kamu benar. Maaf sudah bercerita.\nDia berdiri, lalu kembali menjadi ketua yang selalu tegar.' });
  },
  async Vivian3(ui, G) {
    await ui.adegan('hutan', `
Vivian dari Kelas Satu menungguku di jalan setapak.
Vivian: Beri tahu aku siapa ketua kalian. Sebagai gantinya, aku akan membantumu pindah ke Kelas Satu.
* Di Kelas Satu, aku tidak akan pernah terancam dikeluarkan.`, 'Vivian');
    const p = await ui.pilih([{ id: 'tolak', t: 'Aku lebih suka Kelas Empat.', b: 'Aneh. Ternyata itu bukan kebohongan.' }, { id: 'khianat', t: 'Ketua kami Claire.', b: 'Aku akan selamat. Claire tidak.' }]);
    G.jawab.vivian3 = p;
    if (p === 'tolak') { ingat(G, 'Aku menolak tawaran untuk pindah ke Kelas Satu.'); await ui.adegan('hutan', 'Noah: Aku lebih suka Kelas Empat.\nVivian[kaget]: Tidak ada orang yang lebih suka Kelas Empat.\nNoah: Sekarang ada satu.', 'Vivian'); return []; }
    G.khianat = 1; ingat(G, 'Aku memberi tahu Vivian bahwa ketua kami adalah Claire.'); await ui.adegan('hutan', 'Noah: Ketua kami Claire.\nVivian[senang]: Keputusan yang cerdas.\n* Cerdas. Dahulu pamanku juga selalu berkata begitu.', 'Vivian'); return ['Kelas Satu tahu bahwa ketuamu Claire'];
  },
};

/* ---------- alur cerita ---------- */
const FASE = {
  async prolog(ui, G) {
    await ui.adegan('kota', `
Sejak kecil, aku mengerjakan ujian untuk anak-anak orang kaya. Pamanku yang menerima uangnya.
Tahun ini aku melarikan diri, lalu masuk ke Akademi Wexley dengan namaku sendiri: Noah.
* Kalau ada yang mengenaliku, Paman akan menemukanku. Jadi, aku harus terlihat biasa saja.`, 'Noah');
    await ui.adegan('kelas', `
Aku berada di Kelas Empat, kelas terbawah. Dahulu aku menulis dengan tangan kanan. Di sini, aku selalu memakai tangan kiri.
Bu Hale: Ujian dimulai sekarang. Rata-rata kelas ini biasanya lima puluh.
* Aku tahu semua jawabannya. Nilai berapa yang sebaiknya kudapat?`, 'Bu Hale');
    const p = await ui.pilih([{ id: '50', t: 'Lima puluh', b: 'Tepat di tengah. Tidak ada yang mengingat nilai tengah.' }, { id: '100', t: 'Seratus', b: 'Mudah sekali. Namun, semua orang akan menoleh.' }]);
    await ui.adegan('kelas', p === '50' ? 'Bu Hale: Noah, lima puluh.\nTidak ada yang menoleh.\n* Sempurna.' : 'Bu Hale[kaget]: Noah, seratus! Ini pertama kalinya di Kelas Empat!\nSeluruh kelas menoleh kepadaku.\n* Ini yang seharusnya kuhindari.', 'Bu Hale');
    if (p === '100') await ui.efek([curiga(G, 20)]); await petunjuk(ui, G, 'curiga'); G.fase = 'umum';
  },
  async umum(ui, G) {
    await ui.adegan('danau', `
Seminggu kemudian, bus sekolah membawa kami ke Danau Merrow untuk ujian khusus.
Bu Hale: Kelas Empat melawan Kelas Satu selama tiga hari. Ada tiga tantangan.
Bu Hale: Pertama, menangi lomba dayung. Kedua, tebak siapa ketua rahasia lawan. Ketiga, jangan sampai lawan menebak ketua kalian.
Bu Hale: Kalian harus memenangi sedikitnya dua. Jika gagal, murid dengan nilai terendah akan dikeluarkan.`, 'Bu Hale');
    await ui.adegan('kemah', `
Di seberang danau, Kelas Satu hanya mengirim empat orang: Adrian, Vivian, Owen, dan Chloe. Salah satunya adalah ketua mereka.
Claire: Aku ketua kita. Jangan sampai mereka tahu.
Marcus: Aku yang mendayung.
Toby[senang]: Aku yang menjaga semangat!
Ivy hanya menatapku, lalu kembali menggambar.
* Aku akan membantu mereka menang. Tidak ada yang boleh tahu.`, 'Claire');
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
Malam pertama. Claire baru kembali dari pos panitia.
Claire: Setiap pukul 19.00, ketua harus menandatangani buku di sana. Ketua Kelas Satu pasti melakukan hal yang sama.
* Informasi yang berguna.`, 'Claire');
    G.hari = 2; G.slot = 0; G.fase = 'siang';
  },
  async malam2(ui, G) {
    const s = G.bukan.dayung; G.lomba = G.jawab.marcus2 === 'tulus' ? 1 : 0;
    await ui.adegan('lomba', `
Malam kedua. Marcus melawan ${s} dalam lomba dayung.
${G.lomba ? `Marcus membiarkan lawannya memimpin. Di paruh kedua, dia mulai mengejar.
Marcus menang dengan selisih setengah perahu!
Marcus[senang]: Kalian lihat itu? Kalian lihat?
Dia mencari wajahku di antara penonton, lalu mengangguk.` : `Marcus memimpin sejak awal. Lalu, di tengah danau, tenaganya habis.
Marcus[sedih]: Maaf, semuanya.
* Aku bisa mencegahnya, tetapi aku diam saja.`}
* Ketua tidak boleh ikut lomba. Jadi, ${s} juga bukan ketua.`, 'Marcus');
    await ui.efek([G.lomba ? 'Lomba dayung: menang' : 'Lomba dayung: kalah', catat(G, 'dayung')]);
    await ui.adegan('api', G.jawab.toby2 === 'tulus' ? `
Setelah lomba, Chloe duduk di sebelah Toby.
Toby: Jangan beri tahu siapa-siapa, ya. Ketua kami Ivy.
Chloe[senang]: Tentu. Rahasiamu aman.
* Chloe percaya. Claire aman.` : `
Setelah lomba, Chloe duduk di sebelah Toby. Toby membisikkan sesuatu, lalu wajahnya langsung pucat.
Toby[kaget]: Aduh. Aku menyebut nama Claire.
* Kelas Satu sudah tahu siapa ketua kami.`, 'Toby');
    await ui.efek([G.jawab.toby2 === 'tulus' ? 'Kelas Satu mengira ketuamu Ivy' : 'Kelas Satu tahu bahwa ketuamu Claire']);
    await ui.adegan('api', `
Sebelum tidur, Adrian menghampiriku sambil membawa selembar kertas tua.
Adrian: Ini lembar jawaban dari anak yang mengerjakan ujianku. Aku sedang mencarinya.
Adrian: Tolong tulis satu kalimat. Aku ingin membandingkan tulisannya.
* Itu tulisan tangan kananku.`, 'Adrian');
    const p = await ui.pilih([{ id: 'kiri', t: 'Tulis dengan tangan kiri', b: 'Dia tidak akan mengenalinya.' }, { id: 'kanan', t: 'Tulis dengan tangan kanan', b: 'Dia pasti mengenalinya. Penyamaranku akan berakhir.' }]);
    ingat(G, p === 'kiri' ? 'Aku menyembunyikan tulisanku dari Adrian.' : 'Aku membiarkan Adrian mengenali tulisanku.');
    await ui.adegan('api', p === 'kiri' ? 'Hurufku miring ke segala arah. Adrian menghela napas.\nAdrian[sedih]: Bukan kamu. Maaf sudah mengganggu.\n* Dia terdengar kecewa, bukan marah.' : 'Tanganku bergerak dengan sendirinya. Sudah lama aku tidak menulis seperti ini.\nAdrian[kaget]: Huruf "g" ini sama persis.\nDia menatapku, lalu menyimpan kertas itu tanpa berkata apa-apa.\n* Dia tahu.', 'Adrian');
    if (p === 'kanan') { G.kanan = 1; await ui.efek([curiga(G, 100)]); }
    G.hari = 3; G.slot = 0; G.fase = 'siang';
  },
  async malam3(ui, G) {
    await ui.adegan('api', `
Malam terakhir. Sebentar lagi buku panitia akan dibuka.
${G.jawab.toby2 === 'tulus' ? 'Toby duduk di sebelahku. Tadi pagi aku menanyakan kabarnya, dan dia bercerita sampai buburnya dingin.\n' : ''}Claire: Kita harus menebak ketua Kelas Satu. Ada yang tahu?
* Tiga nama sudah dicoret. Hanya satu yang tersisa.`, 'Claire');
    await ui.tebak(G);
    G.penyampai = await ui.pilih([{ id: 'Ivy', t: 'Bisikkan jawabannya kepada Ivy', b: 'Biar dia yang menerima pujiannya.' }, { id: 'Noah', t: 'Katakan jawabannya sendiri', b: 'Semua orang akan bertanya dari mana aku tahu.', c: 20 }]);
    ingat(G, G.penyampai === 'Ivy' ? 'Aku membisikkan jawabannya kepada Ivy.' : 'Aku sendiri yang menyebutkan jawabannya.');
    await ui.adegan('api', G.penyampai === 'Ivy' ? `Ivy berdiri. Itu saja sudah membuat semua orang diam.\nIvy: Ketuanya ${G.L}. Aku menggambar mereka setiap hari. Aku yakin.\nClaire[senang]: Ivy, kamu luar biasa!` : `Noah: Ketuanya ${G.L}.\nSemua orang menoleh.\nClaire[kaget]: Dari mana kamu tahu?\n* Seharusnya aku diam.`, G.penyampai === 'Ivy' ? 'Ivy' : 'Claire');
    if (G.penyampai === 'Noah') await ui.efek([curiga(G, 20)].filter(Boolean)); G.fase = 'hasil';
  },
  async hasil(ui, G) {
    const h = hitung(G); G.akhir = h.akhir; G.menang = h.menang;
    await ui.adegan('pos', `
Bu Hale membuka buku panitia di depan kedua kelas.
Bu Hale: Ketua Kelas Satu adalah ${G.L}. Tebakan Kelas Empat benar!
Bu Hale: Ketua Kelas Empat adalah Claire. Kelas Satu menebak ${h.aman ? 'Ivy. Tebakan mereka salah!' : 'Claire. Tebakan mereka juga benar.'}`, 'Bu Hale');
    await ui.hasil(h.baris, h.menang); await ui.kilas(G.riwayat); G.fase = 'akhir';
  },
  async akhir(ui, G) { const a = AKHIR[G.akhir]; await ui.adegan(a.latar, a.teks(G), a.siapa); await ui.akhir(G.akhir, a, G); G.fase = 'tamat'; },
};

const TULUS = ['ivy1', 'marcus1', 'marcus2', 'toby2', 'adrian2', 'ivy3', 'claire3'];
function hitung(G) {
  const aman = G.jawab.toby2 === 'tulus' && !G.khianat, baris = [[TANTANGAN[0], !!G.lomba], [TANTANGAN[1], true], [TANTANGAN[2], aman]], menang = baris.filter(b => b[1]).length, tulus = TULUS.filter(k => G.jawab[k] === 'tulus').length;
  const akhir = G.kanan || G.curiga >= BATAS ? 'kanan' : menang < PERLU ? 'kosong' : menang === 3 && tulus === TULUS.length && G.penyampai === 'Ivy' ? 'limapuluh' : 'sendiri';
  return { aman, baris, menang, tulus, akhir };
}

const AKHIR = {
  kosong: { judul: 'Bangku Kosong', latar: 'kelas', siapa: 'Ivy', petunjuk: 'Kelas Empat hanya memenangi satu tantangan.', teks: G => `
Bu Hale: Kelas Empat hanya memenangi satu tantangan. Ivy harus meninggalkan sekolah ini.
${G.jawab.ivy3 === 'tulus' ? 'Ivy[sedih]: Tidak apa-apa, Noah. Kamu sudah berusaha.\n* Aku sudah berjanji kepadanya.' : 'Ivy mengambil tasnya. Tas itu sudah lama dikemas.'}
Hari Senin, ada satu bangku kosong di dekat jendela.
Di dalam lacinya, aku menemukan gambar seorang anak laki-laki yang berpura-pura mengerjakan ujian.
* Aku bisa mendapat nilai berapa pun. Namun, tidak ada nilai yang bisa membawanya kembali.` },
  kanan: { judul: 'Tangan Kanan', latar: 'danau', siapa: 'Adrian', petunjuk: 'Adrian mengetahui siapa Noah sebenarnya.', teks: G => `
Adrian menungguku di dermaga pagi-pagi sekali. Lembar jawaban tua itu ada di tangannya.
Adrian: ${G.kanan ? 'Tulisanmu sama persis. Kamulah orangnya.' : 'Kamu tahu terlalu banyak untuk murid bernilai biasa. Kamulah orangnya.'}
Adrian[sedih]: Aku hanya ingin berterima kasih. Namun, ayahku sudah menelepon pamanmu.
Di seberang danau, sebuah mobil hitam berhenti.
${G.menang >= PERLU ? 'Kelas Empat selamat. Mereka akan mencariku saat sarapan.' : 'Kelas Empat kalah. Ivy dan aku akan pergi pada hari yang sama.'}
* Selama ini tanganku bekerja diam-diam. Akhirnya, ada yang melihatnya.` },
  sendiri: { judul: 'Tidak Ada yang Tahu', latar: 'api', siapa: 'Claire', petunjuk: 'Kelas Empat selamat, tetapi Noah belum selalu tulus, atau dia menyebutkan jawabannya sendiri.', teks: G => `
Bu Hale: Kelas Empat memenangi ${G.menang === 3 ? 'ketiga' : 'dua'} tantangan. Tidak ada yang dikeluarkan.
Claire[senang]: Kita berhasil!
Semua orang berpelukan di sekitar api unggun. Aku bertepuk tangan dari tempatku duduk.
${G.khianat ? 'Claire bertanya-tanya siapa yang membocorkan namanya. Aku ikut menggelengkan kepala.\n' : G.jawab.toby2 !== 'tulus' ? 'Toby terus meminta maaf kepada Claire. Aku tahu bahwa aku bisa mencegahnya.\n' : !G.lomba ? 'Marcus masih memandangi danau. Aku tahu bahwa aku bisa membantunya menang.\n' : ''}* Semua orang selamat, dan tidak ada yang tahu siapa aku sebenarnya.
* Dahulu kalimat itu terasa seperti kemenangan.` },
  limapuluh: { judul: 'Lima Puluh', latar: 'fajar', siapa: 'Ivy', petunjuk: 'Noah selalu tulus, tetap berada di belakang layar, dan Kelas Empat memenangi ketiga tantangan.', teks: () => `
Bu Hale: Kelas Empat memenangi ketiga tantangan. Tidak ada yang dikeluarkan.
Toby memeluk Marcus. Marcus berpura-pura kesal. Claire menangis, lalu menyangkalnya.
Menjelang fajar, Ivy duduk di sebelahku. Tasnya sudah dia bongkar.
Ivy: Mereka tidak tahu bahwa kamulah yang mengatur semuanya.
Noah: Jangan beri tahu mereka.
Ivy: Tidak akan. Namun, aku tahu. Apakah itu mengganggumu?
* Seharusnya begitu.
Noah: Tidak.
Ivy menyerahkan sebuah gambar. Lima orang duduk di sekitar api unggun, dan salah satunya adalah aku. Aku sedang tertawa.
Di sudutnya, dia menulis angka dengan pena merah: 50.
Ivy[senang]: Setengahnya lagi, kamu tunjukkan kapan-kapan saja.` },
};

async function jalankan(ui, G) { while (G.fase !== 'tamat') { await ui.simpan(G); await FASE[G.fase](ui, G); } return G; }

if (typeof module !== 'undefined') module.exports = { LAWAN, KAWAN, WAKTU, TEMUI, TEMU, TANTANGAN, PETUNJUK, AKHIR, BATAS, PERLU, baru, jalankan, hitung };
