/* ===== KONFIGURASI & DATA (isi lama dipertahankan) ===== */
const INSTAGRAM_USERNAME = "evolutionary.class26";
const INSTAGRAM_URL = "https://instagram.com/evolutionary.class26?dlrf=eDgwdmdkcjRjcmc4";

const laki = [
  { name: "RIZKI FAUZI", kalimat: "wakeam dan pj matkul kitab kuning", foto: "1E/anggota/fauzie.png" },
  { name: "MUHAMMAD FAREL AMRULLAH", kalimat: "anggota", foto: "1E/anggota/farel.jpg" },
  { name: "MUHAMAD ABDUL HALIM", kalimat: "anggota", foto: "1E/anggota/halim.jpg" },
  { name: "EVAN AKMAL MUSTHAFA", kalimat: "waksek dan pj matkul ilmu tauhid", foto: "1E/anggota/evan.jpg" },
  { name: "MUHAMMAD GILANG RAMADAN", kalimat: "cosma", foto: "1E/anggota/gilang.jpg" },
  { name: "MUHAMMAD NABIYA MAULFI", kalimat: "anggota", foto: "1E/anggota/biya.png" },
  { name: "MUHAMAD RIZIK ROMADON", kalimat: "keamanan dan pj matkul bahasa arab", foto: "1E/anggota/rizik.jpg" },
  { name: "MUHAMAD ILHAM", kalimat: "anggota", foto: "1E/anggota/ilham.jpg" },
  { name: "NIZAR IKHWAN ABYASA", kalimat: "anggota", foto: "1E/anggota/nijar.jpg" },
  { name: "RIFQI MOCH SURYADI", kalimat: "pj matkul ilmu tauhid", foto: "1E/anggota/rifqi.jpg" },
  { name: "AHMAD MAULANA YUSUF", kalimat: "anggota", foto: "1E/anggota/ahmad-maulana.jpg" },
  { name: "NUR KHOLIS", kalimat: "pj matkul bahasa arab", foto: "1E/anggota/kholis.jpg" },
  { name: "MUHAMMAD REVAN NURDIANSYAH", kalimat: "pj matkul kitab kuning", foto: "1E/anggota/revan.jpg" }
];
const perempuan = [
  { name: "RIKA JULIA", kalimat: "anggota", foto: "1E/anggota/rika.jpg" },
  { name: "MELA SAFIRA", kalimat: "pj matkul cyber culture", foto: "1E/anggota/mela.jpg" },
  { name: "DESI RATNA ANJANI", kalimat: "pj matkul pptq", foto: "1E/anggota/desi.jpg" },
  { name: "ROZIQOH", kalimat: "pj mk spik", foto: "1E/anggota/roziqoh.jpg" },
  { name: "ELSA EVILIA", kalimat: "pj matkul bahasa indonesia", foto: "1E/anggota/elsa.jpg" },
  { name: "ZAHRA FAUZIAH", kalimat: "pj matkul tahsin dan tahfidz", foto: "1E/anggota/zahra.jpg" },
  { name: "NAELUN NAJWA", kalimat: "anggota", foto: "1E/anggota/nailun.jpg" },
  { name: "NURUL AZKIYAH", kalimat: "anggota", foto: "1E/anggota/kia.jpg" },
  { name: "SHUFI NASYEETHA CHALEEZA", kalimat: "sekretaris", foto: "1E/anggota/sufi.jpg" },
  { name: "DIVA NUR AFIANI", kalimat: "bendahara dan matkul al-quran dan hadist", foto: "1E/anggota/diva.jpg" },
  { name: "RENI MARDIYAH", kalimat: "pj matkul cyber culture", foto: "1E/anggota/reni.jpg" },
  { name: "MUTOHAROH NOVIYANI", kalimat: "wakben dan matkul al-quran dan hadist", foto: "1E/anggota/novi.jpg" },
  { name: "MAIDINA HUSNATUN NISA", kalimat: "wakosma dan pj matkul spik", foto: "1E/anggota/mai.jpg" },
  { name: "SILVYANA NURDIN", kalimat: "pj matkul cirebon studies", foto: "1E/anggota/silvyana.jpg" },
  { name: "ZILAN QISMATUL AWALIYAH", kalimat: "pj matkul cirebon studies", foto: "1E/anggota/zilan.jpg" },
  { name: "SELLY NURMALASARI", kalimat: "pj matkul pendidikan kewarganegaraan", foto: "1E/anggota/selly.jpg" },
  { name: "NINDA HALIMATUSSA'ADAH", kalimat: "pj matkul pptq", foto: "1E/anggota/ninda.jpg" },
  { name: "ZAHROTUSYITA", kalimat: "anggota", foto: "1E/anggota/sita.jpg" },
  { name: "BILQIS ZAHRATUSYIFA", kalimat: "pj matkul pendidikan kewarganegaraan", foto: "1E/anggota/bilqis.jpg" },
  { name: "ISTI KHOIRUNNISA", kalimat: "pj matkul bahasa indonesia", foto: "1E/anggota/isti.jpg" },
  { name: "ITA NURAENI", kalimat: "pj matkul tahsin dan tahfidz", foto: "1E/anggota/itaa.jpg" },
  { name: "ZAZKIYAH NISHFA ASTILA", kalimat: "anggota", foto: "1E/anggota/nis.jpg" }
];
const members = [...laki.map(m => ({ ...m, gender: "L" })), ...perempuan.map(m => ({ ...m, gender: "P" }))];

const gallery = ["IMG-20261008-WA0169", "IMG-20261008-WA0120", "IMG-20261008-WA0125", "IMG-20261008-WA0118", "IMG-20261008-WA0197",
  "IMG-20261008-WA0129", "IMG-20261008-WA0143", "IMG-20261008-WA0114", "IMG-20261008-WA0202", "IMG-20260924-WA0104"]
  .map(f => ({ src: `foto/${f}.jpg`, caption: "Fotbar" }));

const struktur = [
  [{ role: "Cosma", name: "MUHAMMAD GILANG RAMADAN", c: "#2466B5" }, { role: "Wacosma", name: "MAIDINA HUSNATUN NISA", c: "#8CB8ED" }],
  [{ role: "Sekre", name: "SHUFI NASYEETHA CHALEEZA", c: "#2F8F9D" }, { role: "Waksek", name: "EVAN AKMAL MUSTHAFA", c: "#58B8C4" }],
  [{ role: "Bendahara", name: "DIVA NUR AFIANI", c: "#D7B96D" }, { role: "Wakben", name: "MUTOHAROH NOVIYANI", c: "#ECD592" }],
  [{ role: "Keamanan", name: "MUHAMAD RIZIK ROMADON", c: "#5B6EE1" }, { role: "Wakeamanan", name: "RIZKI FAUZI", c: "#8EA0F0" }]
];
const roleInfo = {
  Cosma: ["Ketua Kelas", ["Memimpin dan mewakili kelas", "Menjadi penghubung dengan dosen dan pihak kampus", "Memimpin musyawarah dan mengambil keputusan bersama"]],
  Wacosma: ["Wakil Ketua Kelas", ["Membantu dan menggantikan Cosma saat berhalangan", "Mengoordinasi kegiatan dan acara kelas", "Memastikan kerja pengurus berjalan kompak"]],
  Sekre: ["Sekretaris", ["Mencatat hasil rapat dan pengumuman kelas", "Mengelola data, arsip, dan surat-menyurat", "Mendata kehadiran dan jadwal kelas"]],
  Waksek: ["Wakil Sekretaris", ["Membantu tugas administrasi sekretaris", "Menggantikan sekretaris saat berhalangan", "Ikut merapikan dokumen dan arsip kelas"]],
  Bendahara: ["Bendahara", ["Mengelola uang kas kelas", "Mencatat pemasukan dan pengeluaran", "Melaporkan keuangan kelas secara berkala"]],
  Wakben: ["Wakil Bendahara", ["Membantu penagihan dan pencatatan kas", "Menggantikan bendahara saat berhalangan", "Ikut menjaga transparansi keuangan kelas"]],
  Keamanan: ["Keamanan Kelas", ["Menjaga ketertiban dan keamanan kelas", "Mengingatkan teman soal tata tertib dan barang bawaan", "Mengoordinasi kebersihan dan kerapian ruangan"]],
  Wakeamanan: ["Wakil Keamanan", ["Membantu tugas keamanan dan ketertiban", "Menggantikan keamanan saat berhalangan", "Ikut menjaga kenyamanan ruang kelas"]]
};

/* ===== UTIL ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const page = document.body.dataset.page;
const hasG = typeof gsap !== "undefined";
if (hasG && typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
if (hasG && !reduce) document.documentElement.classList.add("js-gsap");
const fotoOf = nm => (members.find(m => m.name === nm) || {}).foto;
const avIcon = () => { const n = document.createElementNS("http://www.w3.org/2000/svg", "svg"); n.setAttribute("class", "usr"); n.setAttribute("viewBox", "0 0 24 24"); n.innerHTML = '<circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c.6-4.6 4.2-7 8.5-7s7.9 2.4 8.5 7z"/>'; return n; };
/* Buang pinggiran kosong (putih/hitam/transparan) dari foto anggota, lalu potong persegi */
function trimFoto(img) {
  if (img.dataset.trim) return;
  img.dataset.trim = "1";
  try {
    const k = Math.min(1, 600 / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k);
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const cx = cv.getContext("2d"); cx.drawImage(img, 0, 0, w, h);
    const d = cx.getImageData(0, 0, w, h).data;
    const blank = i => d[i + 3] < 20 || Math.min(d[i], d[i + 1], d[i + 2]) > 240 || Math.max(d[i], d[i + 1], d[i + 2]) < 15;
    const empty = (n, at) => { let c = 0; for (let j = 0; j < n; j++) if (blank(at(j) * 4)) c++; return c / n > .97; };
    const row = y => empty(w, x => y * w + x), col = x => empty(h, y => y * w + x);
    let t = 0, b = h - 1, l = 0, r = w - 1;
    while (t < b && row(t)) t++;
    while (b > t && row(b)) b--;
    while (l < r && col(l)) l++;
    while (r > l && col(r)) r--;
    if (t + l + (h - 1 - b) + (w - 1 - r) < 4) return; // tidak ada sisa kosong
    const bw = r - l + 1, bh = b - t + 1, side = Math.min(bw, bh);
    if (side < 40) return;
    const out = document.createElement("canvas"); out.width = out.height = side;
    out.getContext("2d").drawImage(cv, l + (bw - side) / 2, t + (bh - side) * .2, side, side, 0, 0, side, side);
    img.src = out.toDataURL("image/png");
  } catch (e) { /* dibuka lewat file:// -> canvas diblokir, foto tampil apa adanya */ }
}
const avHTML = (src, alt) => src ? `<img src="${src}" alt="${alt}" loading="lazy" onload="trimFoto(this)" onerror="this.replaceWith(avIcon())">` : `<svg class="usr" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c.6-4.6 4.2-7 8.5-7s7.9 2.4 8.5 7z"/></svg>`;
const gl = g => g === "L" ? "Laki-laki" : "Perempuan";
const igLink = INSTAGRAM_URL || (INSTAGRAM_USERNAME ? "https://instagram.com/" + INSTAGRAM_USERNAME : "https://www.instagram.com/");
const icon = n => `<i data-lucide="${n}"></i>`;

/* ===== KOMPONEN BERSAMA: navbar, footer, latar ===== */
const links = [["index.html", "home", "Home"], ["about.html", "about", "About"], ["organization.html", "org", "Organization"], ["members.html", "members", "Members"], ["gallery.html", "gallery", "Gallery"], ["media.html", "media", "Media"]];
const navIcons = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  org: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
  members: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.5-4 3-6 6-6s5.5 2 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14c2.8.2 4.3 2 4.5 5"/>',
  gallery: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.7"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  media: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r=".8"/>'
};
document.body.insertAdjacentHTML("afterbegin", `<div id="bg"></div><canvas id="fx"></canvas><div id="sprog"></div>`);
$("#nav").innerHTML = `<a href="index.html" class="brand"><img src="logo.png" alt="Logo Evolutionary Class 26"><span>Evolutionary <small>Class 26 · PAI</small></span></a>
<button id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
<nav id="menu" aria-label="Navigasi utama">${links.map((l, i) => `<a href="${l[0]}" style="--i:${i}"${l[1] === page ? ' class="act" aria-current="page"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true">${navIcons[l[1]]}</svg><span>${l[2]}</span></a>`).join("")}</nav><i id="navdim" aria-hidden="true"></i>`;
$("#foot").innerHTML = `<img src="logo.png" alt="Logo"><h3>EVOLUTIONARY CLASS 26 · PAI</h3><p class="ar">رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً</p><p>Bersama dalam ilmu, bersatu dalam ukhuwah.</p>
<nav>${links.map(l => `<a href="${l[0]}">${l[2]}</a>`).join("")}<a id="share" href="#">Bagikan</a><a href="${igLink}" target="_blank" rel="noopener">Instagram</a></nav><small>© ${new Date().getFullYear()} Kelas 1E.</small>`;
document.body.insertAdjacentHTML("beforeend", `<div id="toast" role="status"></div>`);

const burger = $("#burger"), menu = $("#menu");
const setMenu = o => { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); $("#nav").classList.toggle("menu-open", o); lockScroll(o); };
burger.onclick = () => setMenu(!menu.classList.contains("open"));
$("#navdim").onclick = () => setMenu(false);
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false); });
addEventListener("resize", () => { if (innerWidth > 860 && menu.classList.contains("open")) setMenu(false); });
const nav = $("#nav");
const toast = $("#toast");
const say = t => { toast.textContent = t; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2200); };
$("#share").addEventListener("click", async e => {
  e.preventDefault();
  const d = { title: document.title, text: "Evolutionary Class 26 · PAI", url: location.href.split("#")[0] };
  try { if (navigator.share) { await navigator.share(d); return; } await navigator.clipboard.writeText(d.url); say("Link disalin ✦"); } catch { say("Salin link dari address bar ya"); }
});

/* ===== SMOOTH SCROLL (Lenis) + progress ===== */
let lenis = null;
if (typeof Lenis !== "undefined" && !reduce) {
  lenis = new Lenis({ lerp: .1 });
  if (hasG && typeof ScrollTrigger !== "undefined") { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const r = t => { lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); }
}
const lockScroll = on => { document.body.classList.toggle("locked", on); if (lenis) on ? lenis.stop() : lenis.start(); };
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#sprog").style.width = (max > 0 ? scrollY / max * 100 : 0) + "%";
  nav.classList.toggle("stuck", scrollY > 24);
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ===== PARTIKEL (biru & emas, ringan) ===== */
(function particles() {
  const cv = $("#fx"), c = cv.getContext("2d"); let w, h, ps = [];
  const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
  size(); addEventListener("resize", size);
  const N = innerWidth < 700 ? 16 : 55;
  for (let i = 0; i < N; i++) ps.push({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 1.8, v: .1 + Math.random() * .35, d: Math.random() * 6, g: Math.random() < .35 });
  let on = true; document.addEventListener("visibilitychange", () => { on = !document.hidden; if (on) draw(); });
  function draw() {
    if (!on) return; c.clearRect(0, 0, w, h);
    ps.forEach(p => {
      p.y -= p.v; p.d += .01; p.x += Math.sin(p.d) * .25; if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fillStyle = p.g ? "rgba(215,185,109,.7)" : "rgba(140,184,237,.55)"; c.shadowBlur = 8; c.shadowColor = p.g ? "#D7B96D" : "#2466B5"; c.fill();
    });
    if (!reduce) requestAnimationFrame(draw);
  }
  draw();
})();

/* ===== TRANSISI HALAMAN ===== */
const curtain = $("#curtain");
function revealPage() { requestAnimationFrame(() => curtain.classList.add("off")); }
addEventListener("pageshow", e => { if (e.persisted) { curtain.classList.add("off"); } });
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]"); if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || u.pathname === location.pathname || !/\.html$|\/$/.test(u.pathname)) return;
  e.preventDefault(); curtain.classList.remove("off"); curtain.classList.add("on");
  setTimeout(() => location.href = a.href, reduce ? 0 : 520);
});

/* ===== INTERAKSI UMUM: ripple, magnet, tilt, klik bintang ===== */
document.addEventListener("pointerdown", e => {
  const b = e.target.closest(".btn"); if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), i = document.createElement("span");
  i.className = "rip"; i.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(i); setTimeout(() => i.remove(), 650);
});
document.addEventListener("pointermove", e => {
  if (reduce || e.pointerType !== "mouse") return;
  const c = e.target.closest("[data-tilt]"); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg");
  c.style.setProperty("--rx", -((e.clientY - r.top) / r.height - .5) * 8 + "deg");
});
document.addEventListener("pointerout", e => { const c = e.target.closest("[data-tilt]"); if (c) { c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); } });
document.addEventListener("click", e => {
  if (reduce) return;
  for (let i = 0; i < 6; i++) {
    const s = document.createElement("b"), a = i / 6 * 6.283 + Math.random() * .6, d = 28 + Math.random() * 30;
    s.className = "burst"; s.textContent = "✦"; s.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;font-size:${10 + Math.random() * 8}px`;
    document.body.appendChild(s); setTimeout(() => s.remove(), 760);
  }
});

/* ===== REVEAL ===== */
function reveals(root = document) {
  const els = [...root.querySelectorAll("[data-rv]")];
  if (!hasG || reduce || typeof ScrollTrigger === "undefined") { els.forEach(e => e.style.opacity = 1); return; }
  ScrollTrigger.batch(els, {
    start: "top 90%", once: true,
    onEnter: b => gsap.fromTo(b, { opacity: 0, y: 36, scale: .98 }, { opacity: 1, y: 0, scale: 1, duration: .9, ease: "power3.out", stagger: .08, overwrite: true })
  });
}
function parallax() {
  if (!hasG || reduce || typeof ScrollTrigger === "undefined") return;
  $$("[data-px]").forEach(el => gsap.to(el, { yPercent: +el.dataset.px, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
}
function counters() {
  $$("[data-n]").forEach(el => {
    const n = +el.dataset.n; if (reduce) { el.textContent = n; return; }
    const o = { v: 0 }; const run = () => gsap ? gsap.to(o, { v: n, duration: 1.6, ease: "power2.out", onUpdate: () => el.textContent = Math.round(o.v) }) : 0;
    hasG ? run() : el.textContent = n;
  });
}
function heroIn() {
  if (!hasG || reduce) { $$("#home-hero .ln span").forEach(s => s.style.transform = "none"); return; }
  const t = gsap.timeline({ defaults: { ease: "power3.out" } });
  t.from(".hlogo", { scale: .6, opacity: 0, duration: 1.1 })
    .from(".hero .ar", { opacity: 0, y: 16, duration: .8 }, "-=.6")
    .from(".hero h1 .ln span", { yPercent: 110, duration: 1, stagger: .12 }, "-=.5")
    .from(".hero h2", { opacity: 0, letterSpacing: ".5em", duration: 1.1 }, "-=.6")
    .from(".slogan,.ctas", { opacity: 0, y: 20, duration: .8, stagger: .12 }, "-=.6")
    .from(".stat", { opacity: 0, y: 24, scale: .92, duration: .7, stagger: .1 }, "-=.4");
  counters();
}

/* ===== ORNAMEN GEOMETRIS (dipakai intro & dekorasi section) ===== */
const P = (r, a) => [(r * Math.cos(a)).toFixed(2), (r * Math.sin(a)).toFixed(2)].join(",");
const poly = (r, idx) => `<polygon pathLength="1" points="${idx.map(i => P(r, i * Math.PI / 4 - Math.PI / 2)).join(" ")}"/>`;
function ornLayers() {
  let rays = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; rays += `<path pathLength="1" d="M${P(32, a)}L${P(62, a)}"/>`; }
  let pet = ""; for (let i = 0; i < 8; i++) { const [x, y] = P(30, i * Math.PI / 4).split(","); pet += `<circle pathLength="1" cx="${x}" cy="${y}" r="14"/>`; }
  return `<g class="ol o1"><circle pathLength="1" r="97"/><circle pathLength="1" r="91"/><circle pathLength="1" r="84"/></g>
<g class="ol o2">${poly(76, [0, 3, 6, 1, 4, 7, 2, 5])}${poly(68, [0, 2, 4, 6])}${poly(68, [1, 3, 5, 7])}</g>
<g class="ol o3"><circle pathLength="1" r="58"/><circle pathLength="1" r="40"/>${rays}</g>
<g class="ol o4">${pet}<circle pathLength="1" r="8"/></g>`;
}
const ornSvg = cls => `<svg class="${cls}" viewBox="-100 -100 200 200" aria-hidden="true">${ornLayers()}</svg>`;

/* ===== INTRO: ROYAL BLUE — EPIC CINEMATIC REVEAL (Home, sekali per sesi) ===== */
function buildIntro() {
  const mob = innerWidth < 700;
  const el = document.createElement("div"); el.id = "intro";
  el.innerHTML = `<div class="ibg"></div><div class="ilight"></div><div class="ibeam"></div>${ornSvg("iorn")}<canvas id="icv"></canvas><div class="iflare"></div><div class="iflood"></div>
<button id="skip">Skip Intro</button>
<div class="box"><div class="lw"><img class="il" src="logo.png" alt="Logo Evolutionary Class 26 · PAI"><i class="ring"></i><span class="lsweep"><b></b></span></div>
<h1 aria-label="Evolutionary">${[..."EVOLUTIONARY"].map(ch => `<span class="c">${ch}</span>`).join("")}</h1><h2>CLASS 26 · PAI</h2>
<p class="itag">Menuntut ilmu dengan adab, tumbuh bersama dalam ukhuwah.</p><button id="enter" class="btn gold">ENTER EXPERIENCE</button></div>`;
  document.body.prepend(el); lockScroll(true);

  /* kanvas: debu cahaya, partikel orbit emas, gelombang energi */
  const cv = $("#icv"), c = cv.getContext("2d"); let w, h, raf = 0, run = true;
  const rs = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; }; rs(); addEventListener("resize", rs);
  const S = { fade: 0, orb: 0, wave: -1 };
  const dust = Array.from({ length: mob ? 36 : 80 }, () => ({ x: Math.random(), y: Math.random(), r: .5 + Math.random() * 1.6, ph: Math.random() * 6.28, sp: .4 + Math.random() * .9, vy: .00004 + Math.random() * .00018, g: Math.random() < .4 }));
  const NO = mob ? 10 : 22, orb = Array.from({ length: NO }, (_, i) => ({ a: i / NO * 6.283, k: .8 + Math.random() * .45, sp: .22 + Math.random() * .35, r: 1 + Math.random() * 1.6 }));
  const loop = t => {
    if (!run) return; const s = t / 1000; c.clearRect(0, 0, w, h);
    dust.forEach(p => { p.y -= p.vy * 16; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); } c.globalAlpha = S.fade * (.25 + .75 * (.5 + .5 * Math.sin(s * p.sp + p.ph))); c.fillStyle = p.g ? "#D7B96D" : "#8CB8ED"; c.beginPath(); c.arc(p.x * w, p.y * h, p.r, 0, 6.283); c.fill(); });
    if (S.orb > 0) { const R = Math.min(w, h) * .3; c.fillStyle = "#D7B96D"; orb.forEach(o => { const a = o.a + s * o.sp; c.globalAlpha = S.orb * .85; c.beginPath(); c.arc(w / 2 + Math.cos(a) * R * o.k, h / 2 + Math.sin(a) * R * o.k * .78, o.r, 0, 6.283); c.fill(); }); }
    if (S.wave >= 0 && S.wave < 1.3) { const rad = S.wave * Math.hypot(w, h) * .5, al = Math.max(0, 1 - S.wave / 1.3); c.lineWidth = 2; c.strokeStyle = `rgba(140,184,237,${al * .55})`; c.globalAlpha = 1; c.beginPath(); c.arc(w / 2, h / 2, rad, 0, 6.283); c.stroke(); c.strokeStyle = `rgba(215,185,109,${al * .4})`; c.beginPath(); c.arc(w / 2, h / 2, rad * .82, 0, 6.283); c.stroke(); }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  let tl = null, closed = false;
  const finish = () => { run = false; cancelAnimationFrame(raf); removeEventListener("resize", rs); tl && tl.kill(); hasG && gsap.killTweensOf("#intro *"); el.remove(); };
  if (hasG) {
    gsap.set(".ol", { svgOrigin: "0 0" });
    tl = gsap.timeline({ defaults: { ease: "power2.out" } });
    /* Scene 1 — The Awakening */
    tl.fromTo(".ilight", { opacity: 0, scale: .25 }, { opacity: 1, scale: 1, duration: 2.2 }, 0)
      .to(S, { fade: 1, duration: 1.6, ease: "none" }, .3)
    /* Scene 2 — Geometric Formation */
      .fromTo(".o1", { opacity: 0, x: -70, y: 0 }, { opacity: 1, x: 0, duration: 2 }, 1.2)
      .fromTo(".o2", { opacity: 0, x: 70, y: -50 }, { opacity: 1, x: 0, y: 0, duration: 2 }, 1.5)
      .fromTo(".o3", { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 2 }, 1.8)
      .fromTo(".o4", { opacity: 0, scale: .2 }, { opacity: 1, scale: 1, duration: 2 }, 2.1)
      .to(".ol *", { strokeDashoffset: 0, duration: 2.4, stagger: .03, ease: "power1.inOut" }, 1.3)
      .set(".ol *", { strokeDasharray: "none" }, 3.9)
      .to(".o2", { rotation: 360, duration: 120, ease: "none", repeat: -1 }, 1.5)
      .to(".o3", { rotation: -360, duration: 140, ease: "none", repeat: -1 }, 1.8)
      .to(".o4", { rotation: 360, duration: 90, ease: "none", repeat: -1 }, 2.1)
    /* Scene 3 — Energy & Light */
      .fromTo(".ibeam", { opacity: 0, scaleY: .2 }, { opacity: 1, scaleY: 1, duration: 1.4 }, 3.2)
      .to(".ibeam", { opacity: .45, duration: 2 }, 4.7)
      .to(S, { orb: 1, duration: 1.5, ease: "none" }, 3.4)
      .fromTo(S, { wave: 0 }, { wave: 1.3, duration: 2.6, ease: "power1.out" }, 3.6)
      .fromTo(".iflare", { opacity: 0, x: -220 }, { opacity: .8, x: 0, duration: 1.4 }, 3.7)
      .to(".iflare", { opacity: .25, duration: 2 }, 5.1)
    /* Scene 4 — Logo Reveal */
      .fromTo(".lw", { opacity: 0, scale: .5 }, { opacity: 1, scale: 1, duration: 1.4, ease: "power3.out" }, 4.6)
      .fromTo(".ring", { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 1.2 }, 4.9)
      .fromTo(".lsweep b", { xPercent: 0 }, { xPercent: 260, duration: 1.3, ease: "power1.inOut" }, 5.8)
    /* Scene 5 — Typography Reveal */
      .fromTo("#intro h1 .c", { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, duration: .9, stagger: .06 }, 6.0)
      .fromTo("#intro h1", { letterSpacing: ".55em" }, { letterSpacing: ".14em", duration: 2, ease: "power3.out" }, 6.0)
      .fromTo("#intro h2", { opacity: 0, letterSpacing: ".9em" }, { opacity: 1, letterSpacing: ".3em", duration: 1.4 }, 7.1)
    /* Scene 6 — Final Cinematic Reveal */
      .to(".ilight", { scale: 1.45, opacity: .85, duration: 2 }, 7.4)
      .fromTo(".itag", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1 }, 7.8)
      .fromTo("#enter", { opacity: 0, y: 22, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: 1 }, 8.3);
  } else { el.classList.add("static"); S.fade = S.orb = 1; }

  /* Scene 7 — Enter Transition */
  const enter = skip => {
    if (closed) return; closed = true; try { sessionStorage.setItem("e26intro", "1"); } catch { }
    const reveal = () => { lockScroll(false); heroIn(); };
    if (!hasG || skip) { if (hasG) gsap.to(el, { opacity: 0, duration: .5, onComplete: finish }); else { el.style.transition = "opacity .5s"; el.style.opacity = 0; setTimeout(finish, 520); } reveal(); return; }
    tl.pause();
    gsap.timeline({ onComplete: finish })
      .to("#enter", { scale: 1.12, boxShadow: "0 0 60px 18px rgba(215,185,109,.8)", duration: .25, yoyo: true, repeat: 1 })
      .to(".iorn", { scale: 2.4, opacity: 0, duration: 1.1, ease: "power2.in" }, .15)
      .to(".box", { opacity: 0, scale: 1.08, duration: .6 }, .25)
      .to(".ibeam,.iflare,#icv", { opacity: 0, duration: .4 }, .2)
      .to(".iflood", { opacity: 1, duration: .7, ease: "power2.in" }, .35)
      .add(reveal, 1.0)
      .to(el, { opacity: 0, duration: .8, ease: "power1.out" }, 1.05);
  };
  $("#enter").onclick = () => enter(false); $("#skip").onclick = () => enter(true);
  if (!hasG) { $("#enter").style.opacity = 1; }
}
if (page === "home") {
  let seen = false; try { seen = sessionStorage.getItem("e26intro"); } catch { }
  curtain.classList.add("off");
  if (seen || reduce) heroIn(); else buildIntro();
} else revealPage();

/* ===== HOME ===== */
if (page === "home") {
  const slogan = $(".slogan"), sl = [slogan.textContent, "Berlomba dalam kebaikan, saling menolong dalam ketakwaan.", "Bersama dalam ilmu, bersatu dalam ukhuwah.", "Kelas 1E: satu keluarga, satu semangat."]; let si = 0;
  setInterval(() => { slogan.classList.add("swap"); setTimeout(() => { si = (si + 1) % sl.length; slogan.textContent = sl[si]; slogan.classList.remove("swap"); }, 450); }, 5200);
  const hero = $(".hero");
  hero.addEventListener("pointermove", e => {
    if (reduce || e.pointerType !== "mouse" || !hasG) return;
    const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    gsap.to(".hero .glow", { x: x * 60, y: y * 40, duration: 1.2, overwrite: "auto" });
    gsap.to(".hlogo", { x: x * -14, y: y * -10, duration: 1, overwrite: "auto" });
  });
}

/* ===== ORGANIZATION ===== */
if (page === "org") {
  $("#org").innerHTML = `<div class="root" data-rv><img src="logo.png" alt="">Struktur Kelas 1E</div>` + struktur.map(row =>
    `<div class="lvl" style="--lp:1">` + row.map(n => `<div class="nd card" data-tilt data-rv tabindex="0" role="button" data-name="${n.name}" data-role="${n.role}" aria-label="${n.role}: ${n.name}" style="--c:${n.c}"><div class="oav">${avHTML(fotoOf(n.name), n.name)}</div><small>${n.role}</small><span>${n.name}</span><em class="tip" style="font-style:normal">Lihat detail jabatan</em></div>`).join("") + `</div>`).join("");
  if (hasG && !reduce && typeof ScrollTrigger !== "undefined") $$(".lvl").forEach(l => { l.style.setProperty("--lp", 0); gsap.to(l, { "--lp": 1, duration: .9, ease: "power2.out", scrollTrigger: { trigger: l, start: "top 88%", once: true } }); });
  const roles = struktur.flat(); let ri = 0, rLast = null;
  document.body.insertAdjacentHTML("beforeend", `<div id="rm" class="modal" hidden role="dialog" aria-modal="true" aria-label="Detail jabatan"><div class="mbox" id="rbox"><button id="rx" class="lbb mclose" aria-label="Tutup">✕</button><div id="rbody"></div><div class="mnav"><button id="rp" class="lbb" aria-label="Jabatan sebelumnya">‹</button><button id="rn" class="lbb" aria-label="Jabatan berikutnya">›</button></div></div></div>`);
  const rm = $("#rm");
  const showRole = (i, d = 0) => {
    ri = (i + roles.length) % roles.length; const r = roles[ri], info = roleInfo[r.role] || [r.role, []];
    const pair = (struktur.find(row => row.includes(r)) || []).find(x => x !== r);
    $("#rbox").style.setProperty("--c", r.c);
    $("#rbody").innerHTML = `<div class="mav">${avHTML(fotoOf(r.name), r.name)}</div><p class="rkick">${r.role}</p><h3>${info[0]}</h3><p class="rname">${r.name}</p><ul class="rtask">${info[1].map(t => `<li>${t}</li>`).join("")}</ul>${pair ? `<p class="rpair">Berpasangan dengan <b>${pair.role}</b>: ${pair.name}</p>` : ""}`;
    if (d && !reduce) $("#rbody").animate([{ opacity: 0, transform: `translateY(${d * 30}px)` }, { opacity: 1, transform: "none" }], { duration: 380, easing: "ease-out" });
  };
  const openRole = i => { rLast = document.activeElement; rm.hidden = false; lockScroll(true); showRole(i); requestAnimationFrame(() => rm.classList.add("open")); $("#rx").focus({ preventScroll: true }); };
  const closeRole = () => { rm.classList.remove("open"); setTimeout(() => { rm.hidden = true; lockScroll(false); rLast && rLast.focus({ preventScroll: true }); }, reduce ? 0 : 350); };
  const idx = n => roles.findIndex(r => r.role === n.dataset.role && r.name === n.dataset.name);
  $("#org").addEventListener("click", e => { const n = e.target.closest(".nd"); if (n) openRole(idx(n)); });
  $("#org").addEventListener("keydown", e => { if (e.key === "Enter") { const n = e.target.closest(".nd"); if (n) openRole(idx(n)); } });
  $("#rx").onclick = closeRole; $("#rp").onclick = () => showRole(ri - 1, -1); $("#rn").onclick = () => showRole(ri + 1, 1);
  rm.addEventListener("click", e => { if (e.target === rm) closeRole(); });
  document.addEventListener("keydown", e => { if (rm.hidden) return; if (e.key === "Escape") closeRole(); else if (e.key === "ArrowRight") showRole(ri + 1, 1); else if (e.key === "ArrowLeft") showRole(ri - 1, -1); });
}

/* ===== MEMBERS ===== */
if (page === "members") {
  let fG = "all", sortAZ = false;
  const render = () => {
    const q = $("#q").value.trim().toLowerCase();
    const list = members.map((m, i) => ({ ...m, no: i + 1, core: m.kalimat.trim().toLowerCase() !== "anggota" }))
      .filter(m => (fG === "all" || m.gender === fG || (fG === "core" && m.core)) && (!q || m.name.toLowerCase().includes(q)))
      .sort((a, b) => sortAZ ? a.name.localeCompare(b.name) : a.no - b.no);
    $("#cards").innerHTML = list.map(m => `<article class="mc card${m.core ? " core" : ""}" data-tilt tabindex="0" data-no="${m.no}"><span class="no">${String(m.no).padStart(2, "0")}</span><div class="av">${avHTML(m.foto, m.name)}</div><h3>${m.name}</h3><p class="nim">${m.kalimat}</p><div class="tags"><span class="tag ${m.gender}">${gl(m.gender)}</span></div></article>`).join("");
    $("#count").textContent = `Menampilkan ${list.length} dari ${members.length} mahasiswa`; $("#empty").hidden = list.length > 0;
    if (hasG && !reduce) gsap.from("#cards .mc", { opacity: 0, y: 24, duration: .55, stagger: { each: .025, amount: .5 }, ease: "power2.out", clearProps: "opacity,transform" });
  };
  $("#q").addEventListener("input", render);
  $("#filter").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; fG = b.dataset.f; $$("#filter button").forEach(x => x.classList.toggle("on", x === b)); render(); });
  $("#sort").onclick = e => { sortAZ = !sortAZ; e.currentTarget.classList.toggle("on", sortAZ); e.currentTarget.setAttribute("aria-pressed", sortAZ); render(); };
  render();
  document.body.insertAdjacentHTML("beforeend", `<div id="mm" class="modal" hidden role="dialog" aria-modal="true" aria-label="Profil anggota"><div class="mbox"><button id="mx" class="lbb mclose" aria-label="Tutup">✕</button><div id="mbody"></div><div class="mnav"><button id="mp" class="lbb" aria-label="Sebelumnya">‹</button><button id="mn" class="lbb" aria-label="Berikutnya">›</button></div></div></div>`);
  const mm = $("#mm"); let mi = 0, mLast = null;
  const showM = (i, d = 0) => {
    mi = (i + members.length) % members.length; const m = members[mi], role = m.kalimat.toLowerCase() !== "anggota";
    $("#mm .mbox").style.setProperty("--c", m.gender === "L" ? "#2466B5" : "#D7B96D");
    $("#mbody").innerHTML = `<div class="mav">${avHTML(m.foto, m.name)}</div><h3>${m.name}</h3><p class="mrole${role ? " core" : ""}">${m.kalimat || "Anggota"}</p><div class="tags"><span class="tag ${m.gender}">${gl(m.gender)}</span><span class="tag">Kelas 1E · No. ${String(mi + 1).padStart(2, "0")}</span></div>`;
    if (d && !reduce) $("#mbody").animate([{ opacity: 0, transform: `translateX(${d * 40}px)` }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" });
  };
  const openM = i => { mLast = document.activeElement; mm.hidden = false; lockScroll(true); showM(i); requestAnimationFrame(() => mm.classList.add("open")); $("#mx").focus({ preventScroll: true }); };
  const closeM = () => { mm.classList.remove("open"); setTimeout(() => { mm.hidden = true; lockScroll(false); mLast && mLast.focus({ preventScroll: true }); }, reduce ? 0 : 350); };
  const pick = e => { const c = e.target.closest(".mc"); if (c) openM(+c.dataset.no - 1); };
  $("#cards").addEventListener("click", pick); $("#cards").addEventListener("keydown", e => { if (e.key === "Enter") pick(e); });
  $("#mx").onclick = closeM; $("#mp").onclick = () => showM(mi - 1, -1); $("#mn").onclick = () => showM(mi + 1, 1);
  mm.addEventListener("click", e => { if (e.target === mm) closeM(); });
  document.addEventListener("keydown", e => { if (mm.hidden) return; if (e.key === "Escape") closeM(); else if (e.key === "ArrowRight") showM(mi + 1, 1); else if (e.key === "ArrowLeft") showM(mi - 1, -1); });
}

/* ===== MEDIA ===== */
if (page === "media") { $("#igUser").textContent = "@" + INSTAGRAM_USERNAME; $("#igBtn").href = igLink; }

/* ===== GALLERY + LIGHTBOX ===== */
if (page === "gallery") {
  const ratios = ["4/3", "3/4", "1/1", "3/4", "4/3"];
  $("#grid").innerHTML = gallery.map((g, i) => `<figure class="gi" data-rv tabindex="0" role="button" aria-label="Buka foto ${i + 1}: ${g.caption}" data-i="${i}" style="--ar:${ratios[i % 5]}"><img src="${g.src}" alt="${g.caption}" loading="lazy" onerror="this.parentElement.classList.add('fail')"><figcaption>${g.caption}</figcaption></figure>`).join("");
  document.body.insertAdjacentHTML("beforeend", `<div id="lb" hidden role="dialog" aria-modal="true" aria-label="Penampil foto galeri"><div id="lbbg"></div><div id="lbbar"><i></i></div>
<div id="lbtop"><span id="lbcount">1 / 1</span><div class="lbtools"><button id="lbplay" class="lbb" aria-label="Putar otomatis" title="Putar otomatis (Spasi)">▶</button><button id="lbzoom" class="lbb" aria-label="Perbesar" title="Perbesar">⤢</button><button id="lbx" class="lbb" aria-label="Tutup" title="Tutup (Esc)">✕</button></div></div>
<button id="lbprev" class="lbb lbn prev" aria-label="Foto sebelumnya">‹</button><button id="lbnext" class="lbb lbn next" aria-label="Foto berikutnya">›</button>
<figure id="lbstage"><div id="lbimg"></div><figcaption id="lbcap"></figcaption></figure><div id="lbthumbs" aria-label="Daftar foto"></div></div>`);
  const lb = $("#lb"), lbimg = $("#lbimg"), lbcap = $("#lbcap"), lbbg = $("#lbbg"), lbcount = $("#lbcount"), lbthumbs = $("#lbthumbs"), playBtn = $("#lbplay"), zoomBtn = $("#lbzoom"), bar = $("#lbbar i");
  let cur = 0, isOpen = false, playing = false, zoomed = false, timer = null, closeTimer = null, lastFocus = null, lastSwipe = 0;
  lbthumbs.innerHTML = gallery.map((g, i) => `<button class="tb" data-i="${i}" aria-label="Foto ${i + 1}"><img src="${g.src}" alt="" loading="lazy" draggable="false" onerror="this.remove()"></button>`).join("");
  const gridItem = i => $(`#grid figure[data-i="${i}"]`);
  const schedule = () => { clearTimeout(timer); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = ""; if (playing && !zoomed && isOpen) timer = setTimeout(() => go(1), 3500); };
  const startPlay = () => { playing = true; lb.classList.add("playing"); playBtn.textContent = "❚❚"; playBtn.setAttribute("aria-label", "Jeda"); schedule(); };
  const stopPlay = () => { playing = false; lb.classList.remove("playing"); clearTimeout(timer); playBtn.textContent = "▶"; playBtn.setAttribute("aria-label", "Putar otomatis"); };
  const setZoom = on => { zoomed = on; lbimg.classList.toggle("zoomed", on); zoomBtn.setAttribute("aria-label", on ? "Perkecil" : "Perbesar"); const im = lbimg.querySelector("img"); if (im && !on) im.style.transformOrigin = ""; if (on) clearTimeout(timer); else if (isOpen) schedule(); };
  const panTo = e => { const im = lbimg.querySelector("img"); if (!im) return; const r = lbimg.getBoundingClientRect(); im.style.transformOrigin = `${Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100))}% ${Math.min(100, Math.max(0, (e.clientY - r.top) / r.height * 100))}%`; };
  function show(i, dir = 0) {
    const n = gallery.length; cur = (i + n) % n; const g = gallery[cur]; setZoom(false);
    lbimg.innerHTML = `<img src="${g.src}" alt="${g.caption}" draggable="false">`; lbbg.style.backgroundImage = `url("${g.src}")`;
    lbcap.textContent = g.caption; lbcount.textContent = `${cur + 1} / ${n}`;
    $$("#lbthumbs .tb").forEach((t, k) => { t.classList.toggle("on", k === cur); if (k === cur) lbthumbs.scrollTo({ left: t.offsetLeft - lbthumbs.clientWidth / 2 + t.offsetWidth / 2, behavior: reduce || !dir ? "auto" : "smooth" }); });
    if (dir && !reduce) lbimg.animate([{ opacity: 0, transform: `translateX(${dir * 80}px) scale(.92)` }, { opacity: 1, transform: "none" }], { duration: 450, easing: "cubic-bezier(.2,.8,.3,1)" });
    schedule();
  }
  const go = d => show(cur + d, d);
  const fly = (i, out) => {
    const f = gridItem(i); if (!f || reduce) return; const a = f.getBoundingClientRect(), b = lbimg.getBoundingClientRect(); if (!b.width) return;
    const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2), sc = Math.min(a.width / b.width, a.height / b.height) || .3;
    const k = [{ transform: `translate(${dx}px,${dy}px) scale(${sc})`, opacity: .3 }, { transform: "none", opacity: 1 }];
    lbimg.animate(out ? k.reverse() : k, { duration: out ? 380 : 560, easing: "cubic-bezier(.2,.85,.25,1)", fill: out ? "forwards" : "none" });
  };
  function openLb(i) {
    clearTimeout(closeTimer); lastFocus = document.activeElement; isOpen = true; lb.hidden = false; lockScroll(true); show(i, 0);
    requestAnimationFrame(() => { lb.classList.add("open"); const im = lbimg.querySelector("img"); im && !im.complete ? im.addEventListener("load", () => fly(i), { once: true }) : fly(i); });
    $("#lbx").focus({ preventScroll: true });
  }
  function closeLb() {
    if (!isOpen) return; isOpen = false; stopPlay(); setZoom(false); lb.classList.remove("open");
    const f = gridItem(cur); if (f) { const a = f.getBoundingClientRect(); if (a.bottom > 0 && a.top < innerHeight) fly(cur, true); }
    closeTimer = setTimeout(() => { lb.hidden = true; lockScroll(false); lbimg.getAnimations().forEach(a => a.cancel()); lastFocus && lastFocus.focus({ preventScroll: true }); }, reduce ? 0 : 420);
  }
  $("#grid").addEventListener("click", e => { const f = e.target.closest("figure"); if (f) openLb(+f.dataset.i); });
  $("#grid").addEventListener("keydown", e => { if (e.key !== "Enter" && e.key !== " ") return; const f = e.target.closest("figure"); if (f) { e.preventDefault(); openLb(+f.dataset.i); } });
  $("#lbx").onclick = closeLb; $("#lbprev").onclick = () => go(-1); $("#lbnext").onclick = () => go(1);
  playBtn.onclick = () => playing ? stopPlay() : startPlay(); zoomBtn.onclick = () => setZoom(!zoomed);
  lbthumbs.addEventListener("click", e => { const b = e.target.closest(".tb"); if (!b) return; const k = +b.dataset.i; if (k !== cur) show(k, k > cur ? 1 : -1); });
  lb.addEventListener("click", e => { if (e.target === lb || e.target.id === "lbbg" || e.target.id === "lbstage") closeLb(); });
  lbimg.addEventListener("click", e => { if (Date.now() - lastSwipe < 300) return; setZoom(!zoomed); if (zoomed) panTo(e); });
  lbimg.addEventListener("pointermove", e => { if (zoomed) panTo(e); });
  let sx = 0, sy = 0, tr = false;
  lb.addEventListener("touchstart", e => { tr = !zoomed && e.touches.length === 1 && !e.target.closest("#lbthumbs,button"); if (tr) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
  lb.addEventListener("touchend", e => { if (!tr) return; tr = false; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) { lastSwipe = Date.now(); go(dx < 0 ? 1 : -1); } else if (dy > 90 && dy > Math.abs(dx) * 1.3) { lastSwipe = Date.now(); closeLb(); } }, { passive: true });
  document.addEventListener("keydown", e => {
    if (!isOpen) return;
    if (e.key === "Escape") closeLb(); else if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1);
    else if (e.key === "Home") show(0, -1); else if (e.key === "End") show(gallery.length - 1, 1);
    else if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); playing ? stopPlay() : startPlay(); }
    else if (e.key === "Tab") { const f = $$("#lb button"), a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
}

/* ===== DEKORASI MENYELURUH ===== */
$("#bg").innerHTML = '<i class="spot a"></i><i class="spot b"></i><i class="spot c"></i><i class="gridl"></i>';
$$(".sec").forEach((s, i) => s.insertAdjacentHTML("afterbegin", ornSvg("secorn " + (i % 2 ? "r" : "l")).replace("<svg ", `<svg data-px="${i % 2 ? -8 : 8}" `)));
$$(".tile,.vm .card,.ig,.stat").forEach(e => e.classList.add("cn"));
$("#foot").insertAdjacentHTML("afterbegin", ornSvg("foorn"));
/* cahaya mengikuti kursor & kartu (hanya perangkat dengan mouse) */
if (matchMedia("(hover:hover) and (pointer:fine)").matches && !reduce) {
  document.body.insertAdjacentHTML("beforeend", '<div id="cur" aria-hidden="true"></div>'); const cur = $("#cur");
  addEventListener("pointermove", e => { cur.classList.add("on"); cur.style.setProperty("--cx", e.clientX + "px"); cur.style.setProperty("--cy", e.clientY + "px"); }, { passive: true });
  document.addEventListener("pointerleave", () => cur.classList.remove("on"));
  document.addEventListener("pointermove", e => {
    const c = e.target.closest(".card"); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }
    const b = e.target.closest(".btn");
    if (b && !b.closest("#intro")) { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .15}px ${(e.clientY - r.top - r.height / 2) * .22}px`; }
  }, { passive: true });
  document.addEventListener("pointerout", e => { const b = e.target.closest(".btn"); if (b) b.style.translate = ""; });
}

/* ===== INISIALISASI AKHIR ===== */
if (typeof lucide !== "undefined") lucide.createIcons();
if (page !== "home" && hasG && !reduce && $(".phero")) gsap.from(".phero > *:not(.beam)", { opacity: 0, y: 26, duration: .9, stagger: .12, ease: "power3.out", delay: .35 });
reveals(); parallax();
addEventListener("load", () => { if (hasG && typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh(); });
