/* Alat uji: memainkan game secara otomatis di browser. Muat dari konsol:
   document.head.append(Object.assign(document.createElement('script'), { src: 'alat/main-otomatis.js' }))
   Atur AP.pilihTeks (potongan teks pilihan yang diutamakan), AP.plan (perubahan per level), dan AP.henti (regex; berhenti saat teks cocok). */
window.ERR = window.ERR || [];
addEventListener('error', e => ERR.push(String(e.message) + ' @' + (e.filename || '').split('/').pop() + ':' + e.lineno));
addEventListener('unhandledrejection', e => { if (e.reason !== 'batal') ERR.push('rej: ' + (e.reason && e.reason.stack || e.reason)); });
window.AP = Object.assign({ on: true, pilihTeks: [], plan: { ujian: ['kertas', 'jendela'], lelang: ['toby', 'buku'], bendera: ['bangku', 'percaya'], mahkota: ['hadiah', 'akhir'] }, maaf: [2, 2], log: [], henti: null, teks: new Set() }, window.AP || {});
(() => {
  const q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)], btn = t => qa('button').find(b => b.offsetParent !== null && b.textContent.trim().startsWith(t));
  const langkah = () => {
    const T = q('#teks').textContent; if (T) AP.teks.add(T);
    if (AP.henti && (AP.henti.test(T) || AP.henti.test(q('#mode').textContent + ' ' + (tutup.hidden ? '' : tutup.className + ' ' + tutup.textContent.slice(0, 200))))) { AP.on = false; AP.log.push('henti: ' + T.slice(0, 50)); return; }
    if (!tutup.hidden) {
      const c = tutup.className; if (c === 'bab') return q('.babak').click(); if (c === 'ralat' || c === 'daftar') return tutup.click(); if (c === 'akhir') return btn('Terima hasil ini').click();
      if (c === 'buku') { const b = btn('Mengerti') || btn('Bakar surat itu'); if (b) return b.click(); AP.on = false; return; }
      if (c.startsWith('awal')) { AP.on = false; AP.log.push('layar: ' + (q('#tutup h1') || {}).textContent); } return;
    }
    if (lanjutkan) return lanjutkan();
    const ops = qa('#aksi .opsi'); if (ops.length) { const teks = ops.map(o => o.textContent); let i = teks.findIndex(t => AP.pilihTeks.some(x => t.includes(x))); if (i < 0) i = AP.pilihIdx || 0; AP.log.push('pilih: ' + teks[i].slice(0, 40)); return ops[i].click(); }
    if (akhiriDengar) {
      const u = qa('#teks .titikmini u'); if (u.length) return akhiriDengar(u.map(x => x.children.length));
      if (/Menjelang pagi/.test(T)) return akhiriDengar(AP.maaf);
      if (/Kamar/.test(q('#mode').textContent)) { const r = qa('#sorot button').find(x => /Ranjang|Tidur/.test(x.getAttribute('aria-label') || x.textContent)); if (r) return r.click(); } return;
    }
    const benda = qa('#aksi .benda');
    if (benda.length) { const mau = AP.plan[LV.id], sudah = qa('#aksi .benda.pilih').map(b => b.dataset.id); for (const id of mau) if (!sudah.includes(id)) return benda.find(b => b.dataset.id === id).click(); const l = btn('Lihat masa depan'); if (l) { AP.log.push(LV.id + ' lihat ' + mau.join('+')); return l.click(); } return; }
    const baca = qa('#sorot .baca').filter(b => b.querySelector('i')); if (baca.length && app.className.includes('cerita') && !/Kamar/.test(q('#mode').textContent)) return baca[0].click();
    const j = btn('Jadikan nyata') || btn('Percayai Toby'); if (j) { AP.log.push('wujud: ' + (q('#hasil .skor') || {}).textContent); return j.click(); }
    const r = btn('Rewind'); if (r) { AP.log.push('rewind: ' + (q('#hasil .skor') || {}).textContent + ' | ' + T.slice(0, 60)); return r.click(); }
    const u = qa('#aksi .utama').find(b => b.offsetParent !== null); if (u) return u.click();
  };
  clearInterval(window.APi); window.APi = setInterval(() => { if (AP.on) try { langkah(); } catch (e) { ERR.push('AP: ' + e.message); } }, AP.tempo || 90);
})();
