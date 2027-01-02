/* Boneka kertas untuk level Ujian Diam. Setiap bagian digambar dengan tepi kertas dan bayangan tipis.
   Titik (0, 0) berada di telapak kaki. Kepala dipasang di (0, -158), bahu di (-25, -106) dan (25, -106). */
const Boneka = (() => {
  const KULIT = { pucat: ['#f8e6dc', '#e3c3b4'], terang: ['#f6d2b8', '#dfa98b'], sawo: ['#e9b893', '#cd9570'], gelap: ['#b9805a', '#93603f'], tua: ['#9c6b49', '#7a4e31'] };
  const T = {
    Noah: { k: 'sawo', r: '#23252f', kelas: 4, sayu: 1, alis: 2.6, datar: 1 },
    Ivy: { k: 'terang', r: '#2c3454', r2: '#7486bd', kelas: 4, p: 1, pipi: 1 },
    Claire: { k: 'terang', r: '#5a2f2c', r2: '#472320', kelas: 4, p: 1, pipi: 1 },
    Toby: { k: 'sawo', r: '#8a5530', kelas: 4, senyum: 1, pipi: 1 },
    Marcus: { k: 'gelap', r: '#26221f', kelas: 4, alis: 4.6 },
    Vivian: { k: 'terang', r: '#6d2436', kelas: 1, p: 1 },
    Adrian: { k: 'terang', r: '#b08a55', r2: '#d9bb86', kelas: 1, alisWarna: '#7a5a34' },
    Chloe: { k: 'terang', r: '#d98a9a', r2: '#c06f82', kelas: 1, p: 1, senyum: 1, pipi: 1, alisWarna: '#a05a6c' },
    Owen: { k: 'tua', r: '#2d241e', kelas: 1 },
    Hale: { k: 'sawo', r: '#2b272b', kelas: 0, p: 1, guru: 1 },
    Wren: { k: 'pucat', r: '#cfd3dc', kelas: 2, p: 1, alisWarna: '#9aa0ae' },
    Lena: { k: 'sawo', r: '#d97a3a', kelas: 2, p: 1, senyum: 1, pipi: 1, alisWarna: '#a5562a' },
    Silas: { k: 'terang', r: '#1f2a44', r2: '#4a5a86', kelas: 2, alis: 3.6, sinis: 1 },
  };
  /* b: di belakang wajah, d: di depan wajah, h: hiasan paling atas */
  const RAMBUT = {
    Noah: r => ({ d: `<path d="M-45 8Q-54-42-14-50L-8-59L2-50L14-59L20-48Q52-40 45 8L38-12L32 0L22-16L11-6L0 2L-11-6L-22-16L-32 0L-38-12Z" fill="${r}"/>` }),
    Ivy: (r, r2) => ({ b: `<path d="M-47-6Q-52-52 0-52Q52-52 47-6L52 66Q38 76 30 62V0H-30V62Q-38 76-52 66Z" fill="${r}"/>`, d: `<path d="M-43 2Q-48-47 0-47Q48-47 43 2V-17H-43Z" fill="${r}"/><path d="M-44-26Q0-40 44-26" stroke="${r2}" stroke-width="5" fill="none"/>` }),
    Claire: (r, r2) => ({ b: `<path d="M26-34Q72-44 70 14Q68 50 46 60Q58 28 42 4Z" fill="${r2}"/>`, d: `<path d="M-44 4Q-49-47 0-48Q49-47 44 4L40-10Q22-32-6-34Q-28-30-40-6Z" fill="${r}"/>`, h: '<path d="M34-40l-15-11v22zM34-40l15-11v22z" fill="#e4483f"/><circle cx="34" cy="-40" r="4.5" fill="#b8322c"/>' }),
    Toby: r => ({ d: `<g fill="${r}">${[[-38, -10, 15], [-30, -32, 16], [-10, -45, 17], [14, -44, 17], [33, -30, 16], [40, -8, 14]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}"/>`).join('')}<path d="M-42 0Q-44-40 0-42Q44-40 42 0L36-16Q0-28-36-16Z"/></g>`, h: '<g fill="#b5764a"><circle cx="-27" cy="12" r="1.7"/><circle cx="-21" cy="16" r="1.7"/><circle cx="21" cy="16" r="1.7"/><circle cx="27" cy="12" r="1.7"/></g>' }),
    Marcus: r => ({ d: `<path d="M-44 2L-47-28L-35-25L-31-47L-19-37L-9-54L2-40L13-54L22-38L35-46L36-26L47-28L44 2L38-16Q0-28-38-16Z" fill="${r}"/>`, h: '<g transform="rotate(-18 25 19)"><rect x="15" y="14" width="20" height="9" rx="3.500" fill="#f4e3c8" stroke="#b39468" stroke-width="1.200"/></g>' }),
    Vivian: r => ({ b: `<path d="M-48-4Q-53-52 0-52Q53-52 48-4L50 32Q38 44 29 30V-4H-29V30Q-38 44-50 32Z" fill="${r}"/>`, d: `<path d="M-43 2Q-47-47 0-47Q47-47 43 2L40-16Q12-18-4-38Q-16-18-40-14Z" fill="${r}"/>`, h: '<g fill="#dcebff30" stroke="#2d3346" stroke-width="2.600"><rect x="-27" y="-6" width="22" height="19" rx="8"/><rect x="5" y="-6" width="22" height="19" rx="8"/><path d="M-5 2Q0-1 5 2" fill="none"/></g>' }),
    Adrian: (r, r2) => ({ d: `<path d="M-44 4Q-50-46-8-49Q48-52 44 4L40-14Q32-32 8-34Q-8-18-38-14Z" fill="${r}"/><path d="M8-34Q-6-20-30-16" stroke="${r2}" stroke-width="3" fill="none" opacity=".7"/>` }),
    Chloe: (r, r2) => ({ b: `<path d="M-38-12Q-76-10-72 32Q-70 54-52 62Q-62 30-44 8Z" fill="${r2}"/><path d="M38-12Q76-10 72 32Q70 54 52 62Q62 30 44 8Z" fill="${r2}"/>`, d: `<path d="M-44 4Q-49-47 0-48Q49-47 44 4L40-12L30-20L20-10L8-22L-4-10L-16-22L-28-12L-40-16Z" fill="${r}"/>`, h: '<circle cx="-43" cy="-8" r="7" fill="#f2c14e"/><circle cx="43" cy="-8" r="7" fill="#f2c14e"/>' }),
    Hale: r => ({ d: `<circle cx="0" cy="-54" r="16" fill="${r}"/><path d="M-43 2Q-47-47 0-47Q47-47 43 2L40-14Q20-30 0-30Q-20-30-40-14Z" fill="${r}"/>`, h: '<g fill="#dcebff30" stroke="#7b2f35" stroke-width="2.600"><rect x="-27" y="-5" width="22" height="16" rx="4"/><rect x="5" y="-5" width="22" height="16" rx="4"/><path d="M-5 2h10" fill="none"/></g>' }),
    Wren: r => ({ b: `<path d="M-46-4Q-50-50 0-50Q50-50 46-4L46 22Q36 30 30 18V-4H-30V18Q-36 30-46 22Z" fill="${r}"/>`, d: `<path d="M-43 2Q-47-47 0-47Q47-47 43 2L40-14Q24-20 10-34Q-6-18-40-12Z" fill="${r}"/>` }),
    Lena: r => ({ d: `<circle cx="-30" cy="-48" r="15" fill="${r}"/><circle cx="30" cy="-48" r="15" fill="${r}"/><path d="M-44 4Q-49-47 0-48Q49-47 44 4L40-12Q20-26 0-16Q-20-26-40-12Z" fill="${r}"/>` }),
    Silas: (r, r2) => ({ d: `<path d="M-44 4Q-50-48 4-50Q50-46 44 4L40-16Q34-34 12-38Q-20-34-40-12Z" fill="${r}"/><path d="M12-38Q-10-32-30-20" stroke="${r2}" stroke-width="3" fill="none"/>` }),
    Owen: r => ({ d: `<path d="M-42 0Q-46-45 0-46Q46-45 42 0L40-16Q0-26-40-16Z" fill="${r}"/>`, h: '<path d="M-43-22Q0-34 43-22L43-13Q0-25-43-13Z" fill="#f4f6fa"/><path d="M-43-17.500Q0-29.500 43-17.500" stroke="#2f4f9e" stroke-width="2.600" fill="none"/>' }),
  };
  const STIKER = '<defs><filter id="st" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="3" result="d"/><feFlood flood-color="#fbf3e1"/><feComposite in2="d" operator="in" result="o"/><feGaussianBlur in="d" stdDeviation="2.200"/><feOffset dy="3"/><feComponentTransfer><feFuncA type="linear" slope=".4"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  const bungkus = s => `${STIKER}<g filter="url(#st)">${s}</g>`, TINTA = '#1d1b26';
  function kepala(n, e) {
    const t = T[n], [k1, k2] = KULIT[t.k], R = RAMBUT[n](t.r, t.r2); e = e || 'biasa';
    const A = { biasa: [-13, -14], senang: [-17, -18], sedih: [-10, -17], marah: [-18, -9], kaget: [-21, -21] }[e];
    const alis = `<path d="M-24 ${A[0]}L-8 ${A[1]}M24 ${A[0]}L8 ${A[1]}" stroke="${t.alisWarna || '#2a2230'}" stroke-width="${t.alis || 3}" stroke-linecap="round"/>`;
    const mata = x => e === 'senang' ? `<path d="M${x - 7} 6Q${x}-5 ${x + 7} 6" fill="none" stroke="${TINTA}" stroke-width="3.400" stroke-linecap="round"/>`
      : e === 'kaget' ? `<circle cx="${x}" cy="3" r="9.500" fill="#fff" stroke="${TINTA}" stroke-width="2.400"/><circle cx="${x}" cy="3" r="3.400" fill="${TINTA}"/>`
      : `<ellipse cx="${x}" cy="4" rx="5.800" ry="${e === 'marah' ? 6 : 7.800}" fill="${TINTA}"/><circle cx="${x - 1.8}" cy="1" r="2" fill="#fff"/>${t.sayu ? `<path d="M${x - 8}-5H${x + 8}V2.500H${x - 8}Z" fill="${k1}"/><path d="M${x - 7.5} 2.500H${x + 7.5}" stroke="${TINTA}" stroke-width="2.400" stroke-linecap="round"/>` : ''}`;
    const mulut = { biasa: t.sinis ? `<path d="M-6 21Q2 24 9 17" fill="none" stroke="${TINTA}" stroke-width="2.600" stroke-linecap="round"/>` : t.datar ? `<path d="M-5 21H5" stroke="${TINTA}" stroke-width="2.600" stroke-linecap="round"/>` : t.senyum ? '<path d="M-9 17Q0 21 9 17Q7 28 0 28Q-7 28-9 17Z" fill="#7c2530"/>' : `<path d="M-6 20Q0 24 6 20" fill="none" stroke="${TINTA}" stroke-width="2.600" stroke-linecap="round"/>`,
      senang: '<path d="M-10 17Q0 21 10 17Q8 31 0 31Q-8 31-10 17Z" fill="#7c2530"/><path d="M-5 27Q0 23 5 27Q3 31 0 31Q-3 31-5 27Z" fill="#e8848a"/>',
      sedih: `<path d="M-6 24Q0 19 6 24" fill="none" stroke="${TINTA}" stroke-width="2.600" stroke-linecap="round"/>`,
      marah: `<path d="M-8 19H8V26H-8Z" fill="#fff" stroke="${TINTA}" stroke-width="2"/><path d="M-3 19V26M3 19V26" stroke="${TINTA}" stroke-width="1.400"/>`,
      kaget: '<ellipse cx="0" cy="23" rx="5.500" ry="7" fill="#7c2530"/>' }[e];
    const pipi = t.pipi ? '<g fill="#e8604f" opacity=".26"><ellipse cx="-27" cy="15" rx="8" ry="5"/><ellipse cx="27" cy="15" rx="8" ry="5"/></g>' : '';
    return [bungkus(`${R.b || ''}<circle cx="-40" cy="6" r="7" fill="${k1}"/><circle cx="40" cy="6" r="7" fill="${k1}"/><ellipse cx="0" cy="2" rx="40.500" ry="38.500" fill="${k1}"/><path d="M-30 26Q0 46 30 26Q18 40 0 40.500Q-18 40-30 26Z" fill="${k2}" opacity=".35"/>${pipi}${R.d}${alis}${mata(-15)}${mata(15)}${mulut}${R.h || ''}`), -90, -78, 180, 168];
  }
  function badan(n) {
    const t = T[n], [k1, k2] = KULIT[t.k], pin = t.kelas === 1 ? '#25407f' : t.kelas === 4 ? '#2f7a5c' : '#8a4fb0', baju = t.guru ? '#4a3f5c' : '#fdfdfb', sepatu = '<ellipse cx="-11.500" cy="-3" rx="9.500" ry="5" fill="#15161d"/><ellipse cx="11.500" cy="-3" rx="9.500" ry="5" fill="#15161d"/>';
    const bawah = t.p ? `<path d="M-15-30H-6V-6H-15ZM6-30H15V-6H6Z" fill="${k1}"/><path d="M-15-15H-6V-5H-15ZM6-15H15V-5H6Z" fill="#fff"/>${sepatu}<path d="M-23-64H23L33-26H-33Z" fill="#23242e"/><path d="M-11-62L-15-28M0-62V-28M11-62L15-28" stroke="#3b3e50" stroke-width="2"/>` : `<path d="M-21-60H21L19-6H4L0-38L-4-6H-19Z" fill="#23242e"/>${sepatu}`;
    return [bungkus(`<path d="M-7-128H7V-110H-7Z" fill="${k2}"/>${bawah}<path d="M-14-118Q-29-116-29-101L-25-56Q0-50 25-56L29-101Q29-116 14-118Z" fill="${baju}"/><path d="M0-108V-58" stroke="${t.guru ? '#2f2740' : '#d5dbe8'}" stroke-width="1.800"/>${t.p ? '' : '<path d="M-25-60Q0-54 25-60" stroke="#15161d" stroke-width="4" fill="none"/>'}<path d="M-13-119L-3-105L0-111L3-105L13-119L7-124H-7Z" fill="#fff" stroke="#c6cede" stroke-width="1.600"/>${t.guru ? '' : `<circle cx="15" cy="-95" r="4.200" fill="${pin}"/>`}`), -48, -138, 96, 154];
  }
  function lengan(n) {
    const [k1, k2] = KULIT[T[n].k], guru = T[n].guru;
    return [bungkus(`<path d="M-6 14H6L5 40H-5Z" fill="${k1}"/><path d="M-10-6Q-11-10 0-10Q11-10 10-6L${guru ? '8 38H-8' : '9 18H-9'}Z" fill="${guru ? '#4a3f5c' : '#fdfdfb'}"/>${guru ? '' : '<path d="M-9 18H9" stroke="#cfd6e6" stroke-width="2"/>'}<path d="M8 42Q14 43 13 50Q11 54 8 50Z" fill="${k1}"/><path d="M-8 44Q-9 37 0 37Q9 37 8.500 45Q8.500 55 0 56Q-8 55-8 44Z" fill="${k1}"/><path d="M-3 49V55M2 49V55" stroke="${k2}" stroke-width="1.400"/><circle r="3.200" fill="#d9a83f" stroke="#8a6416" stroke-width="1"/>`), -24, -18, 48, 88];
  }
  return { T, kepala, badan, lengan };
})();
if (typeof module !== 'undefined') module.exports = Boneka;
