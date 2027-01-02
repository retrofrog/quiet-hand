/* node alat/ukur.js ALAMAT [perlambatan] : mengukur kelancaran level uji coba di Chrome tanpa layar, sekitar 25 detik. */
const { spawn } = require('child_process'), fs = require('fs'), os = require('os'), path = require('path');
const url = process.argv[2] || 'http://localhost:5184/uji-coba/', lambat = +(process.argv[3] || 4), port = 9300 + Math.floor(Math.random() * 500), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ukur-'));
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync);
const c = spawn(exe, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--window-size=412,915', 'about:blank'], { stdio: 'ignore' }), w = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let t, v; for (let i = 0; i < 40 && !t; i++) { await w(250); t = await fetch(`http://127.0.0.1:${port}/json`).then(r => r.json()).then(a => a.find(x => x.type === 'page')).catch(() => 0); }
  v = await fetch(`http://127.0.0.1:${port}/json/version`).then(r => r.json()); const B = new WebSocket(v.webSocketDebuggerUrl), BT = {}; await new Promise(r => B.onopen = r); B.onmessage = m => { const d = JSON.parse(m.data); BT[d.id]?.(d.result); }; let bn = 0; const proses = async () => { const r = await new Promise(r => { BT[++bn] = r; B.send(JSON.stringify({ id: bn, method: 'SystemInfo.getProcessInfo' })); }); const o = {}; r.processInfo.forEach(p => o[p.type] = (o[p.type] || 0) + p.cpuTime); return o; };
  const s = new WebSocket(t.webSocketDebuggerUrl), tunggu = {}; let n = 0; await new Promise(r => s.onopen = r); const galat = [];
  s.onmessage = m => { const d = JSON.parse(m.data); if (d.id) tunggu[d.id](d.result || d.error); else if (d.method === 'Runtime.exceptionThrown') galat.push(d.params.exceptionDetails.text); };
  const k = (method, params = {}) => new Promise(r => { tunggu[++n] = r; s.send(JSON.stringify({ id: n, method, params })); }), js = async e => (await k('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.value;
  await k('Performance.enable'); await k('Runtime.enable'); await k('Emulation.setDeviceMetricsOverride', { width: 412, height: 915, deviceScaleFactor: 2.5, mobile: true }); await k('Page.navigate', { url }); await w(2500);
  const angka = async () => Object.fromEntries((await k('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
  await k('Emulation.setCPUThrottlingRate', { rate: lambat });
  await js(`window.F=[];(()=>{let a=performance.now();const f=t=>{F.push(t-a);a=t;requestAnimationFrame(f)};requestAnimationFrame(f)})();[...document.querySelectorAll('#tutup button')][0].click();1`);
  const a = await angka(), pa = await proses(); await w(12000); const b = await angka(), pb = await proses(), f = (await js('F.slice(2)')).sort((x, y) => x - y), jumlah = f.reduce((x, y) => x + y, 0);
  console.log(url, `\n  rata-rata ${(f.length / jumlah * 1000).toFixed(0)} gambar per detik, 5% terburuk ${f[Math.floor(f.length * .95)].toFixed(0)} ms, lebih dari 50 ms: ${f.filter(x => x > 50).length}`, `\n  kerja prosesor ${((b.TaskDuration - a.TaskDuration) / 12 * 100).toFixed(0)}%, elemen ${b.Nodes}`, `\n  menggambar: ${Object.keys(pb).map(x => `${x} ${((pb[x] - (pa[x] || 0)) / 12 * 100).toFixed(0)}%`).join(', ')}`, galat.length ? `\n  GALAT ${galat}` : '');
  s.close(); B.close(); c.kill();
})().catch(e => { console.error(e.message); c.kill(); process.exitCode = 1; });
