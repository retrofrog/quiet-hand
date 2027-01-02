/* node alat/uji.js : memeriksa bahasa semua teks di game dan aturan level. Kombinasi level diperiksa oleh alat/uji-level.js. */
const fs = require('fs'), path = require('path'), d = path.join(__dirname, '..'); let gagal = 0;
const buruk = /\b(nggak|gak|tak|cuma|gimana|kasih|bikin|aja|udah|banget|kayak|mikir|bilang|ngobrol|nih|tuh|dong|sih|deh|kok|lho|tapi|kalo|barusan|ngomong|duluan|terlanjur|mempercayai|resiko|praktek)\b|[\u2013\u2014]/;
for (const f of ['game.js', 'ujian.js', 'rencana.js', 'mesin.js', 'index.html', 'README.md']) for (const m of fs.readFileSync(path.join(d, f), 'utf8').matchAll(/(['`"])((?:(?!\1)[^\\\n]|\\.)*?[a-z] (?:(?!\1)[^\\\n]|\\.)*)\1/g)) if (buruk.test(m[2].replace(/terima kasih/gi, ''))) { gagal++; console.log('GAGAL bahasa', f, m[2].slice(0, 90)); }
const N = require('../rencana.js'), ids = Object.keys(N.UBAH); let tiga = 0;
for (let i = -1; i < ids.length; i++) for (let j = i; j < ids.length; j++) { if (i >= 0 && j === i) continue; const p = [ids[i], ids[j]].filter((x, k) => x && (k || i >= 0)), R = N.susun(i < 0 ? (j < 0 ? [] : [ids[j]]) : p); if (N.segelDari(R).reduce((a, b) => a + b, 0) === 3) tiga++; }
if (tiga !== 1) { gagal++; console.log('GAGAL: tiga segel harus punya tepat satu cara, ada', tiga); }
console.log(gagal ? `${gagal} kegagalan.` : 'Bahasa dan aturan lulus.'); process.exit(gagal ? 1 : 0);
