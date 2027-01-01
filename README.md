# Quiet Hand

Game cerita dan strategi untuk browser, di PC maupun ponsel. Noah bisa menjawab semua soal ujian, tetapi dia harus menyembunyikannya. Dalam ujian khusus selama tiga hari, dia menyelamatkan kelasnya dari belakang layar.

Setiap hari, pemain menemui tiga orang dan memilih satu dari dua jawaban.

## Menjalankan

```
node alat/server.js
```

Mainkan di https://retrofrog.github.io/quiet-hand/ atau buka http://localhost:5184 di komputer sendiri. Untuk mencoba di ponsel pada jaringan yang sama, jalankan `node alat/server.js ponsel`.

## Kontrol

- PC: klik atau tekan spasi untuk melanjutkan, 1 sampai 9 untuk memilih, C untuk membuka catatan, dan Esc untuk kembali atau membuka menu.
- Ponsel: ketuk layar. Game bisa dimainkan dalam posisi tegak maupun mendatar.

## Isi

- `naskah.js`: aturan main, naskah, dan alur cerita
- `tokoh.js` dan `latar.js`: ilustrasi SVG
- `suara.js`: musik dan efek suara
- `game.js` dan `index.html`: tampilan
- `alat/uji.js`: pemeriksaan logika, keadilan, keseimbangan, dan bahasa
- `alat/baca.js`: mencetak naskah sesuai urutan yang dilihat pemain
- `alat/lembar.html`: contoh semua tokoh dan latar
