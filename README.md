# Quiet Hand

Game cerita dan strategi untuk browser, di PC maupun ponsel. Noah adalah mahakarya Ruang Sunyi, tempat anak-anak dilatih tanpa boleh berbicara. Dia melarikan diri ke sebuah sekolah asrama dan harus terlihat seperti murid biasa.

Mainkan di https://retrofrog.github.io/quiet-hand/ atau jalankan di komputer sendiri:

```
node alat/server.js
```

Lalu, buka http://localhost:5184.

## Cara bermain

- Ketuk layar untuk melanjutkan cerita, dan pilih salah satu dari dua jawaban Noah.
- Di Ruang Sunyi, ketuk dinding sesuai pola untuk berbicara dengan sel sebelah.
- Dalam ujian kelas, Noah bisa melihat masa depan. Baca sifat orang-orangnya, ubah satu atau dua hal kecil, lalu lihat akibatnya. Jika hasilnya buruk, tekan Rewind dan coba cara lain.
- Setiap ujian punya tiga segel: menang, tanpa jejak, dan tanpa korban.

Saat ini tersedia Bab 1 sampai Bab 3.

## Isi

- `game.js`: cerita, kamar asrama, buku catatan, dan progres
- `mesin.js`: suara, gambar, kamera, boneka, dan ketukan
- `ujian.js` dan `rencana.js`: level Ujian Diam dan aturannya
- `boneka.js`, `gedung.js`, `latar.js`: gambar tokoh dan latar
- `alat/uji.js` dan `alat/uji-level.js`: pemeriksaan bahasa dan semua kombinasi level
- `alat/versi.js`: menandai versi sebelum diunggah
- `alat/ukur.js`: mengukur kelancaran
