/* =========================================================
   The Sacred Lore of Kevin Chen — shared temple script
   ========================================================= */

const PAGES = [
  { href: "index.html", id: "home", label: "The Temple" },
  { href: "scripture.html", id: "scripture", label: "Sacred Texts" },
  { href: "chronicles.html", id: "chronicles", label: "Chronicles" },
  { href: "tenets.html", id: "tenets", label: "Tenets" },
  { href: "prayers.html", id: "prayers", label: "Prayers" },
  { href: "relics.html", id: "relics", label: "Relics" },
  { href: "oracle.html", id: "oracle", label: "The Oracle" },
  { href: "order.html", id: "order", label: "The Order" },
  { href: "oath.html", id: "oath", label: "The Oath" },
];

/* The Book of the Sworn lives in a public Supabase table.
   The anon key below is public by design: the table only allows reading and adding names. */
const BOOK = { url: "", key: "" };

/* Visitor counter: GoatCounter (dashboard at https://kevinchenlore.goatcounter.com) */
(() => {
  if (location.hostname !== "kevinchenlore.pro" && location.hostname !== "www.kevinchenlore.pro") return;
  const gc = document.createElement("script");
  gc.async = true;
  gc.src = "https://gc.zgo.at/count.js";
  gc.dataset.goatcounter = "https://kevinchenlore.goatcounter.com/count";
  document.head.appendChild(gc);
})();

const current = document.body.dataset.page || "home";
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Background layers, nav and footer ---------- */
(() => {
  const bg = `
    <canvas id="embers" aria-hidden="true"></canvas>
    <div class="bg-glow" aria-hidden="true"></div>
    <img class="bg-sigil" src="sigil.svg" alt="" aria-hidden="true" />
    <div class="vignette" aria-hidden="true"></div>
    <div class="grain" aria-hidden="true"></div>`;

  const links = PAGES.map(
    (p) => `<li><a href="${p.href}"${p.id === current ? ' class="active" aria-current="page"' : ""}>${p.label}</a></li>`
  ).join("");

  const nav = `
    <nav class="nav" aria-label="Main">
      <a href="index.html" class="nav-mark"><img src="sigil.svg" alt="" />KEVIN CHEN</a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav-links">Menu</button>
      <ul id="nav-links">${links}</ul>
    </nav>`;

  const footer = `
    <footer class="footer">
      <img src="sigil.svg" alt="" />
      <p class="footer-mark">Kevin Chen Watches Over Us</p>
      <ul class="footer-links">${PAGES.map((p) => `<li><a href="${p.href}">${p.label}</a></li>`).join("")}</ul>
      <p class="tiny">The Sacred Lore of Kevin Chen is a work of devotion.</p>
      <p class="tiny">&copy; ${new Date().getFullYear()} kevinchenlore.pro &mdash; Year ${yearsSinceComing()} of the Lore</p>
      <p class="tiny footer-credit">Created by Atul Kabra</p>
    </footer>`;

  document.body.insertAdjacentHTML("afterbegin", bg + nav);
  document.body.insertAdjacentHTML("beforeend", footer);

  const toggle = document.querySelector(".nav-toggle");
  const list = document.getElementById("nav-links");
  toggle.addEventListener("click", () => {
    const open = list.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Close" : "Menu";
  });
})();

function yearsSinceComing() {
  // Years of the Lore are reckoned from the founding of this temple (2026 = Year I).
  return toRoman(Math.max(1, new Date().getFullYear() - 2025));
}

/* ---------- Rising embers ---------- */
(() => {
  const canvas = document.getElementById("embers");
  const ctx = canvas.getContext("2d");
  let w, h, embers = [];

  const resize = () => { w = canvas.width = innerWidth; h = canvas.height = innerHeight; };
  const make = (anywhere) => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : h + 10,
    r: Math.random() * 2.2 + 0.4,
    vy: Math.random() * 0.6 + 0.2,
    vx: (Math.random() - 0.5) * 0.3,
    life: Math.random() * Math.PI * 2,
    hue: Math.random() < 0.7 ? 42 : 8,
  });

  resize();
  embers = Array.from({ length: Math.min(130, Math.floor((w * h) / 13000)) }, () => make(true));
  addEventListener("resize", resize);

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const e of embers) {
      e.y -= e.vy; e.life += 0.03; e.x += e.vx + Math.sin(e.life) * 0.3;
      if (e.y < -10) Object.assign(e, make(false));
      ctx.beginPath();
      ctx.fillStyle = `hsla(${e.hue}, 90%, 62%, ${0.35 + Math.sin(e.life * 2) * 0.3})`;
      ctx.shadowColor = `hsla(${e.hue}, 100%, 55%, 1)`;
      ctx.shadowBlur = 8;
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  if (!reduced) tick();
})();

/* ---------- Scroll reveal ---------- */
(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();

function holyFlash() {
  const f = document.createElement("div");
  f.className = "flash";
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1500);
}

/* ---------- The Gate (home, once per visit) ---------- */
(() => {
  const gate = document.getElementById("gate");
  if (!gate) return;
  if (sessionStorage.getItem("kc_entered")) { gate.remove(); return; }
  document.body.style.overflow = "hidden";
  gate.querySelector("button").addEventListener("click", () => {
    sessionStorage.setItem("kc_entered", "1");
    holyFlash();
    gate.classList.add("open");
    document.body.style.overflow = "";
    setTimeout(() => gate.remove(), 1500);
  });
})();

/* ---------- Countdown to the Day of the Coming (14 February) ---------- */
(() => {
  const el = document.getElementById("countdown");
  if (!el) return;
  const note = document.getElementById("countdown-note");

  function update() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 1, 14);
    const end = new Date(now.getFullYear(), 1, 15);
    if (now >= target && now < end) {
      el.innerHTML = `<div style="min-width:280px"><strong>TODAY</strong><span>The Day of the Coming is upon us</span></div>`;
      if (note) note.textContent = "Rejoice. On this day, Kevin Chen came down among us.";
      return;
    }
    if (now >= end) target = new Date(now.getFullYear() + 1, 1, 14);
    let s = Math.floor((target - now) / 1000);
    const d = Math.floor(s / 86400); s %= 86400;
    const hr = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60); s %= 60;
    el.innerHTML = [[d, "Days"], [hr, "Hours"], [m, "Minutes"], [s, "Seconds"]]
      .map(([n, l]) => `<div><strong>${String(n).padStart(2, "0")}</strong><span>${l}</span></div>`).join("");
  }
  update();
  setInterval(update, 1000);
})();

/* ---------- Relic modal ---------- */
(() => {
  const modal = document.getElementById("modal");
  if (!modal) return;
  const title = modal.querySelector("h3");
  const body = modal.querySelector(".modal-body");
  const close = () => modal.classList.remove("open");

  document.querySelectorAll(".relic").forEach((r) => {
    const open = () => {
      title.innerHTML = r.querySelector("h3").innerHTML;
      body.innerHTML = r.querySelector("template").innerHTML;
      modal.classList.add("open");
      modal.querySelector(".modal-close").focus();
    };
    r.addEventListener("click", open);
    r.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  modal.querySelector(".modal-close").addEventListener("click", close);
  addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
})();

/* ---------- The Oracle ---------- */
(() => {
  const orb = document.getElementById("orb");
  if (!orb) return;
  const out = document.getElementById("prophecy");
  const num = document.getElementById("prophecy-num");
  const input = document.getElementById("question");

  const prophecies = [
    "He has already seen the answer. He chose not to say it. Respect the silence.",
    "When the room falls quiet and no one knows what to say, know that he is near.",
    "The path you fear is the path he walked. He walked it awkwardly, and he walked it alone.",
    "Yes. But not in the way you hoped.",
    "No. And Kevin Chen is sorry, in his own way, which you will not notice.",
    "A hello will come to you. Answer it. Do not ask who it was meant for.",
    "What was lost will be found on the fourteenth day of the second month.",
    "Before the year turns, someone will look at you for slightly too long. This is a blessing.",
    "Kevin Chen has heard you. Kevin Chen nodded. That is all you need.",
    "The beast you face is not as large as the one he faced on the Ashen Plain. Stand still. Be strange. It will flee.",
    "Your question is unworthy. Ask again, and this time mean it.",
    "Three doors stand before you. Kevin Chen is holding all three open. Go through one, quickly.",
    "The answer lies in the space between a hello and an answer. Wait there.",
    "Do not seek him. He will appear at the edge of the photograph, as he always has.",
    "It is written: the faithful shall be rewarded. It is not written when.",
    "The stars are aligned in the shape of a man standing in the corner of a party. Your time is now.",
    "He says nothing. He says everything. Mostly nothing.",
    "Trust the one who does not speak first.",
    "uhhhm.",
    "ok.",
    "He has pushed his glasses up his nose. Something is about to happen to you.",
    "Someone will offer you something shiny. You know the two words. Say them calmly.",
    "Put your hood up. You are not to be disturbed today. It is written.",
  ];
  let last = -1, count = parseInt(localStorage.getItem("kc_prophecies") || "0", 10);

  function prophesy() {
    let i;
    do { i = Math.floor(Math.random() * prophecies.length); } while (i === last);
    last = i;
    count++;
    localStorage.setItem("kc_prophecies", count);
    orb.classList.remove("shake"); void orb.offsetWidth; orb.classList.add("shake");
    out.style.opacity = 0;
    setTimeout(() => {
      out.textContent = prophecies[i];
      num.textContent = `Prophecy ${toRoman(count)} has been revealed unto you`;
      out.style.opacity = 1;
      if (input) input.value = "";
    }, 700);
  }
  orb.addEventListener("click", prophesy);
  orb.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); prophesy(); } });
  if (input) input.addEventListener("keydown", (e) => { if (e.key === "Enter") prophesy(); });
})();

function toRoman(n) {
  const map = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  let out = "";
  for (const [v, s] of map) while (n >= v) { out += s; n -= v; }
  return out || "N";
}

/* ---------- The Oath, certificate and Book of the Sworn ---------- */
const bookReady = () => BOOK.url && BOOK.key;
const bookHeaders = () => ({ apikey: BOOK.key, Authorization: `Bearer ${BOOK.key}`, "Content-Type": "application/json" });

async function loadBook() {
  const list = document.getElementById("sworn-list");
  const count = document.getElementById("sworn-count");
  if (!list) return;
  if (!bookReady()) { count.textContent = "The Book of the Sworn is still being prepared. Return soon."; return; }
  try {
    const res = await fetch(`${BOOK.url}/rest/v1/sworn?select=name,created_at&order=created_at.asc&limit=1000`, { headers: bookHeaders() });
    if (!res.ok) throw new Error(res.status);
    const rows = await res.json();
    count.textContent = rows.length === 1 ? "One soul has sworn." : `${rows.length} souls have sworn.`;
    list.replaceChildren(...rows.map((r) => {
      const li = document.createElement("li");
      const n = document.createElement("span"); n.className = "s-name"; n.textContent = r.name;
      const d = document.createElement("span"); d.className = "s-date";
      d.textContent = new Date(r.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
      li.append(n, d);
      return li;
    }));
  } catch {
    count.textContent = "The Book could not be opened just now. Try again later.";
  }
}

(() => {
  const form = document.getElementById("oath-form");
  if (!form) return;
  const cert = document.getElementById("certificate");
  const status = document.getElementById("oath-status");
  const submit = document.getElementById("oath-submit");
  const titles = [
    "Seeker of the Quiet Way", "Initiate of the Watching Eye", "Acolyte of the First Silence",
    "Witness of the Ashen Plain", "Keeper of the Unanswered Hello", "Bearer of the Fourteen Stars",
  ];
  loadBook();

  /* The Seal: press and hold for five seconds */
  const seal = document.getElementById("seal");
  const fill = document.getElementById("seal-fill");
  const hint = document.getElementById("seal-hint");
  const rite = document.getElementById("final-rite");
  const fields = document.getElementById("final-fields");
  const HOLD = 5000, LEN = 553;
  let start = 0, raf = 0, sealed = false;
  const words = ["Hold…", "Do not let go…", "The Eye is watching…", "Almost…", "Almost…"];
  const draw = (p) => { fill.style.strokeDashoffset = LEN * (1 - p); };
  const tick = (t) => {
    const p = Math.min((t - start) / HOLD, 1);
    draw(p);
    hint.textContent = words[Math.min(Math.floor(p * 5), 4)];
    if (p >= 1) return complete();
    raf = requestAnimationFrame(tick);
  };
  const begin = (e) => {
    if (sealed) return;
    e.preventDefault();
    try { seal.setPointerCapture(e.pointerId); } catch {}
    cancelAnimationFrame(raf);
    seal.classList.add("holding");
    start = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const release = () => {
    if (sealed || !seal.classList.contains("holding")) return;
    cancelAnimationFrame(raf);
    seal.classList.remove("holding");
    draw(0);
    hint.textContent = "You let go. Begin again.";
  };
  function complete() {
    sealed = true;
    seal.classList.remove("holding");
    seal.classList.add("sealed");
    seal.setAttribute("aria-disabled", "true");
    hint.textContent = "Sworn. It cannot be undone.";
    holyFlash();
    rite.classList.remove("rite-locked");
    fields.disabled = false;
    setTimeout(() => rite.scrollIntoView({ behavior: "smooth", block: "start" }), 900);
  }
  seal.addEventListener("pointerdown", begin);
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => seal.addEventListener(ev, release));
  seal.addEventListener("contextmenu", (e) => e.preventDefault());
  seal.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) begin(e); });
  seal.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") release(); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!sealed) return;
    const name = form.name.value.trim().replace(/\s+/g, " ");
    if (name.length < 2) return;
    submit.disabled = true;
    status.textContent = "Writing your name in the Book…";
    if (bookReady()) {
      try {
        const res = await fetch(`${BOOK.url}/rest/v1/sworn`, { method: "POST", headers: { ...bookHeaders(), Prefer: "return=minimal" }, body: JSON.stringify({ name }) });
        if (!res.ok) throw new Error(res.status);
        status.textContent = "Your name is written. It cannot be unwritten.";
      } catch {
        status.textContent = "The Book would not take your name just now. Try again later.";
        submit.disabled = false;
        return;
      }
    } else {
      status.textContent = "The Book of the Sworn is still being prepared, so your name could not be written yet.";
    }
    let hash = 0;
    for (const c of name.toLowerCase()) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
    cert.querySelector(".c-name").textContent = name;
    cert.querySelector(".c-rank").textContent = titles[hash % titles.length];
    const d = new Date();
    cert.querySelector(".c-seal").textContent =
      `Sealed on the ${d.getDate()}${ordinal(d.getDate())} day of ${d.toLocaleString("en-GB", { month: "long" })}, in Year ${yearsSinceComing()} of the Lore`;
    holyFlash();
    cert.classList.add("show");
    setTimeout(() => cert.scrollIntoView({ behavior: "smooth", block: "center" }), 300);
    loadBook();
  });
  document.getElementById("print-cert")?.addEventListener("click", () => print());
})();

function ordinal(n) {
  if (n % 100 >= 11 && n % 100 <= 13) return "th";
  return ["th", "st", "nd", "rd"][n % 10] || "th";
}
