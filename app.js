const CATEGORIES = [
  {
    id: "analysis",
    label: "analysis",
    prefix: "This House Believes That",
    items: [
      "social media has made political disagreement less honest.",
      "universities should be judged by the jobs their graduates get.",
      "cancel culture is mostly a form of accountability.",
      "it is better to be kind than to be honest.",
      "artificial intelligence will widen inequality more than it reduces it.",
      "national pride does more harm than good.",
      "privacy is more important than convenience.",
      "the family is a stronger moral teacher than the school.",
      "celebrity activism is usually self-serving.",
      "failure teaches more than success.",
      "democracy is in decline in the developed world.",
      "people have a duty to have children.",
      "beauty standards do more damage than we admit.",
      "history should make us uncomfortable.",
      "meritocracy is a myth.",
    ],
  },
  {
    id: "policy",
    label: "policy",
    prefix: "This House Would",
    items: [
      "ban political advertising on social media.",
      "make voting compulsory.",
      "pay students a living wage to attend university.",
      "abolish privately funded schools.",
      "legalise all drugs.",
      "replace prison with rehabilitation for non-violent offences.",
      "require a licence to have children.",
      "break up the largest technology companies.",
      "make military service compulsory.",
      "ban homework in secondary schools.",
      "give 16-year-olds the vote.",
      "tax unhealthy food at a much higher rate.",
      "end all government funding for the arts.",
      "allow terminally ill patients to choose assisted dying.",
      "cap how much landlords can charge for rent.",
    ],
  },
  {
    id: "support",
    label: "support",
    prefix: "This House Supports",
    items: [
      "a four-day work week.",
      "the use of nuclear power.",
      "affirmative action in university admissions.",
      "the right to be forgotten online.",
      "open borders.",
      "the decline of organised religion.",
      "parents tracking their children's phones.",
      "a world with far fewer billionaires.",
      "teaching religion in public schools.",
      "athletes kneeling during national anthems.",
      "using animals in medical research.",
      "space exploration over fixing problems on Earth.",
      "arranged marriage as a legitimate choice.",
      "the idea that some jobs should not exist.",
      "boycotts as a tool of political change.",
    ],
  },
  {
    id: "regret",
    label: "regret",
    prefix: "This House Regrets",
    items: [
      "the invention of the smartphone.",
      "the rise of influencer culture.",
      "globalisation.",
      "the 24-hour news cycle.",
      "the decline of third places (cafés, parks, community halls).",
      "the emphasis on STEM over the humanities.",
      "the existence of participation trophies.",
      "the dating app.",
      "the idea of a dream job.",
      "how quickly we adopted remote work.",
      "the dominance of English as a global language.",
      "the cult of productivity.",
      "the Olympic Games as they exist today.",
      "the way we talk about mental health online.",
      "colonialism's lasting institutions, even the ones that look useful.",
    ],
  },
  {
    id: "actor",
    label: "actor",
    prefix: "This House, as…",
    items: [
      "This House, as a university, would stop ranking students.",
      "This House, as a parent, would not give their child a smartphone until 16.",
      "This House, as the UN, would recognise a Palestinian state now.",
      "This House, as a newspaper, would refuse unnamed sources.",
      "This House, as a tech CEO, would shut down the recommendation algorithm.",
      "This House, as a doctor, would lie to a patient if the truth would crush them.",
      "This House, as a developing country, would prioritise growth over climate targets.",
      "This House, as a church, would bless same-sex marriages.",
      "This House, as an artist, would refuse to use AI tools.",
      "This House, as a government, would pardon whistleblowers.",
      "This House, as a sports league, would allow trans women in women's competitions.",
      "This House, as a school, would ban smartphones on campus.",
      "This House, as a voter, would choose the competent autocrat over the chaotic democrat.",
      "This House, as a charity, would accept money from unethical donors.",
      "This House, as a friend, would tell someone their partner is unfaithful.",
    ],
  },
  {
    id: "comparison",
    label: "comparison",
    prefix: "This House Prefers",
    items: [
      "a world without social media to one with it.",
      "being feared to being loved.",
      "a boring stable job to an exciting unstable one.",
      "a small famous life to a large private one.",
      "justice that is slow and certain to justice that is fast and messy.",
      "a world of fewer, deeper friendships to one of many weak ties.",
      "living in a village to living in a megacity.",
      "a world that forgets quickly to a world that remembers everything.",
      "equality of outcome to equality of opportunity.",
      "a life of comfort to a life of meaning, if you cannot have both.",
      "leaders who are decent to leaders who are brilliant.",
      "a world without competitive sport.",
      "print news to algorithmic news.",
      "a monarchy that unites to a republic that argues.",
      "knowing how you will die to not knowing.",
    ],
  },
];

const IMPROMPTU = {
  id: "impromptu",
  label: "impromptu",
  prefix: "",
  items: [
    "the last thing you changed your mind about.",
    "whether luck is more important than hard work.",
    "a rule you would invent for the internet.",
    "what adults get wrong about teenagers.",
    "a small object that says a lot about you.",
    "why waiting can be a skill.",
    "the difference between confidence and arrogance.",
    "a place that feels like home but is not home.",
    "whether we owe anything to strangers.",
    "the most overrated piece of advice.",
    "what you would teach in a class called “How to Be a Person.”",
    "a time when silence was the right choice.",
    "whether cities make people lonelier.",
    "the ethics of white lies.",
    "what “enough” would look like for you.",
    "why we keep watching stories we already know the ending of.",
    "a tradition worth keeping, and one worth dropping.",
    "whether you would want to live forever.",
    "the kind of leader you actually follow.",
    "what you hope people never find out about the future you.",
  ],
};

const ROLES = {
  government: ["prime minister", "deputy prime minister", "member of government", "government whip"],
  opposition: [
    "leader of opposition",
    "deputy leader of opposition",
    "member of opposition",
    "opposition whip",
  ],
};

const CIRCUMFERENCE = 2 * Math.PI * 86;
const DEBATE_IDS = CATEGORIES.map((c) => c.id);

const state = {
  mode: "debate",
  selected: new Set(DEBATE_IDS),
  lastKey: "",
  spinning: false,
  hasTopic: false,
  nextTimer: "research",
  timerKind: "research",
  timerEnds: 0,
  timerTotal: 0,
  frame: 0,
};

const els = {
  home: document.getElementById("home"),
  timerView: document.getElementById("timer-view"),
  settings: document.getElementById("settings"),
  chips: document.getElementById("chips"),
  categoryWrap: document.getElementById("category-wrap"),
  kicker: document.getElementById("kicker"),
  topic: document.getElementById("topic"),
  meta: document.getElementById("meta"),
  spin: document.getElementById("spin"),
  startTimer: document.getElementById("start-timer"),
  researchMins: document.getElementById("research-mins"),
  speakingMins: document.getElementById("speaking-mins"),
  randSide: document.getElementById("rand-side"),
  randRole: document.getElementById("rand-role"),
  ring: document.getElementById("ring"),
  digits: document.getElementById("digits"),
  timerKicker: document.getElementById("timer-kicker"),
  timerState: document.getElementById("timer-state"),
  timerCaption: document.getElementById("timer-caption"),
  timerDone: document.getElementById("timer-done"),
};

function clamp(n, min, max) {
  return Math.min(max, Math.max(min, n));
}

function researchMinutes() {
  return clamp(Number(els.researchMins.value) || 15, 1, 60);
}

function speakingMinutes() {
  return clamp(Number(els.speakingMins.value) || 7, 1, 20);
}

function syncInputs() {
  els.researchMins.value = String(researchMinutes());
  els.speakingMins.value = String(speakingMinutes());
  updateStartLabel();
}

function updateStartLabel() {
  if (!state.hasTopic) {
    els.startTimer.disabled = true;
    els.startTimer.textContent = `start ${researchMinutes()} min research`;
    return;
  }
  els.startTimer.disabled = false;
  if (state.nextTimer === "speech") {
    els.startTimer.textContent = `start ${speakingMinutes()} min speech`;
  } else {
    els.startTimer.textContent = `start ${researchMinutes()} min research`;
  }
}

function poolForMode() {
  if (state.mode === "impromptu") return [IMPROMPTU];
  const picked = CATEGORIES.filter((c) => state.selected.has(c.id));
  return picked.length ? picked : CATEGORIES;
}

function formatPrompt(cat, item) {
  if (cat.id === "actor" || cat.id === "impromptu") return item;
  return `${cat.prefix} ${item}`;
}

function pickAssignment() {
  if (state.mode !== "debate") return "";
  const sideOn = els.randSide.checked;
  const roleOn = els.randRole.checked;
  if (!sideOn && !roleOn) return "";

  const side = Math.random() < 0.5 ? "government" : "opposition";
  if (sideOn && roleOn) {
    const role = ROLES[side][Math.floor(Math.random() * ROLES[side].length)];
    return `${side} · ${role}`;
  }
  if (sideOn) return side;
  const roles = ["first speaker", "second speaker", "member", "whip"];
  return roles[Math.floor(Math.random() * roles.length)];
}

function pick() {
  const pool = poolForMode();
  const cat = pool[Math.floor(Math.random() * pool.length)];
  let item = cat.items[Math.floor(Math.random() * cat.items.length)];
  let key = `${cat.id}::${item}`;
  if (key === state.lastKey && cat.items.length > 1) {
    item = cat.items[Math.floor(Math.random() * cat.items.length)];
    key = `${cat.id}::${item}`;
  }
  state.lastKey = key;
  return { cat, text: formatPrompt(cat, item), assignment: pickAssignment() };
}

function setTopicDisplay(text, kicker) {
  els.topic.textContent = text;
  els.topic.classList.toggle("is-long", text.length > 42);
  els.kicker.textContent = kicker;
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function spin() {
  if (state.spinning) return;
  state.spinning = true;
  els.spin.disabled = true;
  els.meta.textContent = "";

  const result = pick();
  const pool = poolForMode();
  const flashes = [];
  for (let i = 0; i < 22; i += 1) {
    const cat = pool[i % pool.length];
    const item = cat.items[i % cat.items.length];
    flashes.push({
      kicker: cat.label,
      text: formatPrompt(cat, item),
    });
  }
  flashes.push({ kicker: result.cat.label, text: result.text });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    for (let i = 0; i < flashes.length; i += 1) {
      const t = i / (flashes.length - 1);
      const delay = 45 + t * t * 280;
      els.topic.classList.remove("is-spinning");
      void els.topic.offsetWidth;
      els.topic.classList.add("is-spinning");
      setTopicDisplay(flashes[i].text, flashes[i].kicker);
      await wait(delay);
    }
  }

  els.topic.classList.remove("is-spinning");
  setTopicDisplay(result.text, result.cat.label);
  els.meta.textContent = result.assignment;
  state.hasTopic = true;
  state.nextTimer = "research";
  state.spinning = false;
  els.spin.disabled = false;
  els.spin.textContent = "spin again";
  updateStartLabel();
}

function renderChips() {
  els.chips.innerHTML = "";
  const allOn = state.selected.size === DEBATE_IDS.length;
  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = `chip${allOn ? " is-on" : ""}`;
  allBtn.textContent = "all";
  allBtn.addEventListener("click", () => {
    state.selected = new Set(DEBATE_IDS);
    renderChips();
  });
  els.chips.append(allBtn);

  for (const cat of CATEGORIES) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `chip${state.selected.has(cat.id) ? " is-on" : ""}`;
    btn.textContent = cat.label;
    btn.addEventListener("click", () => {
      if (state.selected.has(cat.id) && state.selected.size > 1) {
        state.selected.delete(cat.id);
      } else {
        state.selected.add(cat.id);
      }
      renderChips();
    });
    els.chips.append(btn);
  }
}

function setMode(mode) {
  state.mode = mode;
  document.querySelectorAll(".mode").forEach((btn) => {
    const on = btn.dataset.mode === mode;
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-selected", String(on));
  });
  els.categoryWrap.hidden = mode !== "debate";
}

function formatTime(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function paintTimer() {
  const left = state.timerEnds - Date.now();
  const ratio = clamp(left / state.timerTotal, 0, 1);
  els.digits.textContent = formatTime(left);
  els.ring.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - ratio));
  if (left <= 0) {
    finishTimer(true);
    return;
  }
  state.frame = requestAnimationFrame(paintTimer);
}

function openTimer(kind) {
  const mins = kind === "research" ? researchMinutes() : speakingMinutes();
  state.timerKind = kind;
  state.timerTotal = mins * 60 * 1000;
  state.timerEnds = Date.now() + state.timerTotal;
  els.timerKicker.textContent = els.topic.textContent;
  els.timerState.textContent = kind === "research" ? "researching" : "speaking";
  els.timerCaption.textContent = kind === "research" ? "Research." : "Speech.";
  els.timerDone.textContent = kind === "research" ? "done researching" : "done speaking";
  els.ring.style.strokeDasharray = String(CIRCUMFERENCE);
  els.home.classList.remove("is-on");
  els.home.hidden = true;
  els.timerView.hidden = false;
  els.timerView.classList.add("is-on");
  cancelAnimationFrame(state.frame);
  paintTimer();
}

function closeTimer() {
  cancelAnimationFrame(state.frame);
  els.timerView.classList.remove("is-on");
  els.timerView.hidden = true;
  els.home.hidden = false;
  els.home.classList.add("is-on");
  updateStartLabel();
}

function finishTimer(expired) {
  cancelAnimationFrame(state.frame);
  if (state.timerKind === "research") {
    state.nextTimer = "speech";
  } else {
    state.nextTimer = "research";
  }
  if (expired) {
    els.digits.textContent = "0:00";
    els.ring.style.strokeDashoffset = String(CIRCUMFERENCE);
  }
  closeTimer();
}

document.querySelectorAll(".mode").forEach((btn) => {
  btn.addEventListener("click", () => setMode(btn.dataset.mode));
});

els.spin.addEventListener("click", spin);
els.startTimer.addEventListener("click", () => {
  openTimer(state.nextTimer === "speech" ? "speech" : "research");
});

document.getElementById("open-settings").addEventListener("click", () => {
  els.settings.hidden = false;
});
document.getElementById("close-settings").addEventListener("click", () => {
  els.settings.hidden = true;
  syncInputs();
});
els.settings.addEventListener("click", (event) => {
  if (event.target === els.settings) {
    els.settings.hidden = true;
    syncInputs();
  }
});

document.querySelectorAll("[data-step]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.step;
    const delta = Number(btn.dataset.delta);
    if (key === "research") {
      els.researchMins.value = String(clamp(researchMinutes() + delta, 1, 60));
    } else {
      els.speakingMins.value = String(clamp(speakingMinutes() + delta, 1, 20));
    }
    updateStartLabel();
  });
});

els.researchMins.addEventListener("change", syncInputs);
els.speakingMins.addEventListener("change", syncInputs);

document.getElementById("timer-done").addEventListener("click", () => finishTimer(false));
document.getElementById("timer-close").addEventListener("click", closeTimer);

document.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLInputElement) return;
  if (els.settings.hidden === false && event.key === "Escape") {
    els.settings.hidden = true;
    return;
  }
  if (event.code === "Space" && els.timerView.hidden) {
    event.preventDefault();
    spin();
  }
});

els.ring.style.strokeDasharray = String(CIRCUMFERENCE);
renderChips();
setMode("debate");
updateStartLabel();
