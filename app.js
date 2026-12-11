Const $ = (s) => document.querySelector(s),
  const DISCORD_WEBHOOK = "ใส่ลิงก์_WEBHOOK_ของคุณที่นี่";

function sendDiscord(title, fields, color = 16744448) {
  if (!DISCORD_WEBHOOK || !DISCORD_WEBHOOK.startsWith("http")) return;
  fetch(DISCORD_WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      embeds: [
        {
          title: title,
          color: color,
          fields: fields,
          footer: { text: "MAXNO1 Speed Game Top-up · " + stamp() },
        },
      ],
    }),
  }).catch(() => {});
}

const $ = (s) => document.querySelector(s),
  num = (n) => n.toLocaleString("en-US"),
  fmt = (n) => "₭" + num(n);
const G = [
  {
    id: "ff",
    gk: "gem",
    gc: 0,
    img: "images/game-ff.jpg",
    name: "Free Fire",
    cur: "ເພັດ",
    ico: "🔥",
    gem: "💎",
    ex: "123456789",
    bg: "linear-gradient(135deg,#ff8a3d,#d7263d)",
    packs: [
      [0, 0, 7000, { n: "ລາຍວັນ", d: "ຮັບເພັດລວມ 50 ໃນ 1 ວັນ" }],
      [0, 0, 45000, { n: "ລາຍອາທິດ", d: "ຮັບເພັດລວມ 450 · ເພັດ 100 ທັນທີ ແລະ 50 ທຸກວັນ ຕໍ່ເນື່ອງ 7 ວັນ" }],
      [0, 0, 200000, { n: "ລາຍເດືອນ", d: "ຮັບເພັດລວມ 2,600 · ເພັດ 500 ທັນທີ ແລະ 70 ທຸກວັນ ຕໍ່ເນື່ອງ 30 ວັນ" }],
      [100, 0, 20000],
      [310, 0, 60000],
      [520, 0, 100000],
      [1060, 0, 200000],
      [2180, 0, 400000],
      [5600, 0, 1000000],
    ],
  },
  {
    id: "roblox",
    gk: "coin",
    img: "images/game-roblox.jpg",
    name: "Roblox",
    cur: "Robux",
    ico: "🧱",
    gem: "🔷",
    user: true,
    ex: "Player_123",
    bg: "linear-gradient(135deg,#ff6b6b,#4d6bff)",
    packs: [
      [40, 0, 10000],
      [80, 0, 20000],
      [160, 0, 40000],
      [240, 0, 60000],
      [400, 0, 100000],
      [800, 0, 200000],
      [1700, 0, 400000],
      [4500, 0, 1000000],
      [10000, 0, 2200000],
    ],
  },
  {
    id: "ml",
    gk: "gem",
    gc: 1,
    name: "Mobile Legends",
    img: "images/game-ml.jpg",
    txt: "Mobile Legends",
    cur: "ເພັດ",
    gem: "💎",
    zone: true,
    ex: "123456789",
    ez: "1234",
    bg: "linear-gradient(135deg,#1e3a8a,#7c3aed)",
    packs: [
      [0, 0, 8000, { n: "ລາຍວັນ", d: "ຮັບເພັດລວມ 40 ໃນ 1 ວັນ" }],
      [0, 0, 48000, { n: "ລາຍອາທິດ", d: "ຮັບເພັດລວມ 220 · ເພັດ 80 ທັນທີ ແລະ 20 ທຸກວັນ ຕໍ່ເນື່ອງ 7 ວັນ" }],
      [0, 0, 215000, { n: "ລາຍເດືອນ", d: "ຮັບເພັດລວມ 1,000 · ເພັດ 400 ທັນທີ ແລະ 20 ທຸກວັນ ຕໍ່ເນື່ອງ 30 ວັນ" }],
      [86, 0, 22000],
      [172, 0, 44000],
      [257, 0, 66000],
      [429, 0, 110000],
      [706, 0, 176000],
      [2195, 0, 550000],
    ],
  },
  {
    id: "umoney",
    name: "U-Money",
    img: "images/game-umoney.jpg",
    txt: "U-Money",
    cur: "ກີບ",
    ico: "",
    gem: "₭",
    nd: true,
    phone: true,
    ex: "2091234567",
    bg: "linear-gradient(135deg,#ff7a00,#ffb000)",
    packs: [
      [20000, 0, 20000],
      [50000, 0, 50000],
      [100000, 0, 100000],
      [200000, 0, 200000],
      [500000, 0, 500000],
      [1000000, 0, 1000000],
    ],
  },
];
const D = [18, 19, 16, 17, 15, 13];
const V = [
  [50000, 47500],
  [100000, 95000],
  [200000, 188000],
  [500000, 470000],
];
const PRE = [50000, 100000, 200000, 500000, 1000000, 2000000];
const st = {
  user: null,
  zid: "",
  authMode: "login",
  spent: 0,
  msgs: [],
  pin: null,
  av: "🙂",
  used: [],
  hf: "all",
  cq: "",
  cc: "all",
  theme: "auto",
  tab: "home",
  game: null,
  pack: null,
  qty: 1,
  pay: "wallet",
  bal: 0,
  hist: [],
  pid: "",
  tu: { a: 0, m: "QR ທະນາຄານ" },
  uid: "CB-" + Math.floor(100000 + Math.random() * 900000),
};
const dlg = $("#dlg"),
  main = $("#main");
const stamp = () => {
  const d = new Date();
  return (
    d.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit" }) +
    " " +
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
  );
};
const vid = () =>
  st.game.user
    ? /^[A-Za-z0-9_]{3,20}$/.test(st.pid)
    : st.game.phone
      ? /^\d{8,10}$/.test(st.pid)
      : /^\d{6,12}$/.test(st.pid) && (!st.game.zone || /^\d{3,5}$/.test(st.zid));
const show = (h) => {
  dlg.innerHTML = h;
  if (!dlg.open) dlg.showModal();
};
dlg.addEventListener("click", (e) => {
  if (e.target.closest("[data-x]")) dlg.close();
});

function fakeQR() {
  let s = "",
    n = 21,
    seed = Date.now() % 9973;
  const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      let on;
      if ((x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7)) {
        const a = x < 7 ? x : x - (n - 7),
          b = y < 7 ? y : y - (n - 7);
        on = a == 0 || a == 6 || b == 0 || b == 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4);
      } else on = r() > 0.52;
      if (on) s += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
  return `<svg class="qr" viewBox="-1 -1 ${n + 2} ${n + 2}" role="img" aria-label="ຄິວອາໂຄດຈຳລອງ" fill="#1b1240">${s}</svg>`;
}

/* ---------- views ---------- */
const homeV =
  () => `<h2 class="sec">🔥 ເກມ ແລະ ແອັບຍອດນິຍົມ</h2><div class="gg">${G.map((g) => `<button class="gc" data-g="${g.id}"><span class="hot">HOT</span><span class="art" style="background:${g.bg}">${g.img ? `<img src="${g.img}" alt="">` : g.txt ? `<span class="at">${g.txt}</span>` : g.ico}</span><b>${g.name}</b><span class="pk">${g.phone ? "ເຕີມເງິນ" : "ເຕີມເກມ"}</span></button>`).join("")}</div>

<p class="ft">MAX ເປັນຮ້ານສົມມຸດເພື່ອສາທິດ ບໍ່ກ່ຽວຂ້ອງກັບຜູ້ພັດທະນາເກມໃດໆ ຊື່ເກມເປັນເຄື່ອງໝາຍການຄ້າຂອງເຈົ້າຂອງເກມນັ້ນ ລາຄາ ແລະ ແພັກເກດເປັນຂໍ້ມູນຕົວຢ່າງ</p>`;
const gameV = () => {
  const g = st.game;
  return `<button class="back" data-act="back">← ກັບຄືນ</button>
<div class="ban" style="background:${g.bg}"><span>${g.img ? `<img class="bi" src="${g.img}" alt="">` : g.txt ? `<b class="at">${g.txt}</b>` : g.ico}</span><div><b>${g.name}</b><small>ຮ້ານ MAX ຈຳລອງ</small></div></div>
<section class="card"><h3><i>1</i>${g.phone ? "ຂໍ້ມູນບັນຊີ" : "ຂໍ້ມູນຜູ້ຫຼິ້ນ"}<button class="eg" data-act="eg">ຕົວຢ່າງ</button></h3>
<label for="pid">${g.user ? "ຊື່ຜູ້ໃຊ້ Roblox (A–Z ຕົວເລກ ຫຼື _ 3–20 ຕົວ)" : g.phone ? "ເບີ U-Money (ຕົວເລກ 8–10 ຫຼັກ)" : "ໄອດີເກມ (ຕົວເລກ 6–12 ຫຼັກ)"}</label>
<input class="fld" id="pid" autocomplete="off" placeholder="${g.user ? "ຕົວຢ່າງ Player_123" : g.phone ? "ຕົວຢ່າງ 2091234567" : "ໄອດີເກມ"}" inputmode="${g.user ? "text" : "numeric"}" maxlength="${g.user ? 20 : g.phone ? 10 : 12}" value="${st.pid}">${g.zone ? `<label for="zid" style="margin-top:8px">ໂຊນ (Zone ID, ຕົວເລກ 3–5 ຫຼັກ)</label><input class="fld" id="zid" inputmode="numeric" maxlength="5" autocomplete="off" placeholder="ຕົວຢ່າງ 1234" value="${st.zid}">` : ""}
<p class="err" id="err" role="alert"></p></section>
<h2 class="sec"><i>2</i>ເລືອກແພັກເກດ</h2><p class="hint">ກະລຸນາເລືອກແພັກເກດທີ່ຕ້ອງການ</p><div class="pg" id="pg"></div>`;
};
function renderPacks() {
  const g = st.game,
    np = g.packs.filter((p) => p[3]).length;
  let last = "";
  $("#pg").innerHTML = g.packs
    .map((p, i) => {
      const pass = !!p[3],
        k = i - np,
        sel = st.pack === i;
      let h = "";
      if (np) {
        const sec = pass ? "pass" : "dia";
        if (sec !== last) {
          last = sec;
          h = `<h3 class="ph">${pass ? "ແພັກເກດລາຍວັນ / ລາຍອາທິດ / ລາຍເດືອນ" : "ເຕີມເພັດ"}</h3>`;
        }
      }
      if (pass)
        return (
          h +
          `<button class="pc ps" data-i="${i}" aria-pressed="${sel}">${sel ? '<span class="ck">✓</span>' : ""}<span class="pt">${p[3].n}</span><span class="pd">${p[3].d}</span><span class="pp">${num(p[2])} ກີບ</span></button>`
        );
      const o = Math.round(p[2] / (1 - D[k % 6] / 100) / 100) * 100;
      return (
        h +
        `<button class="pc" data-i="${i}" aria-pressed="${sel}">${k < 2 && !g.nd ? '<span class="best">★ ຂາຍດີທີ່ສຸດ</span>' : ""}${g.nd ? "" : `<span class="dc">ລົດ ${D[k % 6]}%</span>`}${sel ? '<span class="ck">✓</span>' : ""}<span class="gem">${g.gk ? art(g, Math.min(3, Math.floor((k / Math.max(1, g.packs.length - np)) * 4))) : g.gem}</span><span class="am">${num(p[0] + p[1])} ${g.gk ? ico(g) : g.gem}</span>${g.nd ? "" : `<s>${num(o)} ກີບ</s>`}<span class="pp">${num(p[2])} ກີບ</span></button>`
      );
    })
    .join("");
}
function updSheet() {
  const g = st.game;
  if (!g) return;
  const p = st.pack !== null ? g.packs[st.pack] : null;
  $("#tt").textContent = fmt(p ? p[2] * st.qty : 0);
  $("#qn").textContent = st.qty;
  $("#pm").innerHTML = [
    ["wallet", "👛 ກະເປົາເງິນ"],
    ["qr", "QR ທະນາຄານ"],
    ["um", "U-Money"],
    ["card", "ບັດ"],
  ]
    .map((x) => `<button data-pm="${x[0]}" aria-pressed="${st.pay === x[0]}">${x[1]}</button>`)
    .join("");
  $("#wb").textContent = st.pay === "wallet" ? "ຍອດເຫຼືອ " + fmt(st.bal) : "";
  $("#go").disabled = !(p && vid());
}
const PBN = "images/profile-banner.jpg";
const LOGO = "images/logo.jpg";
$("#lg").src = LOGO;
const GCS = [
  ["#9ff6ff", "#55d8f5", "#2bb3dd", "#1d92c8", "#62e3ff", "#1678b0"],
  ["#e6d2ff", "#bd93f7", "#9663e3", "#7440c2", "#c7a0ff", "#5e2fa6"],
];
function gemP(x, y, sc, c) {
  return `<g transform="translate(${x} ${y}) scale(${sc})" stroke="rgba(255,255,255,.6)" stroke-width="1" stroke-linejoin="round"><polygon points="16,6 48,6 40,22 24,22" fill="${c[0]}"/><polygon points="16,6 24,22 2,22" fill="${c[1]}"/><polygon points="48,6 62,22 40,22" fill="${c[2]}"/><polygon points="2,22 24,22 32,54" fill="${c[3]}"/><polygon points="24,22 40,22 32,54" fill="${c[4]}"/><polygon points="40,22 62,22 32,54" fill="${c[5]}"/><polygon points="20,10 30,10 26,17" fill="#fff" fill-opacity=".6" stroke="none"/></g>`;
}
const SPK =
  '<path d="M104 8l2.4 6.6L113 17l-6.6 2.4L104 26l-2.4-6.6L95 17l6.6-2.4z" fill="#fff" fill-opacity=".9"/><path d="M12 12l1.6 4.4L18 18l-4.4 1.6L12 24l-1.6-4.4L6 18l4.4-1.6z" fill="#fff" fill-opacity=".8"/>';
function artGem(t, c) {
  const L = [
    [[28, 17, 1]],
    [
      [8, 28, 0.85],
      [40, 12, 1],
    ],
    [
      [2, 36, 0.78],
      [68, 36, 0.78],
      [28, 8, 1.05],
    ],
    [
      [16, 6, 0.78],
      [56, 6, 0.78],
      [0, 36, 0.78],
      [68, 36, 0.78],
      [34, 30, 0.95],
    ],
  ][t];
  return `<svg viewBox="0 0 120 92" role="img" aria-hidden="true">${L.map((a) => gemP(a[0], a[1], a[2], c)).join("")}${SPK}</svg>`;
}
const hex = (cx, cy, r) =>
  [-90, -30, 30, 90, 150, 210]
    .map(
      (a) =>
        (cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1) + "," + (cy + r * Math.sin((a * Math.PI) / 180)).toFixed(1),
    )
    .join(" ");
function coinP(cx, cy, r) {
  return `<g stroke-linejoin="round"><polygon points="${hex(cx, cy + 3, r)}" fill="#a86a00"/><polygon points="${hex(cx, cy, r)}" fill="#ffc83a" stroke="#c98a00" stroke-width="1.5"/><polygon points="${hex(cx, cy, r * 0.74)}" fill="#ffe38a" stroke="#e0a21b" stroke-width="1.2"/><text x="${cx}" y="${(cy + r * 0.3).toFixed(1)}" text-anchor="middle" font-size="${(r * 0.95).toFixed(1)}" font-weight="800" fill="#b57500" font-family="Arial,sans-serif">R</text></g>`;
}
function artCoin(t) {
  const L = [
    [[60, 46, 30]],
    [
      [40, 54, 24],
      [78, 40, 28],
    ],
    [
      [28, 58, 22],
      [92, 58, 22],
      [60, 38, 30],
    ],
    [
      [34, 28, 22],
      [86, 28, 22],
      [22, 64, 22],
      [98, 64, 22],
      [60, 52, 28],
    ],
  ][t];
  return `<svg viewBox="0 0 120 92" role="img" aria-hidden="true">${L.map((a) => coinP(a[0], a[1], a[2])).join("")}${SPK}</svg>`;
}
const art = (g, t) => (g.gk === "coin" ? artCoin(t) : artGem(t, GCS[g.gc || 0]));
const ico = (g) =>
  g.gk === "coin"
    ? `<svg class="gi" viewBox="0 0 64 64" aria-hidden="true">${coinP(32, 32, 28)}</svg>`
    : `<svg class="gi" viewBox="0 0 64 56" aria-hidden="true">${gemP(0, 0, 1, GCS[g.gc || 0])}</svg>`;
const AVP = "images/avatar-default.jpg";
const avH = (v) => (v === "pic" || v === "🙂" ? `<img class="avi" src="${AVP}" alt="">` : v);
const TIERS = [
  [0, "New", "🆕", 0],
  [1000000, "Silver", "🥈", 1],
  [5000000, "Gold", "🥇", 2],
];
const tier = () => [...TIERS].reverse().find((t) => st.spent >= t[0]);
const M = [
  {
    id: "qr",
    n: "ໂອນດ້ວຍ QR ທະນາຄານ",
    s: "ສະແກນຈ່າຍຜ່ານແອັບທະນາຄານ",
    f: 0,
    e: "📱",
    bg: "linear-gradient(135deg,#7b2ff7,#00b4d8)",
  },
  {
    id: "umoney",
    n: "U-Money",
    s: "ຈ່າຍຜ່ານແອັບ U-Money (ຈຳລອງ)",
    f: 0,
    e: "🟠",
    bg: "linear-gradient(135deg,#ff7a00,#ffb000)",
  },
  {
    id: "bank",
    n: "ໂອນຜ່ານບັນຊີທະນາຄານ",
    s: "ໂອນເຂົ້າບັນຊີຮ້ານ (ຈຳລອງ)",
    f: 0,
    e: "🏦",
    bg: "linear-gradient(135deg,#0ea5a4,#22c55e)",
  },
  { id: "card", n: "ບັດເຄຣດິດ/ເດບິດ", s: "ຮອງຮັບທຸກທະນາຄານ", f: 3, e: "💳", bg: "linear-gradient(135deg,#f59e0b,#ef4444)" },
  { id: "mob", n: "ເຕີມດ້ວຍເຄຣດິດມືຖື", s: "ຕັດຈາກຍອດຄ່າໂທ", f: 32, e: "📞", bg: "linear-gradient(135deg,#ec4899,#8b5cf6)" },
  { id: "sn", n: "ບັດເຕີມເງິນ (SN)", s: "ໃສ່ເລກບັດ 14 ຫຼັກ", f: 32, e: "🎟️", bg: "linear-gradient(135deg,#f97316,#facc15)" },
  { id: "code", n: "ແລກລະຫັດ", s: "ແລກໂຄ້ດໂບນັດ", f: 0, e: "🎁", bg: "linear-gradient(135deg,#10b981,#3b82f6)" },
];
const P = [
  ...V.map((v) => ({ n: "ບັດເກມ " + fmt(v[0]), c: "game", e: "🎟️", s: "ໃຊ້ເຕີມເກມໄດ້", p: v[1] })),
  { n: "ບັດຂອງຂວັນດິຈິຕອນ ₭150,000", c: "gift", e: "🎁", s: "ບັດຂອງຂວັນທົ່ວໄປ", p: 145000 },
  { n: "ບັດຂອງຂວັນດິຈິຕອນ ₭300,000", c: "gift", e: "🎁", s: "ບັດຂອງຂວັນທົ່ວໄປ", p: 290000 },
  { n: "ບັດເຕີມເງິນມືຖື ₭20,000", c: "phone", e: "📱", s: "ເຕີມຄ່າໂທ", p: 20000 },
  { n: "ບັດເຕີມເງິນມືຖື ₭50,000", c: "phone", e: "📱", s: "ເຕີມຄ່າໂທ", p: 50000 },
];
const CATS = [
  ["all", "ທັງໝົດ"],
  ["game", "ບັດເກມ"],
  ["gift", "ບັດຂອງຂວັນ"],
  ["phone", "ບັດມືຖື"],
];
const kind = (h) => h.k || (h.a < 0 ? "order" : "topup");
const histV = () => {
  const L = st.hist.filter((h) => st.hf === "all" || (st.hf === "order" ? kind(h) === "order" : kind(h) !== "order"));
  return (
    `<h2 class="sec">🕘 ປະຫວັດ</h2><div class="pm" style="margin-bottom:10px">${[
      ["all", "ທັງໝົດ"],
      ["order", "ເຕີມເກມ"],
      ["topup", "ເຕີມເງິນ"],
    ]
      .map((x) => `<button class="chipb" data-hf="${x[0]}" aria-pressed="${st.hf === x[0]}">${x[1]}</button>`)
      .join("")}</div>` +
    (L.length
      ? `<div class="tw"><table><thead><tr><th>#</th><th>ລາຍການ</th><th>ໂບນັດ</th><th>ຍອດ</th></tr></thead><tbody>${L.map((h, i) => `<tr><td>${i + 1}</td><td><b>${h.title}</b><small>${h.t}${h.note ? " · " + h.note : ""}</small></td><td>${h.bn ? "+" + num(h.bn) : "–"}</td><td><b class="${h.a > 0 ? "p" : "m"}">${h.a > 0 ? "+" : "−"}${num(Math.abs(h.a))}</b></td></tr>`).join("")}</tbody></table></div>`
      : `<div class="empty">ຍັງບໍ່ມີລາຍການ<br><br><button class="ok" style="width:auto;padding:6px 24px" data-go="home">ເລີ່ມເຕີມເກມ</button></div>`)
  );
};
const WL = { qr: "QR", umoney: "U-Money", bank: "BANK", card: "CARD", mob: "ຄ່າໂທ", sn: "SN", code: "CODE" };
const walletV = () =>
  st.sub === "sn"
    ? snV()
    : `<div class="wgrid">${M.map((m) => `<div class="wm"><div class="wi" style="background:${m.bg};${WL[m.id].length > 5 ? "font-size:19px" : ""}">${WL[m.id]}</div><span class="wn">${m.n}</span><span class="ws">${m.s}</span>${m.f ? `<span class="wf fe">* ຄ່າທຳນຽມ ${m.f} <span>%</span></span>` : `<span class="wf fr">* ຟຣີຄ່າທຳນຽມ</span>`}<button class="wbtn" data-mt="${m.id}">ເຕີມເງິນເຂົ້າເວັບ</button></div>`).join("")}</div>`;
function snCard() {
  const f = "font-family=\"'Noto Sans Lao',sans-serif\"";
  const bars = Array.from(
    { length: 42 },
    (_, k) => `<rect x="${20 + k * 6.2}" y="146" width="${k % 3 ? 2 : 3.4}" height="22" fill="#333"/>`,
  ).join("");
  return `<svg class="snc" viewBox="0 0 300 190" role="img" aria-label="ຕົວຢ່າງໜ້າບັດເຕີມເງິນ ກ່ອງສີແດງຄືເລກບັດ 14 ຫຼັກ"><rect x="2" y="2" width="296" height="186" rx="12" fill="#fff" stroke="#d9d4ea" stroke-width="2"/><path d="M2 14a12 12 0 0 1 12-12h272a12 12 0 0 1 12 12v22H2z" fill="#ff7a00"/><text x="16" y="26" font-size="16" font-weight="700" fill="#fff" ${f}>ບັດເຕີມເງິນ</text><text x="284" y="26" text-anchor="end" font-size="13" fill="#fff" ${f}>ຕົວຢ່າງ</text><rect x="20" y="52" width="260" height="38" rx="6" fill="#c9ccd3"/><text x="150" y="78" text-anchor="middle" font-size="19" font-weight="700" letter-spacing="1" fill="#4b4f58" font-family="monospace">1234 5678 9012 34</text><rect x="13" y="45" width="274" height="52" rx="8" fill="none" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="6 3"/><text x="150" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#e11d48" ${f}>▲ ເລກບັດ 14 ຫຼັກ (ຂູດເຄືອບອອກ)</text>${bars}<text x="20" y="182" font-size="10" fill="#666" ${f}>Serial 5555 0000 0000 0</text></svg>`;
}
const snV = () => {
  const last = st.hist.find((h) => kind(h) === "topup");
  return `<button class="back" data-act="wback">← ກັບຄືນ</button><h2 class="sec" style="justify-content:center">ບັດເຕີມເງິນ (SN)</h2>
<div class="card" style="text-align:center"><p style="margin:0 0 6px">ຕົວຢ່າງໜ້າບັດ</p>${snCard()}
<div style="border:1px solid var(--line);border-radius:12px;padding:12px;text-align:left"><label for="sn" style="font-size:16px;color:var(--ink)">ເລກບັດເຕີມເງິນ 14 ໂຕ</label><input class="fld" id="sn" inputmode="numeric" maxlength="14" placeholder="XXXXXXXXXXXXXX" autocomplete="off"></div>
<p class="err" id="sne" role="alert"></p><p style="margin:-4px 0 8px;font-size:13px;color:var(--mut)">ບັດ 1 ໃບ ₭10,000 ໄດ້ຮັບ ₭6,800 (ຄ່າທຳນຽມ 32%) · ໃຊ້ໄດ້ສະເພາະເລກບັດຈຳລອງ</p>
<button class="ok" style="background:#ff5a66;border-radius:8px" data-act="snok">ຢືນຢັນ</button></div>
<div class="tl"><b class="k">TOPUP LOG</b><h3>ຕິດຕາມການເຕີມເງິນທຸກບັດໄດ້ທັນທີ</h3><p>ກວດສະຖານະ ຈຳນວນທີ່ເຕີມ ແລະ ເວລາເຕີມເງິນໄດ້ໃນບ່ອນດຽວ</p><div class="tb"><small>REFILL STATUS</small><b>${last ? "ເຕີມຄັ້ງລ່າສຸດ +" + fmt(last.a) + " · " + last.t : "ຍັງບໍ່ມີການເຕີມເງິນຍ້ອນຫຼັງ"}</b><button data-act="snlog">ເບິ່ງປະຫວັດ</button></div></div>`;
};
function cardGrid() {
  const q = st.cq.trim().toLowerCase();
  const L = P.map((p, i) => [p, i]).filter(
    ([p]) => (st.cc === "all" || p.c === st.cc) && (!q || p.n.toLowerCase().includes(q) || p.s.includes(q)),
  );
  return L.length
    ? L.map(
        ([p, i]) =>
          `<div class="vi"><span>${p.e}</span><b>${p.n}</b><small>${p.s}</small><small>ລາຄາ ${fmt(p.p)}</small><button data-v="${i}">ຊື້</button></div>`,
      ).join("")
    : `<div class="empty" style="grid-column:1/-1">ບໍ່ພົບບັດທີ່ຄົ້ນຫາ</div>`;
}
const cardsV =
  () => `<h2 class="sec">💳 ບັດເກມ</h2><input class="fld" id="cs" type="search" placeholder="ຄົ້ນຫາບັດ" value="${st.cq.replace(/"/g, "&quot;")}" autocomplete="off" aria-label="ຄົ້ນຫາບັດ">
<div class="pm" style="margin:10px 0">${CATS.map((c) => `<button class="chipb" data-cc="${c[0]}" aria-pressed="${st.cc === c[0]}">${c[1]}</button>`).join("")}</div><div class="vg" id="cg">${cardGrid()}</div>`;
const msgV = () =>
  `<h2 class="sec">✉️ ຂໍ້ຄວາມ</h2>` +
  (st.msgs.length
    ? `<button class="ok alt" style="margin-bottom:10px" data-act="readall">ອ່ານທັງໝົດ</button>` +
      st.msgs
        .map(
          (m, i) =>
            `<button class="li ms" data-mi="${i}" style="width:100%;border:0"><div><b>${m.r ? "" : "🔴 "}${m.title}</b><small>${m.t}</small><span>${m.body}</span></div></button>`,
        )
        .join("")
    : `<div class="empty">ຍັງບໍ່ມີຂໍ້ຄວາມ</div>`);
const meV = () => {
  const t = tier(),
    nx = TIERS.find((x) => x[0] > st.spent);
  return `<div class="bn" style="background-image:linear-gradient(rgba(0,0,0,.12),rgba(0,0,0,.28)),url(${PBN});background-size:cover;background-position:50% 55%"><span class="tg">${t[2]} ${t[1]}</span></div>
<div class="pf"><button class="pa" data-act="avatar" aria-label="ປ່ຽນຮູບໂປຣໄຟລ໌">${avH(st.av)}<i>📷</i></button><b>${st.user.name}</b><small>${st.user.phone}</small><span class="tg2">${t[2]} ລະດັບ ${t[1]}</span></div>
<div class="card info"><p><span>#</span>ໄອດີ<b>#${st.uid.replace("CB-", "")}</b></p><p><span>📞</span>ເບີໂທ<b>${st.user.phone}</b></p><p><span>👛</span>ຍອດເງິນ<b>${fmt(st.bal)}</b></p><p class="hl"><span>👑</span>ສະຖານະ<b>${t[1]} · ໂບນັດ ${t[3]}%</b></p>${nx ? `<small style="color:va// รหัสผ่านเข้าหน้าแอดมิน (เปลี่ยนได้ตามต้องการ)
const ADMIN_PIN = "1234";

// เปิดหน้าต่างแอดมินพร้อมเช็กรหัสผ่าน
function openAdminPanel() {
  const pin = prompt("กรุณาใส่รหัสผ่านแอดมิน:");
  if (pin !== ADMIN_PIN) {
    alert("❌ รหัสผ่านไม่ถูกต้อง!");
    return;
  }
  document.getElementById("adminModal").style.display = "block";
  renderAdminOrders();
}

// ปิดหน้าต่างแอดมิน
function closeAdminPanel() {
  document.getElementById("adminModal").style.display = "none";
}

// ฟังก์ชันปรับยอดเครดิตให้ลูกค้า (หรือบัญชีตัวเอง)
function adminAdjustCredit() {
  const target = document.getElementById("adminTargetUser").value.trim();
  const amount = parseInt(document.getElementById("adminCreditAmount").value);

  if (!target || isNaN(amount)) {
    alert("⚠️ กรุณากรอกข้อมูลให้ครบถ้วน");
    return;
  }

  // ดึงข้อมูลบัญชีปัจจุบันจากระบบ (ปรับชื่อคีย์ให้ตรงกับตัวแปร state ใน app.js เดิม)
  // สมมติว่าตัวแปรหลักใน app.js ชื่อ st (อ้างอิงจากโค้ดเดิมของคุณ)
  if (typeof st !== "undefined") {
    if (st.phone === target || st.id === target || target === "me") {
      st.bal = (st.bal || 0) + amount;
      if (st.bal < 0) st.bal = 0; // ป้องกันยอดติดลบ
      
      // บันทึกและอัปเดตหน้าจอ (เรียกใช้ฟังก์ชันเซฟเดิมของเว็บถ้ามี)
      if (typeof save === "function") save();
      if (typeof render === "function") render();
      
      alert(`✅ ปรับยอดเงินสำเร็จ! ยอดคงเหลือปัจจุบัน: ₭${st.bal.toLocaleString()}`);
      document.getElementById("adminCreditAmount").value = "";
    } else {
      alert("❌ ไม่พบเบอร์โทรหรือ ID นี้ในระบบจำลองเครื่องนี้ (ลองใส่คำว่า me หรือเบอร์ที่ล็อกอินอยู่)");
    }
  }
}

// ฟังก์ชันแสดงรายการออเดอร์ในหน้าแอดมิน
function renderAdminOrders() {
  const listEl = document.getElementById("adminOrderList");
  listEl.innerHTML = "";

  // ดึงประวัติรายการจากตัวแปร st.tx (หรือเปลี่ยนเป็นชื่อตัวแปรเก็บประวัติใน app.js ของคุณ)
  const orders = (typeof st !== "undefined" && st.tx) ? st.tx : [];

  if (orders.length === 0) {
    listEl.innerHTML = `<p style="color:#888; text-align:center;">ยังไม่มีรายการออเดอร์ในขณะนี้</p>`;
    return;
  }

  orders.forEach((item, index) => {
    const isDone = item.status === "สำเร็จ" || item.status === "done";
    const statusColor = isDone ? "#10b981" : "#f59e0b";
    const statusText = isDone ? "✅ สำเร็จแล้ว" : "⏳ รอดำเนินการ";

    const card = document.createElement("div");
    card.style.cssText = "background:#151521; padding:12px; border-radius:10px; border:1px solid #333; display:flex; justify-content:space-between; align-items:center;";
    
    card.innerHTML = `
      <div>
        <div style="font-weight:bold; font-size:14px;">${item.title || item.game || "รายการเติมเงิน"}</div>
        <div style="font-size:12px; color:#aaa;">จำนวน: ₭${(item.amount || 0).toLocaleString()} | ไอดี: ${item.target || "-"}</div>
        <div style="font-size:12px; color:${statusColor}; margin-top:4px;">สถานะ: ${statusText}</div>
      </div>
      <div>
        ${!isDone ? `<button onclick="confirmOrder(${index})" style="background:#3b82f6; color:white; border:none; padding:8px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">ยืนยัน</button>` : ""}
      </div>
    `;
    listEl.appendChild(card);
  });
}

// ฟังก์ชันกดยืนยันออเดอร์
function confirmOrder(index) {
  if (typeof st !== "undefined" && st.tx && st.tx[index]) {
    st.tx[index].status = "สำเร็จ";
    if (typeof save === "function") save();
    if (typeof render === "function") render();
    renderAdminOrders();
    alert("✅ ยืนยันออเดอร์เรียบร้อยแล้ว!");
  }
}

