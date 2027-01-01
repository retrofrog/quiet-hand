// Menandai setiap berkas di index.html dengan versinya, supaya ponsel tidak memakai berkas lama yang tersimpan.
// Jalankan sebelum mengunggah: node alat/versi.js        Memeriksa saja: node alat/versi.js periksa
const fs = require('fs'), path = require('path'), crypto = require('crypto'), akar = path.join(__dirname, '..'), html = path.join(akar, 'index.html');
const polos = fs.readFileSync(html, 'utf8').replace(/(src="[\w/.-]+\.js)\?v=\w+/g, '$1').replace(/(const VERSI = ')\w*/, '$1'), h = crypto.createHash('sha1').update(polos.replace(/\r/g, ''));
for (const [, f] of polos.matchAll(/<script src="([\w/.-]+\.js)"/g)) h.update(fs.readFileSync(path.join(akar, f), 'utf8').replace(/\r/g, ''));
const v = h.digest('hex').slice(0, 10), baru = polos.replace(/(<script src="[\w/.-]+\.js)"/g, `$1?v=${v}"`).replace(/(const VERSI = ')/, `$1${v}`);
if (process.argv[2] === 'periksa') { const sama = fs.readFileSync(html, 'utf8') === baru; console.log(sama ? `VERSI COCOK ${v}` : 'VERSI LAMA: jalankan node alat/versi.js'); process.exit(sama ? 0 : 1); }
fs.writeFileSync(html, baru); console.log('versi', v);
