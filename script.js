// ====== KONFIGURASI (ubah sesuai kebutuhan) ======
const CONFIG = {
  akadStart:  new Date('2026-12-20T09:00:00+07:00'),
  akadEnd:    new Date('2026-12-20T10:00:00+07:00'),
  eventStart: new Date('2026-12-20T10:00:00+07:00'),   // resepsi
  eventEnd:   new Date('2026-12-20T14:00:00+07:00'),
  title: "Pernikahan Syari'ah & Haykal Mustaghfiri",
  location: 'Jl. Tipar Cakung RT. 011/08 (Jembatan Tinggi), Cakung Barat, Cakung, Jakarta Timur',
  mapUrl: '',                                          // opsional: tempel link Google Maps langsung
  whatsapp: '6283806605069',
  music: 'music/WEDDING NASHEED.mp3'                   // kosongkan untuk melodi bawaan
};
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Nama tamu diambil dari parameter URL, contoh: ?to=Budi-Santoso  atau  ?to=Budi%20Santoso
// Parameter yang dikenali: to, nama, kepada, guest
const params = new URLSearchParams(location.search);
let guest = ['to', 'nama', 'kepada', 'guest'].map(k => params.get(k)).find(Boolean) || '';
guest = guest.replace(/[-_+]/g, ' ').replace(/\s+/g, ' ').trim().replace(/(^|\s)(\S)/g, (m, s, c) => s + c.toUpperCase());
$('guestName').textContent = guest || 'Tamu Undangan';   // textContent = aman dari injeksi HTML
if (guest) $('rName').value = guest;                      // otomatis isi nama di form RSVP

// Toast
function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 1800); }

// Pemutar musik: pakai file CONFIG.music; jika kosong, memakai melodi lembut bawaan (Web Audio)
const bgm = $('bgm'), musicBtn = $('musicBtn'), player = $('player'), vol = $('vol');
if (CONFIG.music) {
  bgm.src = encodeURI(CONFIG.music);   // spasi pada nama file aman
  bgm.addEventListener('error', () => {  // file tidak ditemukan -> pakai melodi bawaan
    const was = playing; CONFIG.music = ''; playing = false;
    toast('File musik tidak ditemukan, memakai melodi bawaan');
    if (was) play(); else ui();
  });
}
let playing = false, ctx, master, timer, n = 0;
const chords = [[261.63, 329.63, 392], [220, 261.63, 329.63], [174.61, 220, 261.63], [196, 246.94, 293.66]];
const arp = [0, 1, 2, 1, 2, 1, 0, 1];
function note(f, t) {
  [[f, .5], [f * 2, .12]].forEach(([fr, g]) => {
    const o = ctx.createOscillator(), e = ctx.createGain();
    o.type = 'sine'; o.frequency.value = fr;
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + .03); e.gain.exponentialRampToValueAtTime(.001, t + 2.2);
    o.connect(e).connect(master); o.start(t); o.stop(t + 2.3);
  });
}
function step() {
  const ch = chords[Math.floor(n / 8) % 4];
  if (n % 8 === 0) note(ch[0] / 2, ctx.currentTime);
  note(ch[arp[n % 8]], ctx.currentTime); n++;
}
function setVol() { const v = +vol.value; bgm.volume = v; if (master) master.gain.value = v * .6; }
function play() {
  if (CONFIG.music) { bgm.play().catch(() => { playing = false; ui(); }); }
  else {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (!master) { master = ctx.createGain(); master.connect(ctx.destination); }
    ctx.resume(); setVol(); step(); timer = setInterval(step, 650);
  }
  playing = true; ui();
}
function pause() {
  if (CONFIG.music) bgm.pause(); else { clearInterval(timer); ctx && ctx.suspend(); }
  playing = false; ui();
}
function ui() {
  musicBtn.textContent = playing ? '❚❚' : '▶';
  musicBtn.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
  player.classList.toggle('on', playing);
}
musicBtn.addEventListener('click', () => playing ? pause() : play());
vol.addEventListener('input', setVol); setVol();

// Buka undangan
$('openBtn').addEventListener('click', () => {
  $('cover').classList.add('open');
  document.body.classList.remove('locked');
  document.body.classList.add('started');
  window.scrollTo(0, 0);
  burst();
  setTimeout(() => $('cover').classList.add('gone'), 1700);
  if (!playing) play();
});

// Countdown
function tick() {
  const d = Math.max(0, CONFIG.akadStart - Date.now());
  $('cd-d').textContent = Math.floor(d / 864e5);
  $('cd-h').textContent = Math.floor(d % 864e5 / 36e5);
  $('cd-m').textContent = Math.floor(d % 36e5 / 6e4);
  $('cd-s').textContent = Math.floor(d % 6e4 / 1e3);
}
tick(); setInterval(tick, 1000);

// Peta & kalender
const mapUrl = CONFIG.mapUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(CONFIG.location);
document.querySelectorAll('[id^="mapBtn"]').forEach(el => { el.href = mapUrl; el.target = '_blank'; el.rel = 'noopener'; });
const fmt = d => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const cal = (t, s, e) => 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(t) +
  '&dates=' + fmt(s) + '/' + fmt(e) + '&location=' + encodeURIComponent(CONFIG.location);
// Tombol kalender pertama = Akad, kedua = Resepsi (tetap jalan walau id-nya sama)
const calLinks = [
  cal('Akad ' + CONFIG.title, CONFIG.akadStart, CONFIG.akadEnd),
  cal('Resepsi ' + CONFIG.title, CONFIG.eventStart, CONFIG.eventEnd)
];
document.querySelectorAll('[id^="calBtn"]').forEach((el, i) => { el.href = calLinks[i] || calLinks[1]; el.target = '_blank'; el.rel = 'noopener'; });

// Salin nomor rekening
document.querySelectorAll('[data-copy]').forEach(b => b.addEventListener('click', () => {
  const txt = $(b.dataset.copy).textContent.replace(/\s/g, '');
  (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(() => toast('Nomor disalin'), () => toast('Salin manual: ' + txt));
}));

// RSVP -> WhatsApp + ucapan (tersimpan di browser pengunjung)
const wishes = $('wishes');
function addWish(name, msg) {
  if (!msg) return;
  const li = document.createElement('li'), b = document.createElement('b');
  b.textContent = name; li.append(b, document.createTextNode(msg)); wishes.prepend(li);
}
$('rsvpForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('rName').value.trim(), msg = $('rMsg').value.trim();
  const text = `Assalamualaikum, saya ${name}.\nKehadiran: ${$('rStatus').value}\nJumlah tamu: ${$('rCount').value}\nUcapan: ${msg || '-'}`;
  addWish(name, msg);
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  e.target.reset();
});

// Reveal saat scroll
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('show'); io.unobserve(x.target); } }), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Debu emas melayang
const cv = $('dust'), cx = cv.getContext('2d');
let W, H, P = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener('resize', size); size();
const mk = (x, y, v) => ({ x, y, r: Math.random() * 2 + .6, vx: (Math.random() - .5) * (v || .3), vy: -(Math.random() * .4 + .15) * (v ? v * 3 : 1), a: Math.random() * .6 + .2, life: v ? 90 : 1e9 });
if (!reduce) for (let i = 0; i < 45; i++) P.push(mk(Math.random() * W, Math.random() * H));
function burst() { if (reduce) return; for (let i = 0; i < 70; i++) P.push(mk(W / 2, H / 2, 4)); }
(function loop() {
  cx.clearRect(0, 0, W, H);
  P = P.filter(p => p.life-- > 0);
  P.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
    cx.globalAlpha = p.a * (p.life < 30 ? p.life / 30 : 1);
    cx.fillStyle = '#e8c887'; cx.shadowColor = '#f3dca4'; cx.shadowBlur = 8;
    cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
  });
  requestAnimationFrame(loop);
})();
