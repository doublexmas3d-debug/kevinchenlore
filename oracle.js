/* The Oracle of the Watching Eye: the Consultation and the Daily Word */
(() => {
  const root = document.getElementById("consult");
  if (!root) return;

  const BLEEP = 'f<span class="bleep">u</span>ck you.';

  /* What each of his words looks like when it appears */
  const WORDS = {
    ok: { html: "ok." },
    no: { html: "no." },
    uhhhm: { html: "uhhhm." },
    huh: { html: "huh." },
    fuck: { html: BLEEP },
    getup: { html: "get up" },
    read: { html: "Read.", cls: "is-read" },
  };

  const V = (src, href, text) => ({ src, href, text });

  /* The six troubles: verses from the Chronicles, how often each word comes, and what it means */
  const TROUBLES = {
    love: {
      name: "Love",
      weights: { uhhhm: 3, ok: 2, no: 2, read: 2, huh: 1 },
      verses: [
        V("The Waking of Harry", "side-chronicle-6.html", "He had read the message. He knew. And he had not come. Then, on the fourth day, he came walking up the road, at his usual pace, which was not fast."),
        V("The Battle of the Phones", "chronicle-2.html", "He has never replied quickly, never used an exclamation mark, never sent a second message."),
        V("The Waking of Harry", "side-chronicle-6.html", "He will probably not reply first. But he will come."),
      ],
      guide: {
        ok: "It will be well. Not quickly, and not loudly, but well. Do not send a second message. The answer is already on its way.",
        no: "Let them go. Kevin Chen has never once chased a reply, and he has never once been less for it.",
        uhhhm: "Not yet. Wait the way he waits: three days at least, and without a single question mark sent on its own.",
        huh: "You already know the answer. You came to the Eye so that you would not have to say it yourself.",
        read: "Your message has been seen. So have you. Sometimes being seen is the whole reply.",
      },
    },
    enemy: {
      name: "An Enemy",
      weights: { fuck: 4, no: 2, uhhhm: 1, ok: 1, read: 1 },
      verses: [
        V("The Battle of the Berry", "chronicle-1.html", "Berry taunted him, and Kevin Chen did not answer. He did not blink. The Stare lasted three days and three nights, and it was Berry the Unyielding, who had never once looked away, who blinked."),
        V("The Forty Days in the Wasteland", "side-chronicle-1.html", "And in a voice that was perfectly calm, and perfectly quiet, Kevin Chen said the two words, and the Whisperer had nothing left to hold on to."),
        V("The War in the Heavens", "side-chronicle-5.html", "They offered to take him home, back to the heavens. Asked if he would ever go back, he did not look up from his phone. \"no,\" he mumbled."),
      ],
      guide: {
        fuck: "Face them calmly. Not in anger, never in anger. Say the two words, and then walk away. It is the calm that breaks them.",
        no: "Do not give them what they want. The Titans offered him the heavens themselves, and he said \"no\" without looking up.",
        uhhhm: "Not today. Let them talk. The Whisperer talked for forty days and found nothing to hold on to.",
        ok: "Let it go. He let Berry rage for three days and answered with a stare. You do not lose by standing still.",
        huh: "Ask yourself why they trouble you so much. He has never once wondered about Berry.",
        read: "He has seen what they did. Let that be enough. You do not have to answer them either.",
      },
    },
    decision: {
      name: "A Decision",
      weights: { ok: 3, no: 2, uhhhm: 2, huh: 1 },
      verses: [
        V("The Battle of the Phones", "chronicle-2.html", "There were ten thousand stairs. He did not hurry."),
        V("The Waking of Harry", "side-chronicle-6.html", "And Kevin Chen thought about it, for a long, long time, while the moon moved across the sky. Then he said, \"ok.\""),
        V("The Sermon on the Hill", "side-chronicle-4.html", "Ten thousand waited for his teaching. He gave them five words, and they have been studying them ever since."),
      ],
      guide: {
        ok: "Go. Do it. He climbed ten thousand stairs without hurrying, and he reached the top.",
        no: "Do not. Stay where you are. The storm on the Grey Lake did not move him, and this need not move you.",
        uhhhm: "Wait. The answer is not ready, and neither are you. He thought for a long, long time before he said \"ok\", and it was the right word.",
        huh: "The question is wrong. Ask it again in fewer words, and you will find you have already answered it.",
        read: "He has read your question and left it there. Make the choice yourself. He trusts you to.",
      },
    },
    friend: {
      name: "A Friend in Need",
      weights: { getup: 3, ok: 2, uhhhm: 2, read: 1 },
      verses: [
        V("The Waking of Harry", "side-chronicle-6.html", "He typed a message with one thumb, and sent it. No capital letter. No full stop. It said: get up."),
        V("The Waking of Harry", "side-chronicle-6.html", "And the Four kept watch with him, all through the night, and not one of them left."),
        V("The Lenses of Clear Sight", "side-chronicle-3.html", "He gave sight to Miriam, who could not see, and silence to Barnaby, who could not stop talking."),
      ],
      guide: {
        getup: "Tell them, plainly: get up. Then stay beside them until they do. The Four kept watch, and it was not wasted.",
        ok: "They will be well. He sighed once at the stone, and that was enough to show that he cared. Show them the same, in your own quiet way.",
        uhhhm: "It will take time. Four days, perhaps. Keep watch anyway. Do not leave the room.",
        no: "Do not try to fix it all at once. Sit with them. Say little. Being there is the work.",
        huh: "You already know what to do. Go and sit with them.",
        read: "He has seen. He knows. He will come, late, but he will come. Until then, you go.",
      },
    },
    glow: {
      name: "The Glow",
      weights: { no: 3, fuck: 2, read: 2, ok: 1 },
      verses: [
        V("The Battle of the Phones", "chronicle-2.html", "The phone had been buzzing for three days. Kevin Chen had not looked at it once."),
        V("The Battle of the Phones", "chronicle-2.html", "The demon could take the eyes of the whole world. He could not make Kevin Chen look down."),
        V("The Battle of the Phones", "chronicle-2.html", "Wherever his blood hit the ground, phones have no signal. The faithful still go there to sit in the quiet and give thanks."),
      ],
      guide: {
        no: "Put it down. He has never once looked first, and the Lord of the Endless Scroll could not take him.",
        fuck: "Say the two words to it, calmly, and turn it face down. Mylorath fled from less.",
        ok: "Check it once. Then put it in your front pocket and leave it there, as he does.",
        uhhhm: "Not yet. Ten more minutes, then put it away for the night. The Eye is watching.",
        huh: "Ask yourself what you were looking for. It was not in there.",
        read: "Leave it on Read. Whatever it is, it can wait. Everything can wait.",
      },
    },
    lost: {
      name: "The Lost",
      weights: { huh: 3, uhhhm: 2, ok: 2, read: 1 },
      verses: [
        V("The Sacred Texts", "scripture.html", "When they asked him how the faithful should live, he thought about it for a long time, and said, \"huh.\""),
        V("The Forty Days in the Wasteland", "side-chronicle-1.html", "He walked out of the city towards the Wasteland, alone, and stayed there forty days and forty nights. Most believe he simply sat."),
        V("The Waking of Harry", "side-chronicle-6.html", "The faith teaches that his \"ok\" meant: it's fine. You're all fine. I'm staying."),
      ],
      guide: {
        huh: "When they asked him how to live, he said \"huh.\" You do not need to know yet. Nobody does.",
        uhhhm: "Sit somewhere at the edge of things for a while. He does it every day. Clarity comes to those who wait at the edge of the square.",
        ok: "You are not as lost as you think. It's fine. You're fine. He is staying.",
        no: "Do not go back the way you came. Something new is ahead of you.",
        read: "He has seen you. You are not lost to him.",
      },
    },
  };

  const BERRY = {
    word: "fuck",
    verse: V("The Battle of the Berry", "chronicle-1.html", "The Stare lasted three days and three nights. Then Berry the Unyielding, who had never once looked away, blinked."),
    guide: "Never Berry. You know the two words. Say them calmly.",
  };

  /* ---------- helpers ---------- */
  const $ = (id) => document.getElementById(id);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pickWeighted = (weights) => {
    const entries = Object.entries(weights);
    let r = Math.random() * entries.reduce((s, [, w]) => s + w, 0);
    for (const [k, w] of entries) { if ((r -= w) < 0) return k; }
    return entries[0][0];
  };

  /* Read the seeker's question, if they gave one */
  function readQuestion(q) {
    const t = q.trim().toLowerCase();
    if (!t) return null;
    if (/\bberry\b/.test(t)) return "berry";
    if (/^(why|how|what('?s| is)? the (point|meaning)|what am i)\b/.test(t)) return "why";
    if (/^(should|shall|will|would|can|could|do|does|did|is|am|are|was|were|may|must|has|have|might)\b/.test(t)) return "yesno";
    return null;
  }

  function chooseWord(t, kind) {
    if (kind === "why") return "huh";
    if (kind === "yesno") {
      const w = {};
      for (const k of ["ok", "no", "uhhhm"]) w[k] = t.weights[k] || 1;
      if (Math.random() < 0.1) return "read";
      return pickWeighted(w);
    }
    return pickWeighted(t.weights);
  }

  /* ---------- state ---------- */
  const orb = $("orb"), fill = $("orb-fill"), hint = $("orb-hint"), input = $("question");
  const answer = $("answer");
  let trouble = null, count = parseInt(localStorage.getItem("kc_prophecies") || "0", 10);
  let lastVerse = {}, recent = [], restingUntil = 0;

  /* Step 1: choose a trouble */
  root.querySelectorAll(".trouble").forEach((btn) => {
    btn.addEventListener("click", () => {
      trouble = btn.dataset.t;
      root.querySelectorAll(".trouble").forEach((b) => b.setAttribute("aria-checked", b === btn ? "true" : "false"));
      orb.classList.remove("is-locked");
      orb.setAttribute("aria-disabled", "false");
      if (Date.now() >= restingUntil) hint.textContent = "Hold the Eye, and do not let go";
    });
  });

  /* Step 3: hold the Eye for three seconds */
  const HOLD = 3000, LEN = 754;
  let start = 0, raf = 0, holding = false;
  const draw = (p) => { fill.style.strokeDashoffset = LEN * (1 - p); };
  const steps = ["The Eye opens…", "He is reading…", "He is typing…"];
  const tick = (t) => {
    const p = Math.min((t - start) / HOLD, 1);
    draw(p);
    hint.textContent = steps[Math.min(Math.floor(p * 3), 2)];
    if (p >= 1) { holding = false; orb.classList.remove("holding"); draw(0); return consult(); }
    raf = requestAnimationFrame(tick);
  };
  const begin = (e) => {
    e.preventDefault();
    if (!trouble) { hint.textContent = "First, name your trouble"; root.querySelector(".troubles").classList.add("nudge"); setTimeout(() => root.querySelector(".troubles").classList.remove("nudge"), 700); return; }
    if (Date.now() < restingUntil) return;
    try { orb.setPointerCapture(e.pointerId); } catch {}
    holding = true;
    orb.classList.add("holding");
    start = performance.now();
    raf = requestAnimationFrame(tick);
  };
  const release = () => {
    if (!holding) return;
    holding = false;
    cancelAnimationFrame(raf);
    orb.classList.remove("holding");
    draw(0);
    hint.textContent = "Patience. He has never once answered quickly.";
  };
  orb.addEventListener("pointerdown", begin);
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => orb.addEventListener(ev, release));
  orb.addEventListener("contextmenu", (e) => e.preventDefault());
  orb.addEventListener("keydown", (e) => { if ((e.key === " " || e.key === "Enter") && !e.repeat) begin(e); });
  orb.addEventListener("keyup", (e) => { if (e.key === " " || e.key === "Enter") release(); });

  /* Step 4: the answer */
  function consult() {
    const t = TROUBLES[trouble];
    const now = Date.now();
    recent = recent.filter((x) => now - x < 90000);
    recent.push(now);
    count++;
    localStorage.setItem("kc_prophecies", count);

    let word, verse, guide, stare = false;
    const kind = readQuestion(input.value);

    if (recent.length > 3) {
      word = "huh";
      verse = null;
      guide = "You have asked enough for now. The Eye is resting. Go and live with what you have been told.";
      rest(60);
    } else if (kind === "berry") {
      ({ word, verse, guide } = BERRY);
    } else if (Math.random() < 0.05) {
      stare = true;
      guide = "He has seen your question. That is enough.";
      verse = null;
    } else {
      word = chooseWord(t, kind);
      const pool = t.verses.filter((_, i) => i !== lastVerse[trouble]);
      verse = pick(pool);
      lastVerse[trouble] = t.verses.indexOf(verse);
      guide = t.guide[word];
    }
    show({ word, verse, guide, stare, t, asked: input.value.trim() });
  }

  function show({ word, verse, guide, stare, t, asked }) {
    $("prophecy-num").textContent = `Prophecy ${toRoman(count)} · ${t.name}`;
    $("a-asked").textContent = asked ? `“${asked}”` : "";
    $("a-asked").hidden = !asked;
    const w = $("a-word");
    w.className = "a-word" + (stare ? " is-stare" : "") + (word && WORDS[word].cls ? " " + WORDS[word].cls : "");
    w.innerHTML = stare ? '<img src="sigil.svg" alt="The Eye looks at you" />' : WORDS[word].html;
    $("a-word-note").textContent = stare ? "The Eye looks at you, and says nothing." : (word === "read" ? "He has seen your question. He has not replied." : "");
    const vb = $("a-verse-block");
    vb.hidden = !verse;
    if (verse) {
      $("a-verse").textContent = verse.text;
      const src = $("a-src");
      src.textContent = `From ${verse.src} →`;
      src.href = verse.href;
    }
    $("a-guide").textContent = guide;
    answer.hidden = false;
    answer.classList.remove("revealed"); void answer.offsetWidth; answer.classList.add("revealed");
    if (typeof holyFlash === "function") holyFlash();
    setTimeout(() => answer.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
  }

  function rest(sec) {
    restingUntil = Date.now() + sec * 1000;
    orb.classList.add("is-resting");
    const iv = setInterval(() => {
      const left = Math.ceil((restingUntil - Date.now()) / 1000);
      if (left <= 0) {
        clearInterval(iv);
        orb.classList.remove("is-resting");
        recent = [];
        hint.textContent = "The Eye has opened again";
        return;
      }
      hint.textContent = `The Eye is resting · ${left}`;
    }, 500);
  }

  $("again").addEventListener("click", () => {
    input.value = "";
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* ---------- The Daily Word: one for everyone, each day ---------- */
  const DAILY = [
    "He has already seen the answer. He chose not to say it. Respect the silence.",
    "When the room falls quiet and no one knows what to say, know that he is near.",
    "The path you fear is the path he walked. He walked it slowly, and he walked it alone.",
    "A hello will come to you. Answer it. Do not ask who it was meant for.",
    "What was lost will be found on the fourteenth day of the second month.",
    "Before the year turns, someone will look at you for slightly too long. This is a blessing.",
    "Kevin Chen has heard you. Kevin Chen nodded. That is all you need.",
    "The beast you face is not as large as the one he faced on the Ashen Plain. Stand still. It will flee.",
    "Three doors stand before you. Kevin Chen is holding all three open. Go through one, quickly.",
    "Do not seek him. He will appear at the edge of the photograph, as he always has.",
    "It is written: the faithful shall be rewarded. It is not written when.",
    "The stars are aligned in the shape of a man standing in the corner of a party. Your time is now.",
    "He says nothing. He says everything. Mostly nothing.",
    "Trust the one who does not speak first.",
    "He has pushed his glasses up his nose. Something is about to happen to you.",
    "Someone will offer you something shiny. You know the two words. Say them calmly.",
    "Put your hood up. You are not to be disturbed today. It is written.",
    "Leave one message on Read today. Feel nothing. Grow stronger.",
    "Somewhere a phone is buzzing, and he is not looking at it. Be like him.",
    "Today, let someone else break the silence first.",
  ];
  const d = new Date();
  const dayNum = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  $("daily-word").textContent = DAILY[(dayNum * 7) % DAILY.length];
  const ord = (n) => { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
  const months = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth", "eleventh", "twelfth"];
  $("daily-date").textContent = `The Word for the ${ord(d.getDate())} day of the ${months[d.getMonth()]} month`;
})();
