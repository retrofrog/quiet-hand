/* Musik dan efek suara dibuat langsung dengan WebAudio, tanpa berkas suara. */
const Suara = (() => {
  let ctx, musik, efek, jadwal, langkah = 0, suasana = '', nyala = true;
  try { nyala = localStorage.getItem('quiet-hand-suara') !== 'mati'; } catch { /* penyimpanan dimatikan */ }
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  const LAGU = { /* akor per birama, jeda antarnada, dan pola */
    siang: { a: [[57, 64, 67, 72], [53, 60, 64, 69], [48, 55, 64, 67], [55, 62, 65, 71]], t: .42, p: [0, 2, 1, 3, 2, -1, 1, -1] },
    malam: { a: [[50, 57, 60, 65], [46, 53, 62, 65], [55, 58, 62, 67], [45, 52, 61, 64]], t: .56, p: [0, -1, 2, 1, -1, 3, -1, 2] },
    tegang: { a: [[45, 52, 57, 60], [44, 51, 56, 59], [45, 52, 57, 60], [41, 48, 56, 60]], t: .3, p: [0, 0, 2, 0, 1, 0, 3, 2] },
    hangat: { a: [[48, 55, 64, 71], [53, 60, 64, 69], [57, 60, 64, 72], [55, 62, 67, 71]], t: .46, p: [0, 1, 2, 3, 2, 1, 3, -1] },
  };
  const LATAR_LAGU = { kota: 'malam', kelas: 'siang', danau: 'siang', kemah: 'siang', kemah1: 'malam', hutan: 'malam', pos: 'tegang', pospagi: 'siang', lomba: 'tegang', api: 'malam', fajar: 'hangat' };
  function nada(f, mulai, lama, keras, jenis, ke) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = jenis; o.frequency.value = f; g.gain.setValueAtTime(0, mulai); g.gain.linearRampToValueAtTime(keras, mulai + .012); g.gain.exponentialRampToValueAtTime(.0001, mulai + lama); o.connect(g).connect(ke); o.start(mulai); o.stop(mulai + lama + .05);
  }
  let berikut = 0;
  function isi() {
    if (ctx.state !== 'running') return; if (berikut < ctx.currentTime) berikut = ctx.currentTime + .06;
    while (berikut < ctx.currentTime + .35) {
      const l = LAGU[suasana]; if (!l) return; const k = langkah % 8, akor = l.a[(langkah >> 3) % 4], p = l.p[k];
      if (k === 0) { nada(hz(akor[0] - 12), berikut, l.t * 8, .16, 'sine', musik); akor.slice(1).forEach(n => nada(hz(n), berikut, l.t * 8.5, .022, 'triangle', musik)); }
      if (p >= 0) { nada(hz(akor[p] + 12), berikut, 1.5, .075, 'sine', musik); nada(hz(akor[p] + 24), berikut, .5, .014, 'sine', musik); }
      berikut += l.t; langkah++;
    }
  }
  function mulai() {
    if (!nyala) return; if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); musik = ctx.createGain(); musik.gain.value = .55; efek = ctx.createGain(); efek.gain.value = .8; const f = ctx.createBiquadFilter(), d = ctx.createDelay(1), u = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = 2400; d.delayTime.value = .33; u.gain.value = .28; musik.connect(f); f.connect(ctx.destination); f.connect(d); d.connect(u); u.connect(d); u.connect(ctx.destination); efek.connect(ctx.destination); jadwal = setInterval(isi, 120); }
    if (ctx.state === 'suspended' && !document.hidden) ctx.resume();
  }
  const bunyi = { ketuk: t => nada(620, t, .05, .05, 'triangle', efek), pilih: t => { nada(440, t, .09, .09, 'triangle', efek); nada(660, t + .06, .12, .08, 'triangle', efek); }, bukti: t => [72, 76, 79, 84].forEach((n, i) => nada(hz(n), t + i * .07, .4, .1, 'sine', efek)), curiga: t => { nada(110, t, .5, .22, 'sawtooth', musik); nada(104, t + .12, .6, .18, 'sawtooth', musik); }, baik: t => [67, 74].forEach((n, i) => nada(hz(n), t + i * .1, .5, .1, 'sine', efek)) };
  addEventListener('pointerdown', mulai); addEventListener('keydown', mulai);
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : nyala && ctx.resume(); });
  return {
    latar(l) { const s = LATAR_LAGU[l]; if (s && s !== suasana) { suasana = s; langkah = 0; } },
    main(n) { if (nyala && ctx?.state === 'running') bunyi[n](ctx.currentTime); },
    get nyala() { return nyala; },
    ubah() { nyala = !nyala; try { localStorage.setItem('quiet-hand-suara', nyala ? 'nyala' : 'mati'); } catch { /* penyimpanan dimatikan */ } if (nyala) mulai(); else ctx?.suspend(); return nyala; },
  };
})();
