// Menandai setiap berkas di index.html dengan versinya, supaya ponsel tidak memakai berkas lama yang tersimpan.
// Jalankan sebelum mengunggah: node alat/versi.js
const fs = require('fs'), path = require('path'), crypto = require('crypto'), akar = path.join(__dirname, '..'), html = path.join(akar, 'index.html');
const polos = fs.readFileSync(html, 'utf8').replace(/(src="[\w/.-]+\.js)\?v=\w+/g, '$1'), h = crypto.createHash('sha1');
for (const [, f] of polos.matchAll(/<script src="([\w/.-]+\.js)"/g)) h.update(fs.readFileSync(path.join(akar, f), 'utf8').replace(/\r/g, ''));
const v = h.digest('hex').slice(0, 10); fs.writeFileSync(html, polos.replace(/(<script src="[\w/.-]+\.js)"/g, `$1?v=${v}"`)); console.log('versi', v);
