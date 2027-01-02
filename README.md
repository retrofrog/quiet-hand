# Quiet Hand

Game cerita dan strategi untuk browser, di PC maupun ponsel. Noah adalah mahakarya Ruang Sunyi, tempat anak-anak dilatih tanpa boleh berbicara. Dia melarikan diri ke sebuah sekolah asrama dan harus terlihat seperti murid biasa selama tiga tahun.

Mainkan di https://retrofrog.github.io/quiet-hand/ atau jalankan di komputer sendiri:

```
node alat/server.js
```

Lalu, buka http://localhost:5184.

## Cara bermain

- Ketuk layar untuk melanjutkan cerita, dan pilih salah satu jawaban Noah.
- Di Ruang Sunyi, ketuk dinding sesuai pola untuk berbicara dengan sel sebelah.
- Di setiap level, Noah bisa melihat masa depan lewat Prediction. Baca sifat orang-orangnya, ubah satu atau dua hal kecil, lalu lihat akibatnya. Jika hasilnya buruk, tekan Rewind dan coba cara lain.
- Ada satu orang yang tidak bisa diramalkan Noah. Kalau kamu membiarkan orang itu memutuskan sendiri, Prediction berhenti di sebuah tanda tanya, dan kamu harus memilih tanpa melihat akhirnya.
- Setiap level punya tiga segel: menang, tanpa jejak, dan tanpa korban. Segel membuka arsip di buku catatan.
- Seseorang mencatat pilihanmu. Catatan itu akan dibacakan pada akhir cerita.

Game ini berisi 15 chapter dalam tiga tahun sekolah, empat level (Ujian Diam, Lelang, Bendera, dan Mahkota), dan empat akhir cerita. Progres tersimpan di browser.

## Isi

- `cerita1.js`, `cerita2.js`, `cerita3.js`: cerita Tahun Pertama, Tahun Kedua, dan Tahun Ketiga
- `alur.js`: urutan chapter, layar judul, pilihan chapter, dan ulangan level
- `game.js`: progres, catatan, latar cerita, kamar asrama, dan buku catatan
- `level.js` dan `rencana.js`: mesin level dan aturan keempat level
- `mesin.js`: suara, gambar, kamera, boneka, dan ketukan
- `boneka.js`, `gedung.js`, `latar.js`: gambar tokoh dan latar
- `alat/uji.js` dan `alat/uji-level.js`: pemeriksaan bahasa, istilah, dan semua kombinasi level
- `alat/versi.js`: menandai versi sebelum diunggah
- `alat/ukur.js`: mengukur kelancaran
