/* Zikirmatik — ana mantık */
(function () {
  "use strict";

  const STORAGE_KEY = "zikirmatik_v1";
  const CIRC = 2 * Math.PI * 88; // ring r=88

  const ZIKRS = {
    subhanallah: { name: "Sübhanallah", ar: "سُبْحَانَ اللّٰهِ" },
    elhamdulillah: { name: "Elhamdülillah", ar: "اَلْحَمْدُ لِلّٰهِ" },
    allahuakbar: { name: "Allahu Ekber", ar: "اَللّٰهُ أَكْبَرُ" },
    kelime: { name: "Lâ ilâhe illallah", ar: "لَا إِلٰهَ إِلَّا اللّٰهُ" },
    salavat: { name: "Salavat", ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ" },
    ozel: { name: "Özel", ar: "" }
  };

  const PRAYER_ORDER = [
    { key: "Fajr", tr: "İmsak / Sabah" },
    { key: "Sunrise", tr: "Güneş" },
    { key: "Dhuhr", tr: "Öğle" },
    { key: "Asr", tr: "İkindi" },
    { key: "Maghrib", tr: "Akşam" },
    { key: "Isha", tr: "Yatsı" }
  ];

  /* İstanbul camileri — zikir arttıkça açılır */
  const TIERS = [
    { id: 0, need: 0, name: "Şafak Vakti", desc: "Sessiz bir şafak… zikir yolculuğun başlıyor.", fill: "#1a3a42", accent: "#d4a84b", svg: mosqueSimple },
    { id: 1, need: 100, name: "Eyüp Sultan", desc: "Eyüp'ün huzurlu avlusu beliriyor.", fill: "#1e4050", accent: "#e0b85a", svg: mosqueEyup },
    { id: 2, need: 500, name: "Ortaköy Camii", desc: "Boğaz kıyısında zarif Ortaköy silüeti.", fill: "#234858", accent: "#f0c86a", svg: mosqueOrtakooy },
    { id: 3, need: 1500, name: "Sultanahmet", desc: "Altı minareli Sultanahmet Camii açıldı!", fill: "#2a3a55", accent: "#ffb84a", svg: mosqueSultanahmet },
    { id: 4, need: 4000, name: "Süleymaniye", desc: "Mimar Sinan'ın başyapıtı Süleymaniye.", fill: "#1a3550", accent: "#d4a84b", svg: mosqueSuleymaniye },
    { id: 5, need: 10000, name: "Ayasofya", desc: "Ayasofya'nın ihtişamlı kubbesi parlıyor.", fill: "#152840", accent: "#f0d78c", svg: mosqueAyasofya },
    { id: 6, need: 25000, name: "Boğaz Gecesi", desc: "İstanbul Boğazı gece ışıklarıyla aydınlandı.", fill: "#0e2035", accent: "#ffd780", svg: mosqueBosphorus },
    { id: 7, need: 50000, name: "Nurlar Şehri", desc: "Tüm camiler ışıl ışıl… kalbin nurlandı.", fill: "#0a1830", accent: "#ffe8a0", svg: mosqueCity }
  ];

  const DONATE_PACKS = [
    { id: "bagis_100", title: "Destek", desc: "Küçük bir gönül hediyesi", price: "₺100", badge: null },
    { id: "bagis_500", title: "Gönül", desc: "Geliştirmeye güç kat", price: "₺500", badge: "POPÜLER" },
    { id: "bagis_2000", title: "Hayır", desc: "Büyük destek", price: "₺2.000", badge: null },
    { id: "bagis_5000", title: "Vakıf", desc: "En cömert katkı", price: "₺5.000", badge: "EN İYİ" }
  ];

  /* ---- SVG cami silüetleri ---- */
  function mosqueSimple(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="210" rx="180" ry="14" fill="rgba(0,0,0,.25)"/>
      <rect x="130" y="120" width="140" height="90" fill="${f}"/>
      <path d="M130 120 Q200 60 270 120" fill="${f}"/>
      <circle cx="200" cy="78" r="6" fill="${a}"/>
      <rect x="100" y="100" width="14" height="110" fill="${f}"/>
      <rect x="286" y="100" width="14" height="110" fill="${f}"/>
      <path d="M100 100 L107 70 L114 100" fill="${a}"/>
      <path d="M286 100 L293 70 L300 100" fill="${a}"/>
      <rect x="185" y="160" width="30" height="50" fill="${a}" opacity=".35"/>
      <circle cx="200" cy="155" r="10" fill="${a}" opacity=".4"/>
    </svg>`;
  }
  function mosqueEyup(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="212" rx="190" ry="12" fill="rgba(0,0,0,.25)"/>
      <rect x="110" y="130" width="180" height="80" fill="${f}"/>
      <path d="M110 130 Q200 50 290 130" fill="${f}"/>
      <circle cx="200" cy="68" r="7" fill="${a}"/>
      <rect x="70" y="90" width="16" height="120" fill="${f}"/>
      <rect x="314" y="90" width="16" height="120" fill="${f}"/>
      <path d="M70 90 L78 50 L86 90" fill="${a}"/>
      <path d="M314 90 L322 50 L330 90" fill="${a}"/>
      <rect x="150" y="150" width="20" height="28" rx="10" fill="${a}" opacity=".35"/>
      <rect x="230" y="150" width="20" height="28" rx="10" fill="${a}" opacity=".35"/>
      <rect x="185" y="165" width="30" height="45" fill="${a}" opacity=".3"/>
      <path d="M40 210 L80 170 L120 210" fill="${f}" opacity=".7"/>
      <path d="M280 210 L340 155 L380 210" fill="${f}" opacity=".7"/>
    </svg>`;
  }
  function mosqueOrtakooy(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="214" rx="160" ry="10" fill="rgba(0,0,0,.2)"/>
      <rect x="145" y="110" width="110" height="100" fill="${f}"/>
      <path d="M145 110 Q200 35 255 110" fill="${f}"/>
      <rect x="175" y="70" width="50" height="40" fill="${f}"/>
      <path d="M175 70 Q200 30 225 70" fill="${f}"/>
      <circle cx="200" cy="38" r="5" fill="${a}"/>
      <rect x="100" y="80" width="12" height="130" fill="${f}"/>
      <rect x="288" y="80" width="12" height="130" fill="${f}"/>
      <path d="M100 80 L106 42 L112 80" fill="${a}"/>
      <path d="M288 80 L294 42 L300 80" fill="${a}"/>
      <rect x="188" y="155" width="24" height="55" fill="${a}" opacity=".35"/>
      <circle cx="200" cy="145" r="12" fill="${a}" opacity=".3"/>
      <path d="M20 210 Q100 180 180 210" fill="none" stroke="${a}" stroke-width="1.5" opacity=".3"/>
      <path d="M220 210 Q300 175 380 210" fill="none" stroke="${a}" stroke-width="1.5" opacity=".3"/>
    </svg>`;
  }
  function mosqueSultanahmet(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="214" rx="195" ry="10" fill="rgba(0,0,0,.25)"/>
      <rect x="115" y="125" width="170" height="85" fill="${f}"/>
      <path d="M115 125 Q200 45 285 125" fill="${f}"/>
      <circle cx="200" cy="62" r="8" fill="${a}"/>
      ${[55,95,140,250,295,335].map(x => `
        <rect x="${x}" y="55" width="10" height="155" fill="${f}"/>
        <path d="M${x} 55 L${x+5} 18 L${x+10} 55" fill="${a}"/>
        <rect x="${x-2}" y="90" width="14" height="4" fill="${a}" opacity=".5"/>
        <rect x="${x-2}" y="120" width="14" height="4" fill="${a}" opacity=".5"/>
      `).join("")}
      <rect x="155" y="145" width="18" height="26" rx="9" fill="${a}" opacity=".3"/>
      <rect x="227" y="145" width="18" height="26" rx="9" fill="${a}" opacity=".3"/>
      <rect x="185" y="165" width="30" height="45" fill="${a}" opacity=".28"/>
      <circle cx="200" cy="150" r="14" fill="${a}" opacity=".25"/>
    </svg>`;
  }
  function mosqueSuleymaniye(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="214" rx="195" ry="10" fill="rgba(0,0,0,.25)"/>
      <rect x="100" y="130" width="200" height="80" fill="${f}"/>
      <path d="M100 130 Q200 30 300 130" fill="${f}"/>
      <circle cx="200" cy="48" r="9" fill="${a}"/>
      <path d="M100 130 Q130 95 160 130" fill="${f}" opacity=".9"/>
      <path d="M240 130 Q270 95 300 130" fill="${f}" opacity=".9"/>
      ${[65,120,270,325].map((x,i) => `
        <rect x="${x}" y="${i%2?50:40}" width="12" height="${i%2?160:170}" fill="${f}"/>
        <path d="M${x} ${i%2?50:40} L${x+6} ${i%2?12:5} L${x+12} ${i%2?50:40}" fill="${a}"/>
      `).join("")}
      <rect x="185" y="160" width="30" height="50" fill="${a}" opacity=".3"/>
      <circle cx="200" cy="145" r="16" fill="${a}" opacity=".25"/>
      <path d="M0 210 L60 175 L120 210" fill="${f}" opacity=".55"/>
      <path d="M280 210 L350 160 L400 210" fill="${f}" opacity=".55"/>
    </svg>`;
  }
  function mosqueAyasofya(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="214" rx="195" ry="10" fill="rgba(0,0,0,.3)"/>
      <rect x="90" y="120" width="220" height="90" fill="${f}"/>
      <path d="M110 120 Q200 10 290 120" fill="${f}"/>
      <circle cx="200" cy="28" r="10" fill="${a}"/>
      <path d="M200 18 L200 5" stroke="${a}" stroke-width="2"/>
      <path d="M90 120 Q130 70 170 120" fill="${f}" opacity=".95"/>
      <path d="M230 120 Q270 70 310 120" fill="${f}" opacity=".95"/>
      ${[50,100,290,340].map(x => `
        <rect x="${x}" y="45" width="11" height="165" fill="${f}"/>
        <path d="M${x} 45 L${x+5.5} 8 L${x+11} 45" fill="${a}"/>
        <rect x="${x-3}" y="85" width="17" height="3" fill="${a}" opacity=".45"/>
      `).join("")}
      <rect x="182" y="155" width="36" height="55" fill="${a}" opacity=".28"/>
      <circle cx="200" cy="140" r="18" fill="${a}" opacity=".22"/>
      ${[130,160,240,270].map(x => `<rect x="${x}" y="145" width="12" height="20" rx="6" fill="${a}" opacity=".35"/>`).join("")}
    </svg>`;
  }
  function mosqueBosphorus(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="214" rx="200" ry="10" fill="rgba(0,0,0,.3)"/>
      <rect x="30" y="140" width="90" height="70" fill="${f}"/>
      <path d="M30 140 Q75 80 120 140" fill="${f}"/>
      <rect x="15" y="100" width="8" height="110" fill="${f}"/>
      <path d="M15 100 L19 65 L23 100" fill="${a}"/>
      <rect x="112" y="100" width="8" height="110" fill="${f}"/>
      <path d="M112 100 L116 65 L120 100" fill="${a}"/>
      <path d="M130 155 Q200 120 270 155" fill="none" stroke="${a}" stroke-width="3" opacity=".7"/>
      <path d="M130 155 L270 155" stroke="${f}" stroke-width="6"/>
      <line x1="160" y1="155" x2="160" y2="130" stroke="${a}" stroke-width="1.5" opacity=".5"/>
      <line x1="200" y1="155" x2="200" y2="120" stroke="${a}" stroke-width="1.5" opacity=".5"/>
      <line x1="240" y1="155" x2="240" y2="130" stroke="${a}" stroke-width="1.5" opacity=".5"/>
      <rect x="280" y="135" width="90" height="75" fill="${f}"/>
      <path d="M280 135 Q325 70 370 135" fill="${f}"/>
      <circle cx="325" cy="82" r="5" fill="${a}"/>
      <rect x="270" y="95" width="8" height="115" fill="${f}"/>
      <path d="M270 95 L274 58 L278 95" fill="${a}"/>
      <rect x="372" y="95" width="8" height="115" fill="${f}"/>
      <path d="M372 95 L376 58 L380 95" fill="${a}"/>
      ${[50,70,90,300,320,340,360].map(x =>
        `<circle cx="${x}" cy="170" r="2" fill="${a}" opacity=".8"><animate attributeName="opacity" values=".4;.9;.4" dur="1.8s" repeatCount="indefinite"/></circle>`
      ).join("")}
    </svg>`;
  }
  function mosqueCity(f, a) {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${a}" stop-opacity=".5"/>
          <stop offset="100%" stop-color="${a}" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <ellipse cx="200" cy="214" rx="200" ry="10" fill="rgba(0,0,0,.35)"/>
      <g opacity=".55">
        <rect x="10" y="150" width="60" height="60" fill="${f}"/>
        <path d="M10 150 Q40 110 70 150" fill="${f}"/>
        <rect x="330" y="145" width="60" height="65" fill="${f}"/>
        <path d="M330 145 Q360 100 390 145" fill="${f}"/>
      </g>
      <rect x="100" y="115" width="200" height="95" fill="${f}"/>
      <path d="M100 115 Q200 5 300 115" fill="${f}"/>
      <circle cx="200" cy="22" r="10" fill="${a}"/>
      <path d="M200 12 L200 0" stroke="${a}" stroke-width="2"/>
      ${[55,85,305,335].map(x => `
        <rect x="${x}" y="40" width="10" height="170" fill="${f}"/>
        <path d="M${x} 40 L${x+5} 5 L${x+10} 40" fill="${a}"/>
        <rect x="${x-8}" y="40" width="26" height="80" fill="url(#glow)" opacity=".6"/>
      `).join("")}
      ${[120,150,180,220,250,270].map((x,i) =>
        `<rect x="${x}" y="${140+((i%2)*10)}" width="14" height="22" rx="7" fill="${a}" opacity=".55">
          <animate attributeName="opacity" values=".3;.7;.3" dur="${2+i*0.3}s" repeatCount="indefinite"/>
        </rect>`
      ).join("")}
      <rect x="182" y="155" width="36" height="55" fill="${a}" opacity=".4"/>
      <text x="200" y="100" text-anchor="middle" fill="${a}" font-size="14" opacity=".5">☪</text>
    </svg>`;
  }

  /* ---- Durum ---- */
  let state = load();
  let sessionCount = 0;
  let lastTap = 0;
  let prayerTimes = null;
  let notifTimers = [];
  let audioCtx = null;
  let ezanAudio = null;
  let ezanStopTimer = null;

  /* ---- DOM ---- */
  const $ = (id) => document.getElementById(id);
  const splash = $("splash");
  const app = $("app");
  const bg = $("bg");
  const mosqueLayer = $("mosqueLayer");
  const countDisplay = $("countDisplay");
  const totalCount = $("totalCount");
  const sessionEl = $("sessionCount");
  const arabicText = $("arabicText");
  const tierName = $("tierName");
  const tierBar = $("tierBar");
  const ringFg = $("ringFg");
  const targetLabel = $("targetLabel");
  const tapBtn = $("tapBtn");
  const floatLayer = $("floatLayer");
  const npName = $("npName");
  const npTime = $("npTime");
  const prayerList = $("prayerList");
  const prayerDate = $("prayerDate");

  /* ---- Kayıt ---- */
  function defaultState() {
    return {
      counts: { subhanallah: 0, elhamdulillah: 0, allahuakbar: 0, kelime: 0, salavat: 0, ozel: 0 },
      current: "subhanallah",
      total: 0,
      target: 33,
      customText: "",
      vibrate: true,
      sound: true,
      notif: false,
      lastTier: 0,
      days: {},
      created: Date.now()
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
  }

  /* ---- Format ---- */
  function fmt(n) {
    n = Math.floor(n);
    if (n < 1000) return String(n);
    const units = ["", "K", "M", "B", "T"];
    let u = 0;
    let v = n;
    while (v >= 1000 && u < units.length - 1) { v /= 1000; u++; }
    return (v < 10 ? v.toFixed(1) : v.toFixed(0)) + units[u];
  }

  /* ---- Tier ---- */
  function currentTier() {
    let t = TIERS[0];
    for (const tier of TIERS) {
      if (state.total >= tier.need) t = tier;
    }
    return t;
  }

  function nextTier(tier) {
    return TIERS.find((t) => t.id === tier.id + 1) || null;
  }

  function renderBackground(tier, animate) {
    bg.className = "bg tier-" + tier.id;
    mosqueLayer.innerHTML = tier.svg(tier.fill, tier.accent);
    tierName.textContent = tier.name;
    const nxt = nextTier(tier);
    if (nxt) {
      const span = nxt.need - tier.need;
      const done = state.total - tier.need;
      tierBar.style.width = Math.min(100, (done / span) * 100) + "%";
    } else {
      tierBar.style.width = "100%";
    }
    if (animate && tier.id > state.lastTier) {
      showTierToast(tier);
      state.lastTier = tier.id;
      save();
    }
  }

  function showTierToast(tier) {
    const toast = $("tierToast");
    $("ttTitle").textContent = tier.name;
    $("ttDesc").textContent = tier.desc;
    toast.classList.remove("hidden", "out");
    clearTimeout(showTierToast._t);
    showTierToast._t = setTimeout(() => {
      toast.classList.add("out");
      setTimeout(() => toast.classList.add("hidden"), 400);
    }, 3200);
  }

  /* ---- UI güncelle ---- */
  function updateUI() {
    const z = state.current;
    const c = state.counts[z] || 0;
    countDisplay.textContent = fmt(c);
    totalCount.textContent = fmt(state.total);
    sessionEl.textContent = fmt(sessionCount);

    const zinfo = ZIKRS[z];
    if (z === "ozel" && state.customText) {
      arabicText.textContent = state.customText;
    } else {
      arabicText.textContent = zinfo.ar || zinfo.name;
    }

    targetLabel.textContent = state.target === 0 ? "∞" : String(state.target);

    // halka
    if (state.target > 0) {
      const rem = c % state.target;
      const progress = rem === 0 && c > 0 ? 1 : rem / state.target;
      ringFg.style.strokeDasharray = String(CIRC);
      ringFg.style.strokeDashoffset = String(CIRC * (1 - progress));
    } else {
      ringFg.style.strokeDashoffset = String(CIRC);
    }

    document.querySelectorAll(".zikr-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.dataset.zikr === z);
    });

    renderBackground(currentTier(), false);
  }

  /* ---- Ses / titreşim ---- */
  function playTapSound() {
    if (!state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.value = 660;
      g.gain.value = 0.04;
      o.connect(g); g.connect(audioCtx.destination);
      o.start();
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
      o.stop(audioCtx.currentTime + 0.09);
    } catch (e) { /* ignore */ }
  }

  function vibrate() {
    if (!state.vibrate) return;
    try {
      if (navigator.vibrate) navigator.vibrate(18);
    } catch (e) { /* ignore */ }
  }

  function floatPlus(clientX, clientY) {
    const layerRect = floatLayer.getBoundingClientRect();
    let x;
    let y;
    if (typeof clientX === "number" && typeof clientY === "number") {
      x = clientX - layerRect.left;
      y = clientY - layerRect.top;
    } else {
      const r = tapBtn.getBoundingClientRect();
      x = r.left + r.width / 2 - layerRect.left;
      y = r.top + r.height / 2 - layerRect.top;
    }
    const el = document.createElement("div");
    el.className = "float-plus";
    el.textContent = "+1";
    el.style.left = x + "px";
    el.style.top = y + "px";
    floatLayer.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }

  /* ---- Zikir çek ---- */
  function doZikr(clientX, clientY) {
    const now = Date.now();
    if (now - lastTap < 60) return; // spam koruması
    lastTap = now;

    const z = state.current;
    state.counts[z] = (state.counts[z] || 0) + 1;
    state.total += 1;
    sessionCount += 1;

    const day = new Date().toISOString().slice(0, 10);
    state.days[day] = (state.days[day] || 0) + 1;

    const prevTier = currentTier();
    updateUI();

    // hedef tamamlandı mı?
    if (state.target > 0 && state.counts[z] % state.target === 0) {
      app.classList.add("goal-flash");
      setTimeout(() => app.classList.remove("goal-flash"), 600);
      if (navigator.vibrate && state.vibrate) navigator.vibrate([30, 40, 30]);
    }

    const newTier = currentTier();
    if (newTier.id > prevTier.id) {
      renderBackground(newTier, true);
    }

    tapBtn.classList.add("pressed", "flash");
    setTimeout(() => tapBtn.classList.remove("pressed", "flash"), 120);

    const rect = tapBtn.getBoundingClientRect();
    const x = typeof clientX === "number" ? clientX : rect.left + rect.width / 2;
    const y = typeof clientY === "number" ? clientY : rect.top + rect.height / 2;
    floatPlus(x, y);
    playTapSound();
    vibrate();
    save();
  }

  /* ---- Ezan saatleri (otomatik) ---- */
  const PRAYER_CACHE_KEY = "zikirmatik_prayer";
  let midnightTimer = null;
  let prayerPollTimer = null;

  function todayKey(d) {
    const x = d || new Date();
    const y = x.getFullYear();
    const m = String(x.getMonth() + 1).padStart(2, "0");
    const day = String(x.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function formatApiDate(d) {
    const x = d || new Date();
    const day = String(x.getDate()).padStart(2, "0");
    const m = String(x.getMonth() + 1).padStart(2, "0");
    return day + "-" + m + "-" + x.getFullYear();
  }

  function loadCachedPrayer() {
    try {
      const raw = localStorage.getItem(PRAYER_CACHE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (data && data.dayKey === todayKey() && data.timings) return data;
    } catch (e) { /* ignore */ }
    return null;
  }

  function savePrayerCache(data) {
    try {
      localStorage.setItem(PRAYER_CACHE_KEY, JSON.stringify(data));
    } catch (e) { /* ignore */ }
  }

  function applyPrayerData(data) {
    prayerTimes = data;
    savePrayerCache(data);
    renderPrayerUI();
    scheduleNotifications();
  }

  /** Diyanet (method 13) — İstanbul, bugünün saatleri */
  async function fetchPrayerFromApi(dateObj) {
    const d = dateObj || new Date();
    const dateStr = formatApiDate(d);
    // Koordinat + Diyanet yöntemi (Türkiye)
    const url =
      "https://api.aladhan.com/v1/timings/" + dateStr +
      "?latitude=41.0082&longitude=28.9784&method=13&school=1&timezonestring=Europe/Istanbul";
    const res = await fetch(url);
    if (!res.ok) throw new Error("API " + res.status);
    const json = await res.json();
    if (!json || !json.data || !json.data.timings) throw new Error("API veri yok");
    const t = json.data.timings;
    return {
      timings: {
        Fajr: t.Fajr,
        Sunrise: t.Sunrise,
        Dhuhr: t.Dhuhr,
        Asr: t.Asr,
        Maghrib: t.Maghrib,
        Isha: t.Isha
      },
      date: json.data.date,
      dayKey: todayKey(d),
      fetched: Date.now(),
      source: "diyanet"
    };
  }

  async function ensurePrayerTimes(force) {
    const cached = loadCachedPrayer();
    if (cached && !force) {
      prayerTimes = cached;
      renderPrayerUI();
      scheduleNotifications();
    }

    // Bugünün saati değilse veya zorla yenile → API
    if (!cached || force || (prayerTimes && prayerTimes.dayKey !== todayKey())) {
      try {
        const fresh = await fetchPrayerFromApi(new Date());
        applyPrayerData(fresh);
      } catch (e) {
        console.warn("Ezan API hatası", e);
        if (!prayerTimes) {
          if (cached) {
            prayerTimes = cached;
            renderPrayerUI();
            scheduleNotifications();
          } else {
            useFallbackTimes();
          }
        }
      }
    } else {
      // Arka planda sessizce tazele (gün içi ufak düzeltmeler)
      fetchPrayerFromApi(new Date())
        .then(applyPrayerData)
        .catch(() => {});
    }

    scheduleMidnightRefresh();
  }

  function scheduleMidnightRefresh() {
    if (midnightTimer) clearTimeout(midnightTimer);
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5, 0);
    const delay = Math.max(1000, next.getTime() - now.getTime());
    midnightTimer = setTimeout(() => {
      ensurePrayerTimes(true);
      // her gece tekrar kur
      scheduleMidnightRefresh();
    }, delay);
  }

  function useFallbackTimes() {
    const now = new Date();
    const m = now.getMonth();
    const summer = m >= 3 && m <= 9;
    prayerTimes = {
      timings: summer
        ? { Fajr: "04:15", Sunrise: "05:50", Dhuhr: "13:10", Asr: "17:00", Maghrib: "20:25", Isha: "22:00" }
        : { Fajr: "06:30", Sunrise: "08:00", Dhuhr: "13:05", Asr: "15:30", Maghrib: "17:50", Isha: "19:20" },
      date: { readable: now.toLocaleDateString("tr-TR") },
      dayKey: todayKey(),
      fetched: Date.now(),
      fallback: true
    };
    renderPrayerUI();
    scheduleNotifications();
  }

  function parseHM(hm) {
    const parts = String(hm).split(" ");
    const [h, m] = parts[0].split(":").map(Number);
    return { h, m };
  }

  function getNextPrayer() {
    if (!prayerTimes) return null;
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    for (const p of PRAYER_ORDER) {
      if (p.key === "Sunrise") continue;
      const t = prayerTimes.timings[p.key];
      if (!t) continue;
      const { h, m } = parseHM(t);
      const pm = h * 60 + m;
      if (pm > mins) return { ...p, time: t.slice(0, 5), mins: pm };
    }
    const fajr = prayerTimes.timings.Fajr;
    return {
      key: "Fajr",
      tr: "İmsak / Sabah",
      time: fajr.slice(0, 5),
      mins: parseHM(fajr).h * 60 + parseHM(fajr).m,
      tomorrow: true
    };
  }

  function renderPrayerUI() {
    if (!prayerTimes) return;
    // Gün değiştiyse sessizce yenile
    if (prayerTimes.dayKey && prayerTimes.dayKey !== todayKey() && !prayerTimes._refreshing) {
      prayerTimes._refreshing = true;
      ensurePrayerTimes(true).finally(() => {
        if (prayerTimes) prayerTimes._refreshing = false;
      });
    }
    const next = getNextPrayer();
    if (next) {
      npName.textContent = next.tr;
      npTime.textContent = next.time + (next.tomorrow ? " (yarın)" : "");
    }
    const dateLabel = prayerTimes.date
      ? (prayerTimes.date.readable || todayKey())
      : todayKey();
    const src = prayerTimes.fallback ? " · geçici" : " · otomatik";
    prayerDate.textContent = dateLabel + src;

    prayerList.innerHTML = PRAYER_ORDER.map((p) => {
      const t = (prayerTimes.timings[p.key] || "—").slice(0, 5);
      const isNext = next && next.key === p.key && !next.tomorrow;
      return `<li class="${isNext ? "next" : ""}">
        <span class="pname">${p.tr}${isNext ? '<span class="pbadge">SONRAKİ</span>' : ""}</span>
        <span class="ptime">${t}</span>
      </li>`;
    }).join("");
  }

  function clearNotifTimers() {
    notifTimers.forEach(clearTimeout);
    notifTimers = [];
  }

  function getEzanAudio() {
    if (!ezanAudio) {
      ezanAudio = new Audio("ezan.mp3");
      ezanAudio.preload = "auto";
    }
    return ezanAudio;
  }

  function stopEzan(fadeBanner) {
    if (ezanStopTimer) {
      clearTimeout(ezanStopTimer);
      ezanStopTimer = null;
    }
    if (ezanAudio) {
      try {
        ezanAudio.pause();
        ezanAudio.currentTime = 0;
      } catch (e) { /* ignore */ }
    }
    const banner = $("ezanBanner");
    if (!banner || banner.classList.contains("hidden")) return;
    if (fadeBanner === false) {
      banner.classList.add("hidden");
      banner.classList.remove("out");
      return;
    }
    banner.classList.add("out");
    setTimeout(() => {
      banner.classList.add("hidden");
      banner.classList.remove("out");
    }, 350);
  }

  /** Gerçek ezan: kısık ses, 5 sn, sonra otomatik kapanır */
  function playEzanSnippet(label) {
    const audio = getEzanAudio();
    stopEzan(false);
    audio.volume = 0.22;
    try {
      audio.currentTime = 0;
    } catch (e) { /* ignore */ }
    const playPromise = audio.play();
    if (playPromise && playPromise.catch) {
      playPromise.catch(() => {});
    }

    const banner = $("ezanBanner");
    $("ebTitle").textContent = label ? (label + " · Ezan") : "Ezan";
    $("ebSub").textContent = "Kısık sesle 5 saniye okunuyor…";
    banner.classList.remove("hidden", "out");

    ezanStopTimer = setTimeout(() => stopEzan(true), 5000);
  }

  function firePrayerAlert(label, key) {
    playEzanSnippet(label);
    try {
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Zikirmatik · Ezan Vakti", {
          body: `${label} vakti girdi. Ezan kısık sesle okunuyor…`,
          icon: "logo.png",
          tag: "ezan-" + key,
          silent: true
        });
      }
    } catch (e) { /* ignore */ }
  }

  function scheduleNotifications() {
    clearNotifTimers();
    if (!state.notif || !prayerTimes) return;

    const now = new Date();
    const notifyKeys = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
    notifyKeys.forEach((key) => {
      const t = prayerTimes.timings[key];
      if (!t) return;
      const { h, m } = parseHM(t);
      const when = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0);
      let delay = when.getTime() - now.getTime();
      if (delay < 0) delay += 24 * 60 * 60 * 1000; // yarın
      if (delay > 24 * 60 * 60 * 1000) return;
      const label = PRAYER_ORDER.find((p) => p.key === key)?.tr || key;
      const timer = setTimeout(() => {
        firePrayerAlert(label, key);
        // Yeni güne geçildiyse saatleri yenile, yoksa yeniden planla
        setTimeout(() => {
          if (todayKey() !== (prayerTimes && prayerTimes.dayKey)) {
            ensurePrayerTimes(true);
          } else {
            scheduleNotifications();
          }
        }, 2000);
      }, delay);
      notifTimers.push(timer);
    });
  }

  async function enableNotifications() {
    if ("Notification" in window && Notification.permission === "default") {
      await Notification.requestPermission();
    }
    try {
      const a = getEzanAudio();
      a.volume = 0.01;
      a.play().then(() => { a.pause(); a.currentTime = 0; a.volume = 0.22; }).catch(() => {});
    } catch (e) { /* ignore */ }
    scheduleNotifications();
    return true;
  }

  /* ---- İstatistik ---- */
  function renderStats() {
    const today = new Date().toISOString().slice(0, 10);
    const todayCount = state.days[today] || 0;
    const dayKeys = Object.keys(state.days);
    const best = dayKeys.reduce((m, k) => Math.max(m, state.days[k]), 0);
    const daysActive = dayKeys.length;

    $("statsGrid").innerHTML = `
      <div class="stat-card"><div class="sv">${fmt(state.total)}</div><div class="sl">Toplam zikir</div></div>
      <div class="stat-card"><div class="sv">${fmt(todayCount)}</div><div class="sl">Bugün</div></div>
      <div class="stat-card"><div class="sv">${fmt(best)}</div><div class="sl">En iyi gün</div></div>
      <div class="stat-card"><div class="sv">${daysActive}</div><div class="sl">Aktif gün</div></div>
    `;

    const tier = currentTier();
    $("tierList").innerHTML = TIERS.map((t) => {
      const unlocked = state.total >= t.need;
      return `<div class="tier-item ${unlocked ? "unlocked" : "locked"}">
        <span class="ti-icon">${unlocked ? "🕌" : "🔒"}</span>
        <span>${t.name}</span>
        <span class="ti-need">${unlocked ? (t.id === tier.id ? "Şu an" : "Açıldı") : fmt(t.need) + " zikir"}</span>
      </div>`;
    }).join("");
  }

  function renderDonate() {
    $("donateGrid").innerHTML = DONATE_PACKS.map((p) => `
      <button type="button" class="donate-card ${p.badge ? "featured" : ""}" data-pack="${p.id}">
        ${p.badge ? `<span class="donate-badge">${p.badge}</span>` : ""}
        <span class="donate-title">${p.title}</span>
        <span class="donate-desc">${p.desc}</span>
        <span class="donate-price">${p.price}</span>
      </button>
    `).join("");
    $("donateGrid").querySelectorAll("[data-pack]").forEach((btn) => {
      btn.addEventListener("click", () => buyDonate(btn.dataset.pack));
    });
  }

  function buyDonate(packId) {
    const pack = DONATE_PACKS.find((p) => p.id === packId);
    if (!pack) return;
    // Demo: gerçek IAP Google Play'de bağlanınca burası güncellenir
    alert(`Teşekkürler! "${pack.title}" (${pack.price}) bağışı seçildi.\n\nYayında ödeme Google Play üzerinden alınacak.`);
    closeModal("donateModal");
  }

  /* ---- Modallar ---- */
  function openModal(id) {
    $(id).classList.remove("hidden");
  }
  function closeModal(id) {
    $(id).classList.add("hidden");
  }

  /* ---- Olaylar ---- */
  function bindEvents() {
    tapBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      doZikr(e.clientX, e.clientY);
    });

    // klavye
    document.addEventListener("keydown", (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
        e.preventDefault();
        doZikr();
      }
    });

    let zikrDidDrag = false;

    document.querySelectorAll(".zikr-chip").forEach((chip) => {
      chip.addEventListener("click", (e) => {
        if (zikrDidDrag) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        state.current = chip.dataset.zikr;
        sessionCount = 0;
        save();
        updateUI();
      });
    });

    // Zikir şeridi: sürükle = kaydır, dokun = seç
    (function enableZikrDragScroll() {
      const picker = $("zikrPicker");
      if (!picker) return;
      let active = false;
      let startX = 0;
      let startScroll = 0;

      picker.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        active = true;
        zikrDidDrag = false;
        startX = e.clientX;
        startScroll = picker.scrollLeft;
        picker.classList.add("dragging");
      });

      picker.addEventListener("pointermove", (e) => {
        if (!active) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) < 12) return; // küçük titreme = tıklama say
        zikrDidDrag = true;
        picker.scrollLeft = startScroll - dx;
      });

      const end = () => {
        if (!active) return;
        active = false;
        picker.classList.remove("dragging");
        setTimeout(() => { zikrDidDrag = false; }, 50);
      };
      picker.addEventListener("pointerup", end);
      picker.addEventListener("pointercancel", end);
      picker.addEventListener("pointerleave", (e) => {
        if (e.pointerType === "mouse") end();
      });
    })();

    $("btnUndo").addEventListener("click", () => {
      const z = state.current;
      if ((state.counts[z] || 0) <= 0) return;
      state.counts[z] -= 1;
      state.total = Math.max(0, state.total - 1);
      sessionCount = Math.max(0, sessionCount - 1);
      const day = new Date().toISOString().slice(0, 10);
      if (state.days[day] > 0) state.days[day] -= 1;
      save();
      updateUI();
    });

    $("btnReset").addEventListener("click", () => {
      if (!confirm("Bu zikrin sayacı sıfırlansın mı? (Toplam silinmez)")) return;
      state.counts[state.current] = 0;
      sessionCount = 0;
      save();
      updateUI();
      closeModal("settingsModal");
    });

    $("btnTimes").addEventListener("click", () => {
      $("notifToggle").checked = !!state.notif;
      renderPrayerUI();
      openModal("timesModal");
    });

    $("btnSettings").addEventListener("click", () => {
      $("targetSelect").value = String(state.target);
      $("customZikr").value = state.customText || "";
      $("vibrateToggle").checked = !!state.vibrate;
      $("soundToggle").checked = !!state.sound;
      openModal("settingsModal");
    });

    $("btnStats").addEventListener("click", () => {
      renderStats();
      openModal("statsModal");
    });

    $("btnDonate").addEventListener("click", () => {
      renderDonate();
      openModal("donateModal");
    });

    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal.id);
      });
    });

    $("notifToggle").addEventListener("change", async () => {
      if ($("notifToggle").checked) {
        const ok = await enableNotifications();
        state.notif = ok;
        $("notifToggle").checked = ok;
      } else {
        state.notif = false;
        clearNotifTimers();
        stopEzan(false);
      }
      save();
    });

    $("btnPreviewEzan").addEventListener("click", () => {
      playEzanSnippet("Önizleme");
    });
    $("ebStop").addEventListener("click", () => stopEzan(true));

    $("targetSelect").addEventListener("change", () => {
      state.target = Number($("targetSelect").value);
      save();
      updateUI();
    });
    $("customZikr").addEventListener("change", () => {
      state.customText = $("customZikr").value.trim();
      save();
      updateUI();
    });
    $("vibrateToggle").addEventListener("change", () => {
      state.vibrate = $("vibrateToggle").checked;
      save();
    });
    $("soundToggle").addEventListener("change", () => {
      state.sound = $("soundToggle").checked;
      save();
    });

    // Sonraki namaz + gün kontrolü (otomatik)
    if (prayerPollTimer) clearInterval(prayerPollTimer);
    prayerPollTimer = setInterval(() => {
      if (prayerTimes && prayerTimes.dayKey !== todayKey()) {
        ensurePrayerTimes(true);
      } else {
        renderPrayerUI();
      }
    }, 30000);

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        save();
      } else {
        ensurePrayerTimes(prayerTimes && prayerTimes.dayKey !== todayKey());
      }
    });
    window.addEventListener("beforeunload", save);
  }

  /* ---- Başlat ---- */
  function start() {
    ringFg.style.strokeDasharray = String(CIRC);
    updateUI();
    bindEvents();
    ensurePrayerTimes(false);

    const closeSplash = () => {
      splash.classList.add("fade");
      app.classList.remove("hidden");
      setTimeout(() => splash.classList.add("hidden"), 650);
    };
    splash.addEventListener("click", closeSplash);
    setTimeout(closeSplash, 2200);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
