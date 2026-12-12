// ===== Embers rising from the sacred fire =====
(() => {
  const canvas = document.getElementById("embers");
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, embers = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function makeEmber(startAnywhere) {
    return {
      x: Math.random() * w,
      y: startAnywhere ? Math.random() * h : h + 10,
      r: Math.random() * 2.2 + 0.4,
      vy: Math.random() * 0.6 + 0.2,
      vx: (Math.random() - 0.5) * 0.3,
      life: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.7 ? 40 : 10,
    };
  }

  function init() {
    resize();
    const count = Math.min(120, Math.floor((w * h) / 14000));
    embers = Array.from({ length: count }, () => makeEmber(true));
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (const e of embers) {
      e.y -= e.vy;
      e.life += 0.03;
      e.x += e.vx + Math.sin(e.life) * 0.3;
      if (e.y < -10) Object.assign(e, makeEmber(false));
      const alpha = 0.35 + Math.sin(e.life * 2) * 0.3;
      ctx.beginPath();
      ctx.fillStyle = `hsla(${e.hue}, 90%, 60%, ${alpha})`;
      ctx.shadowColor = `hsla(${e.hue}, 100%, 55%, 1)`;
      ctx.shadowBlur = 8;
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", resize);
  init();
  if (!reduced) tick();
})();

// ===== The All-Seeing Eye follows you =====
(() => {
  const pupil = document.querySelector(".eye-pupil");
  const eye = document.querySelector(".eye");
  if (!pupil || !eye) return;
  window.addEventListener("mousemove", (ev) => {
    const r = eye.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = ev.clientX - cx;
    const dy = ev.clientY - cy;
    const dist = Math.min(1, Math.hypot(dx, dy) / 400);
    const angle = Math.atan2(dy, dx);
    pupil.style.transform = `translate(${Math.cos(angle) * 14 * dist}px, ${Math.sin(angle) * 9 * dist}px)`;
  });
})();

// ===== Scroll reveal =====
(() => {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
})();

// ===== The Oracle =====
(() => {
  const orb = document.getElementById("orb");
  const out = document.getElementById("prophecy");
  const prophecies = [
    "Kevin foresees… a snack in your near future.",
    "The stars align. Kevin does not care.",
    "You will receive a message. It will say 'lol'.",
    "Great fortune awaits. Not for you. For Kevin.",
    "Beware the ides of… whenever Kevin is hungry.",
    "The prophecy is unclear. Kevin was half asleep.",
    "Ask again later. Kevin is gaming.",
    "Yes. Wait, no. Actually, maybe. Kevin has spoken.",
    "Thou shalt find thy lost item in the last place thou lookest. Obviously.",
    "A tall, dark stranger approaches. It's Kevin. He wants your chips.",
    "Your wifi shall be blessed with full bars. For eleven seconds.",
    "The Kevin sees all. Except his own keys.",
    "Today is a good day to do absolutely nothing. Kevin approves.",
    "Kevin has heard your prayer. Kevin has left you on read.",
  ];
  let last = -1;

  function prophesy() {
    let i;
    do { i = Math.floor(Math.random() * prophecies.length); } while (i === last);
    last = i;
    orb.classList.remove("shake");
    void orb.offsetWidth;
    orb.classList.add("shake");
    out.style.opacity = 0;
    setTimeout(() => {
      out.textContent = prophecies[i];
      out.style.opacity = 1;
    }, 400);
  }

  orb.addEventListener("click", prophesy);
  orb.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); prophesy(); }
  });
})();

// ===== Join the Flock =====
(() => {
  const btn = document.getElementById("joinBtn");
  const msg = document.getElementById("joinMsg");
  const counter = document.getElementById("followers");
  let count = parseInt(localStorage.getItem("kc_followers") || "3", 10);
  counter.textContent = count;

  const responses = [
    "WELCOME, CHOSEN ONE. Kevin has been notified. (Kevin has not been notified.)",
    "You have already pledged. Kevin appreciates the enthusiasm. Mildly.",
    "Okay that's enough pledging. Kevin is getting uncomfortable.",
    "Please. He's just a guy.",
  ];
  let presses = 0;

  btn.addEventListener("click", () => {
    if (presses === 0) {
      count += 1;
      localStorage.setItem("kc_followers", count);
      counter.textContent = count;
    }
    msg.textContent = responses[Math.min(presses, responses.length - 1)];
    presses++;
    const flash = document.createElement("div");
    flash.className = "flash";
    document.body.appendChild(flash);
    setTimeout(() => flash.remove(), 1300);
  });
})();

document.getElementById("year").textContent = new Date().getFullYear();
