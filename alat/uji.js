/* node alat/uji.js : memeriksa bahasa semua teks yang dibaca pemain, istilah yang dipakai, dan semua kombinasi level. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), d = path.join(__dirname, '..'); let gagal = 0;
const BERKAS = ['game.js', 'cerita1.js', 'cerita2.js', 'cerita3.js', 'alur.js', 'level.js', 'rencana.js', 'mesin.js', 'index.html', 'README.md'];
const buruk = /\b(nggak|gak|tak|cuma|gimana|kasih|bikin|aja|udah|banget|kayak|mikir|bilang|ngobrol|nih|tuh|dong|sih|deh|kok|lho|tapi|kalo|barusan|ngomong|duluan|terlanjur|mempercayai|resiko|praktek|ending|HP|settings)\b|[\u2013\u2014]/;
/* Satu istilah untuk satu hal: Chapter (bukan Bab) dan Prediction (bukan Ramalan) di teks yang dibaca pemain. */
const istilah = /\bBab \d|\bBab\b(?! \d)|\bRamalan\b/;
for (const f of BERKAS) for (const m of fs.readFileSync(path.join(d, f), 'utf8').matchAll(/(['`"])((?:(?!\1)[^\\\n]|\\.)*?[a-z] (?:(?!\1)[^\\\n]|\\.)*)\1/g)) {
  const t = m[2].replace(/terima kasih/gi, ''); if (/^[\w./ -]+$/.test(t) && !/ [a-z]+ [a-z]+ /.test(t)) continue;
  if (buruk.test(t)) { gagal++; console.log('GAGAL bahasa', f, m[2].slice(0, 100)); } if (istilah.test(t)) { gagal++; console.log('GAGAL istilah', f, m[2].slice(0, 100)); }
}
try { execFileSync(process.execPath, [path.join(__dirname, 'uji-level.js')], { stdio: 'pipe' }); } catch (e) { gagal++; console.log(String(e.stdout).split('\n').filter(x => /GAGAL|kegagalan/.test(x)).join('\n')); }
console.log(gagal ? `${gagal} kegagalan.` : 'Bahasa, istilah, dan aturan level lulus.'); process.exit(gagal ? 1 : 0);
