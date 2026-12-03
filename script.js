// Profitable Cohorts — Peer Driver Questionnaire (v1)
// Single-page, no backend. Mobile-first. Vanilla JS.

/* Config */
const UTM_SOURCE = "peer-driver-questionnaire"; // change in README if you need a different tag
const SUBSCRIBE_URL = `https://profitablecohorts.substack.com/subscribe?utm_source=${encodeURIComponent(
  UTM_SOURCE
)}&utm_medium=lead-magnet`;

const COLORS = {
  accent: "#2F9160",
  neutrals: ["#5D6D64", "#7E8E85", "#9FB1A6", "#C4D3C9", "#E3EEE5"], // calm grey-green scale
};

/* Data: slices */
const SLICES = [
  { id: "A", name: "Accountability" },
  { id: "C", name: "Connection" },
  { id: "D", name: "Clear decisions" },
  { id: "L", name: "Collaboration" },
  { id: "B", name: "Belonging and identity" },
  { id: "P", name: "Possibility" },
];
const sliceById = Object.fromEntries(SLICES.map((s) => [s.id, s]));

/* v2.1 trios (driver tags are for scoring only; never shown to visitors) */
const TRIOS = [
  { id: "Q1", statements: [
    { id: "Q1a", slice: "C", text: "Being understood when I tell the room what is actually hard." },
    { id: "Q1b", slice: "A", text: "Telling the group what I will finish this week, knowing they will ask me next time." },
    { id: "Q1c", slice: "D", text: "Hearing how other people handled the same choice I am stuck on." },
  ]},
  { id: "Q2", statements: [
    { id: "Q2a", slice: "C", text: "Talking with people in the program at a depth I rarely get elsewhere." },
    { id: "Q2b", slice: "A", text: "Sharing a deadline with the group so I actually finish the work." },
    { id: "Q2c", slice: "P", text: "Seeing someone a few steps ahead, and knowing that result is within reach." },
  ]},
  { id: "Q3", statements: [
    { id: "Q3a", slice: "C", text: "Being in the room without having to sound like I have it all together." },
    { id: "Q3b", slice: "D", text: "Making a decision in the room, with help from people who have already faced it." },
    { id: "Q3c", slice: "L", text: "Building something with others in the program, such as a joint offer or a client project." },
  ]},
  { id: "Q4", statements: [
    { id: "Q4a", slice: "C", text: "Having people in the program ask how I am, not only how the work is going." },
    { id: "Q4b", slice: "P", text: "Seeing results in the room that are bigger than I would have aimed for." },
    { id: "Q4c", slice: "B", text: "Being in a room where everyone does the same kind of work I do." },
  ]},
  { id: "Q5", statements: [
    { id: "Q5a", slice: "C", text: "Having one or two people in the program I can be honest with." },
    { id: "Q5b", slice: "L", text: "Showing unfinished work to the group, and shaping the next version together." },
    { id: "Q5c", slice: "B", text: "Being treated as part of the group, not as a visitor." },
  ]},
  { id: "Q6", statements: [
    { id: "Q6a", slice: "A", text: "Having people in the program follow up on what I said I would do." },
    { id: "Q6b", slice: "D", text: "Hearing from someone who already made my mistake, before I make it too." },
    { id: "Q6c", slice: "B", text: "Being part of a group I am proud to say I belong to." },
  ]},
  { id: "Q7", statements: [
    { id: "Q7a", slice: "A", text: "Coming to a regular check-in where I have to say what I finished." },
    { id: "Q7b", slice: "P", text: "Having my sights raised by what other people in the program are going after." },
    { id: "Q7c", slice: "L", text: "Working on my own project in a session, alongside other people doing theirs." },
  ]},
  { id: "Q8", statements: [
    { id: "Q8a", slice: "A", text: "Reporting back on what I did, not only on what I learned." },
    { id: "Q8b", slice: "L", text: "Partnering with someone between sessions to finish a piece of work." },
    { id: "Q8c", slice: "B", text: "Joining a group that reflects who I want to become." },
  ]},
  { id: "Q9", statements: [
    { id: "Q9a", slice: "D", text: "Getting a clear read on my next step from people who have done it." },
    { id: "Q9b", slice: "P", text: "Hearing someone's story and wanting to go further than I had planned." },
    { id: "Q9c", slice: "L", text: "Teaming up with others to test an idea, not only to talk about it." },
  ]},
  { id: "Q10", statements: [
    { id: "Q10a", slice: "D", text: "Hearing what to expect from people already on that path, before I decide." },
    { id: "Q10b", slice: "P", text: "Being around people who treat ambitious results as a normal week." },
    { id: "Q10c", slice: "B", text: "Being known as part of a group that stands for the work I care about." },
  ]},
];
const statementById = Object.fromEntries(
  TRIOS.flatMap((q) => q.statements.map((s) => [s.id, s]))
);
/* Likert items (verbatim) */
const LIKERT_ITEMS = [
  // Accountability (A)
  { id: "A1", slice: "A", text: "I follow through more when other people expect to hear what I did." },
  { id: "A2", slice: "A", text: "I want a group that notices when I say I will do something and don't." },
  { id: "A3", slice: "A", text: "A steady rhythm of check-ins and deadlines with others keeps me moving." },
  // Connection (C)
  { id: "C1", slice: "C", text: "I want a place where I can be honest about what is hard, without having to look like I have it together." },
  { id: "C2", slice: "C", text: "I want to talk about things at more depth than I do with most people." },
  { id: "C3", slice: "C", text: "It matters to me to be around people who understand what I am going through without a lot of explaining." },
  // Clear decisions (D)
  { id: "D1", slice: "D", text: "When I am stuck on a decision, I want to hear how several people handled something like it." },
  { id: "D2", slice: "D", text: "I want to hear from people who solved my problem, people in the middle of it, and people who got it wrong." },
  { id: "D3", slice: "D", text: "I want help seeing what is coming before I walk into it." },
  // Collaboration (L)
  { id: "L1", slice: "L", text: "I want to work on something with other people, such as a deal, a client project, a product or content." },
  { id: "L2", slice: "L", text: "I want to show work in progress to people at my level and get honest feedback while we build things together." },
  { id: "L3", slice: "L", text: "I do my best work alongside people at a similar level in a similar situation." },
  // Belonging and identity (B)
  { id: "B1", slice: "B", text: "I want to be part of a group of people like me." },
  { id: "B2", slice: "B", text: "I like belonging to groups that reflect who I am or who I want to become." },
  { id: "B3", slice: "B", text: "I want to be in a room where people do the same kind of work I do and see me as one of them." },
  // Possibility (P)
  { id: "P1", slice: "P", text: "Seeing people just a step or two ahead of me makes what I want feel within reach." },
  { id: "P2", slice: "P", text: "I want to be around people who are doing more than I had thought was possible for someone like me." },
  { id: "P3", slice: "P", text: "Seeing what people a bit ahead of me have built gets me excited to aim higher." },
];

/* Forced-choice pairs (verbatim) */
const FORCED_PAIRS = [
  {
    id: "F1",
    prompt: "If you had to pick one, which matters more to you?",
    A: { text: "A place where I can be fully honest about what is hard.", slice: "C" },
    B: { text: "A group of people like me that I am glad to be part of.", slice: "B" },
  },
  {
    id: "F2",
    prompt: "If you had to pick one, which matters more to you?",
    A: { text: "Being held to a rhythm that keeps me moving.", slice: "A" },
    B: { text: "Being in the same room as people who do what I do.", slice: "B" },
  },
  {
    id: "F3",
    prompt: "If you had to pick one, which matters more to you?",
    A: { text: "Hearing how people handled the exact decision I am facing.", slice: "D" },
    B: { text: "Seeing what people a step ahead of me have made possible.", slice: "P" },
  },
  {
    id: "F4",
    prompt: "If you had to pick one, which matters more to you?",
    A: { text: "A clear answer on my next move.", slice: "D" },
    B: { text: "Getting excited about how far I could go.", slice: "P" },
  },
  {
    id: "F5",
    prompt: "If you had to pick one, which matters more to you?",
    A: { text: "Being held to what I said I would do.", slice: "A" },
    B: { text: "Working on something alongside others.", slice: "L" },
  },
  {
    id: "F6",
    prompt: "If you had to pick one, which matters more to you?",
    A: { text: "A safe place to open up.", slice: "C" },
    B: { text: "A team to try things with and get feedback from.", slice: "L" },
  },
];

/* Result descriptions and copy samples (verbatim) */
const RESULT_COPY = {
  A: {
    heading: "Accountability",
    desc:
      "You do your best work when others are expecting it. A group that notices, asks and follows up is a big part of why you would join.\nHow this shows up in a program: promise the rhythm. Name the check-ins, the deadlines and the \"show your work\" moments, and say what people finish because of them.",
    samples: [
      'Value-prop line: "You won\'t do this on your own. Each week you\'ll show your work to a small group that expects to hear what you actually did."',
      'Email opener: "Most of us already know what we should do next. The hard part is doing it when nobody is waiting to hear how it went."',
      'Sales-page bullet: "Weekly check-ins where you name what you\'ll do, then come back and say whether you did it."',
    ],
  },
  C: {
    heading: "Connection",
    desc:
      "You want a room where you can drop the act, go deeper and be understood by people in the same spot. Honesty matters more to you than polish.\nHow this shows up in a program: describe the room, not just the curriculum. Say how people open up, what stays in the room and what it feels like to be understood. Be careful not to overpromise intimacy.",
    samples: [
      'Value-prop line: "A small room of people who understand what you\'re going through, where you can be honest about what\'s hard."',
      "Email opener: \"You can have plenty of people around you and still feel like you can't tell the truth about how things actually are.\"",
      "Sales-page bullet: \"Space to talk at more depth than you usually get, with people in a similar situation.\"",
    ],
  },
  D: {
    heading: "Clear decisions",
    desc:
      "You want to see around corners. Hearing from people who solved the problem, are in it, got it wrong or watched someone else solve it helps you choose with confidence.\nHow this shows up in a program: lead with the decisions people leave able to make. Show the range of experience in the room and the questions it helps people settle.",
    samples: [
      "Value-prop line: \"Leave with a clearer next move, after hearing from people who have solved the problem, are in the middle of it, or got it wrong.\"",
      "Email opener: \"The decision in front of you is probably not new. Someone in a room like this has already made it, delayed it, or got it wrong.\"",
      "Sales-page bullet: \"Hear several perspectives on the decisions you're facing, so you can see around corners before you walk into them.\"",
    ],
  },
  L: {
    heading: "Collaboration",
    desc:
      "You want to build with people, not just talk. Working on deals, client work, products or content with people at your level, and getting honest feedback as you go, is what draws you.\nHow this shows up in a program: show what members make together. Name the projects, the partnerships and the feedback loops, and make it clear people are at a similar level.",
    samples: [
      "Value-prop line: \"Work alongside people at your level, on real deals, client work, products or content, and get honest feedback as you go.\"",
      "Email opener: \"Some of the best work happens when you're building something with people at your level, not just talking about it.\"",
      "Sales-page bullet: \"Show work in progress and build with others in a similar situation, not just study on your own.\"",
    ],
  },
  B: {
    heading: "Belonging and identity",
    desc:
      "You want to be in the right group, with people like you, where being a member says something about who you are.\nHow this shows up in a program: be clear about who the room is for, and who it is not for. Show who is in it and what members have in common. The application criteria are part of the value.",
    samples: [
      "Value-prop line: \"A room of people like you, doing the same kind of work, where being part of the group says something about who you are.\"",
      "Email opener: \"Sometimes the missing piece isn't more information. It's being in a room of people who do what you do.\"",
      "Sales-page bullet: \"A carefully chosen group of people at a similar stage, so you know you're among your own.\"",
    ],
  },
  P: {
    heading: "Possibility",
    desc:
      "You are pulled forward by people a step or two ahead of you. Seeing what they have done changes what you think you can aim for.\nHow this shows up in a program: show people a few steps ahead of where the reader is now. Use specific, believable stories of progress, and make sure the gap feels reachable, not distant.",
    samples: [
      "Value-prop line: \"Spend time with people a step or two ahead of you, so what you want starts to feel within reach.\"",
      "Email opener: \"It's one thing to be told what's possible. It's another to sit next to someone a little further along who has already done it.\"",
      "Sales-page bullet: \"See what people just ahead of you have built, and use that to raise what you think you can aim for.\"",
    ],
  },
};

// Tight headlines and bullets for each slice (concise UI version)
const RESULT_META = {
  A: {
    punch: "You move faster when others expect updates.",
    bullets: [
      "Rhythm and deadlines keep you on track.",
      "You want people to notice, ask and follow up.",
      "Showing your work each week helps you finish.",
    ],
  },
  C: {
    punch: "You want a room where you can be honest.",
    bullets: [
      "Depth over polish.",
      "Be understood by people in the same spot.",
      "Space to say what is hard.",
    ],
  },
  D: {
    punch: "You want confidence for the next move.",
    bullets: [
      "Hear several takes on your exact decision.",
      "See around corners before you walk into it.",
      "Leave with a clear next step.",
    ],
  },
  L: {
    punch: "You want to build with peers, not just talk.",
    bullets: [
      "Work on real deals, client work, products or content.",
      "Show work in progress and get blunt feedback.",
      "Prefer people at a similar level.",
    ],
  },
  B: {
    punch: "You want to be with people like you.",
    bullets: [
      "The room should fit who you are.",
      "Belonging matters; criteria are part of the value.",
      "Clear who it is for and not for.",
    ],
  },
  P: {
    punch: "You are pulled forward by people a step ahead.",
    bullets: [
      "Seeing proof makes goals feel within reach.",
      "Specific stories raise your sights.",
      "The gap should feel reachable.",
    ],
  },
};

/* Mixed results tip (verbatim) */
const MIXED_TIP =
  "Your top two drivers are close, which is common. Try one as the headline and the other as the supporting line, then see which your ideal students respond to. You don't need a new piece of copy that forces the two together.";
// v2.1 additional note (short and plain)
const RELATIVE_NOTE =
  "These shares are a relative ranking of what matters to you, not a measure of how much each driver matters in total.";

/* State */
const TOTAL_QUESTIONS = 10;
let questionOrder = []; // array of trio ids
let shuffledStatementsByQ = {}; // qid -> [statementIds] randomized order
let position = 0; // index into questionOrder
const answersTrio = {}; // qid -> { most: statementId|null, least: statementId|null }

/* DOM */
const screenIntro = document.getElementById("screen-intro");
const screenQuestion = document.getElementById("screen-question");
const screenResults = document.getElementById("screen-results");
const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const nextBtn = document.getElementById("next-btn");
const formEl = document.getElementById("question-form");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const subscribeBtn = document.getElementById("subscribe-btn");
const restartBtn = document.getElementById("restart-btn");

if (subscribeBtn) {
  subscribeBtn.href = SUBSCRIBE_URL;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function begin() {
  // Randomize question order and within-question statement order
  questionOrder = shuffle(TRIOS.map((q) => q.id));
  shuffledStatementsByQ = {};
  TRIOS.forEach((q) => {
    shuffledStatementsByQ[q.id] = shuffle(q.statements.map((s) => s.id));
  });
  position = 0;
  Object.keys(answersTrio).forEach((k) => delete answersTrio[k]);
  show(screenIntro, false);
  show(screenResults, false);
  show(screenQuestion, true);
  renderCurrent();
}

function show(el, on) {
  el.classList.toggle("active", on);
}

function renderCurrent() {
  const qid = questionOrder[position];
  const q = TRIOS.find((x) => x.id === qid);
  formEl.innerHTML = "";
  nextBtn.disabled = true;
  // progress
  const step = position + 1;
  const pct = Math.round((step / TOTAL_QUESTIONS) * 100);
  progressBar.style.width = `${pct}%`;
  progressText.textContent = `Question ${step} of ${TOTAL_QUESTIONS}`;

  const fs = document.createElement("fieldset");
  fs.className = "fs";
  // STEM (once, above Q1)
  if (position === 0) {
    const stem = document.createElement("div");
    stem.className = "stem";
    const p1 = document.createElement("p");
    p1.textContent =
      "Think about why you show up to a live program, such as a cohort, a mastermind or a workshop series.";
    const p2 = document.createElement("p");
    p2.textContent =
      "You will see 10 questions, each with three statements. Pick the one that matters most to you, and the one that matters least. You need both. Least means it matters less than the other two, not that it has no value.";
    const p3 = document.createElement("p");
    p3.textContent = "There are no right answers. It takes about 3 minutes.";
    stem.appendChild(p1);
    stem.appendChild(p2);
    stem.appendChild(p3);
    fs.appendChild(stem);
  }
  // Prompt on every question
  const legend = document.createElement("legend");
  legend.textContent = "Pick one as most, and one as least.";
  fs.appendChild(legend);

  const wrap = document.createElement("div");
  wrap.className = "trio";
  const mostName = `most_${q.id}`;
  const leastName = `least_${q.id}`;
  const order = shuffledStatementsByQ[q.id];
  const current = answersTrio[q.id] || { most: null, least: null };
  order.forEach((sid) => {
    const st = statementById[sid];
    const card = document.createElement("div");
    card.className = "statement-card";
    const text = document.createElement("p");
    text.className = "stmt-text";
    text.textContent = st.text;
    card.appendChild(text);
    const picks = document.createElement("div");
    picks.className = "pick-row";
    // Most
    const mostId = `most_${sid}`;
    const mostInput = document.createElement("input");
    mostInput.type = "radio";
    mostInput.name = mostName;
    mostInput.id = mostId;
    mostInput.value = sid;
    if (current.most === sid) mostInput.checked = true;
    const mostLabel = document.createElement("label");
    mostLabel.htmlFor = mostId;
    mostLabel.className = "seg most";
    mostLabel.textContent = "Most";
    // Least
    const leastId = `least_${sid}`;
    const leastInput = document.createElement("input");
    leastInput.type = "radio";
    leastInput.name = leastName;
    leastInput.id = leastId;
    leastInput.value = sid;
    if (current.least === sid) leastInput.checked = true;
    const leastLabel = document.createElement("label");
    leastLabel.htmlFor = leastId;
    leastLabel.className = "seg least";
    leastLabel.textContent = "Least";

    mostInput.addEventListener("change", () => {
      const cur = answersTrio[q.id] || { most: null, least: null };
      if (cur.least === sid) {
        cur.least = null;
        const other = document.getElementById(leastId);
        if (other) other.checked = false;
      }
      answersTrio[q.id] = { most: sid, least: cur.least };
      updateNextEnabled();
    });
    leastInput.addEventListener("change", () => {
      const cur = answersTrio[q.id] || { most: null, least: null };
      if (cur.most === sid) {
        cur.most = null;
        const other = document.getElementById(mostId);
        if (other) other.checked = false;
      }
      answersTrio[q.id] = { most: cur.most, least: sid };
      updateNextEnabled();
    });

    picks.appendChild(mostInput);
    picks.appendChild(mostLabel);
    picks.appendChild(leastInput);
    picks.appendChild(leastLabel);
    card.appendChild(picks);
    wrap.appendChild(card);
  });
  fs.appendChild(wrap);

  const hint = document.createElement("div");
  hint.id = "trio-hint";
  hint.className = "trio-hint";
  fs.appendChild(hint);

  function updateNextEnabled() {
    const a = answersTrio[q.id] || { most: null, least: null };
    const ok = !!a.most && !!a.least && a.most !== a.least;
    nextBtn.disabled = !ok;
    hint.textContent = ok ? "" : "Choose a different statement for Most and Least.";
  }
  updateNextEnabled();
  formEl.appendChild(fs);
}

function onNext() {
  if (position < questionOrder.length - 1) {
    position++;
    renderCurrent();
  } else {
    // compute and show results
    const results = computeScores(answersTrio);
    renderResults(results);
  }
}
function onBack() {
  if (position > 0) {
    position--;
    renderCurrent();
  } else {
    // go back to intro
    show(screenQuestion, false);
    show(screenIntro, true);
  }
}

function computeScores(answerMap) {
  // v2.1: raw = sum(+2 for Most, -1 for Least) across 5 appearances per driver
  const raw = Object.fromEntries(SLICES.map((s) => [s.id, 0]));
  TRIOS.forEach((q) => {
    const a = answerMap[q.id];
    if (!a) return;
    const most = a.most ? statementById[a.most] : null;
    const least = a.least ? statementById[a.least] : null;
    if (most) raw[most.slice] += 2;
    if (least) raw[least.slice] -= 1;
  });
  // Chart weights = raw + 3, floored at 0
  const weights = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, Math.max(0, v + 3)])
  );
  const sumWeights = Object.values(weights).reduce((a, b) => a + b, 0);
  const pct = sumWeights
    ? Object.fromEntries(
        Object.entries(weights).map(([k, w]) => [k, (w / sumWeights) * 100])
      )
    : Object.fromEntries(SLICES.map((s) => [s.id, 0]));
  const ranking = [...SLICES]
    .map((s) => ({
      ...s,
      raw: raw[s.id],
      weight: weights[s.id],
      pct: pct[s.id],
    }))
    .sort((a, b) => b.pct - a.pct);
  // Bands:
  const top = ranking[0];
  const second = ranking[1];
  const diff = top.pct - second.pct;
  let band = "lead";
  if (top.pct < 30) band = "spread";
  else if (diff <= 8) band = "top_two";
  else if (top.pct >= 40 && diff > 8) band = "lead";
  else band = "lead";
  return { raw, weights, pct, ranking, band };
}

function renderResults(res) {
  show(screenQuestion, false);
  show(screenIntro, false);
  show(screenResults, true);
  drawPie(res);
  buildLegend(res);
  renderCopy(res);
  wireShare();
  // Focus results title for screen readers
  document.getElementById("results-title").focus?.();
}

function drawPie(res) {
  const canvas = document.getElementById("pie");
  // Make the canvas responsive to its container so it doesn't overflow on small screens
  const parent = canvas.parentElement || canvas;
  const padding = 32; // chart-card has 16px padding on each side
  const maxSize = 420;
  const viewportW = document.documentElement.clientWidth || maxSize;
  const viewportGuard = 40; // keep a little breathing room on the right
  const target = Math.max(
    240,
    Math.min(
      maxSize,
      Math.floor(Math.min(parent.clientWidth || maxSize, viewportW - viewportGuard) - padding)
    )
  );
  if (canvas.width !== target || canvas.height !== target) {
    canvas.width = target;
    canvas.height = target;
  }
  const ctx = canvas.getContext("2d");
  const size = Math.min(canvas.width, canvas.height);
  const r = size / 2 - 10;
  const cx = size / 2;
  const cy = size / 2;
  // clear
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // find top slice id
  const top = res.ranking[0].id;
  // assign colours: top -> accent, others from neutral palette in ranking order
  const colourFor = {};
  let neutralIndex = 0;
  res.ranking.forEach((s) => {
    if (s.id === top) {
      colourFor[s.id] = COLORS.accent;
    } else {
      colourFor[s.id] = COLORS.neutrals[neutralIndex % COLORS.neutrals.length];
      neutralIndex++;
    }
  });
  // arcs
  let start = -Math.PI / 2;
  res.ranking.forEach((s) => {
    const frac = s.pct / 100;
    const end = start + frac * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, end);
    ctx.closePath();
    ctx.fillStyle = colourFor[s.id];
    ctx.fill();
    start = end;
  });
  // donut hole
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";

  // centre label: top slice name
  ctx.fillStyle = "#111";
  ctx.font = "700 20px Figtree, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(res.ranking[0].name, cx, cy - 8);
  ctx.fillStyle = COLORS.accent;
  ctx.font = "800 22px Figtree, system-ui, sans-serif";
  ctx.fillText(`${res.ranking[0].pct.toFixed(0)}%`, cx, cy + 16);
}

function buildLegend(res) {
  const legend = document.getElementById("legend");
  legend.innerHTML = "";
  const top = res.ranking[0].id;
  const colourFor = {};
  let neutralIndex = 0;
  res.ranking.forEach((s) => {
    if (s.id === top) colourFor[s.id] = COLORS.accent;
    else {
      colourFor[s.id] = COLORS.neutrals[neutralIndex % COLORS.neutrals.length];
      neutralIndex++;
    }
  });
  res.ranking.forEach((s) => {
    const li = document.createElement("li");
    const sw = document.createElement("span");
    sw.className = "swatch";
    sw.style.background = colourFor[s.id];
    li.appendChild(sw);
    const name = document.createTextNode(`${s.name}: ${s.pct.toFixed(0)}%`);
    li.appendChild(name);
    legend.appendChild(li);
  });
}

function renderCopy(res) {
  const wrap = document.getElementById("results-copy");
  wrap.innerHTML = "";
  // determine bands per v2.1
  const top = res.ranking[0];
  const second = res.ranking[1];
  const isBlend = res.band === "top_two";
  const blocks = [];
  const selections = isBlend ? [top, second] : [top];
  const note = document.createElement("p");
  note.className = "muted";
  note.textContent = "This is what you value in a group of peers. Next, listen for these same six when you talk with prospects and students.";
  wrap.appendChild(note);
  const rel = document.createElement("p");
  rel.className = "muted";
  rel.textContent = RELATIVE_NOTE;
  wrap.appendChild(rel);
  if (res.band === "spread") {
    const spread = document.createElement("p");
    spread.className = "muted";
    spread.textContent =
      "Your answers are spread across several drivers. Use your top two as a starting point, and check with a few ideal students.";
    wrap.appendChild(spread);
  }
  selections.forEach((s, idx) => {
    const rc = RESULT_COPY[s.id];
    const div = document.createElement("div");
    div.className = "block";
    const h3 = document.createElement("h3");
    h3.textContent = `${rc.heading}: ${s.pct.toFixed(0)}%`;
    div.appendChild(h3);
    // Punchy one-liner
    const punch = document.createElement("p");
    punch.className = "punch";
    punch.textContent = RESULT_META[s.id].punch;
    div.appendChild(punch);
    // Key bullets
    const keys = document.createElement("ul");
    keys.className = "keypoints";
    RESULT_META[s.id].bullets.forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      keys.appendChild(li);
    });
    div.appendChild(keys);
    // Samples lead-in
    const lead = document.createElement("p");
    lead.className = "muted";
    lead.textContent = "Examples of how this driver can sound. Check them against what your own prospects say.";
    div.appendChild(lead);
    // Copy samples (labels + short blocks)
    const LABELS = ["Value-prop line", "Email opener", "Sales-page bullet"];
    rc.samples.forEach((line, i) => {
      const sb = document.createElement("div");
      sb.className = "sample";
      const lab = document.createElement("label");
      lab.textContent = LABELS[i] || "Sample";
      const p = document.createElement("p");
      const trimmed = line.replace(/^(Value-prop line|Email opener|Sales-page bullet):\s*/i, "");
      p.textContent = trimmed;
      sb.appendChild(lab);
      sb.appendChild(p);
      div.appendChild(sb);
    });
    if (isBlend && idx === 1) {
      const tip = document.createElement("p");
      tip.className = "muted";
      tip.textContent = MIXED_TIP;
      div.appendChild(tip);
    }
    blocks.push(div);
  });
  blocks.forEach((b) => wrap.appendChild(b));
}

function wireShare() {
  const pageUrl = location.href.split("#")[0];
  const copyBtn = document.getElementById("copy-link-btn");
  copyBtn.onclick = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      copyBtn.textContent = "Link copied";
      setTimeout(() => (copyBtn.textContent = "Copy link"), 2000);
    } catch {
      window.prompt("Copy this link:", pageUrl);
    }
  };
  const li = document.getElementById("share-linkedin");
  li.href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
  const tweetText = "What drives you to join a group of peers? Ten short questions, about 3 minutes.";
  const x = document.getElementById("share-x");
  x.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(pageUrl)}`;
  const mail = document.getElementById("share-email");
  mail.href = `mailto:?subject=${encodeURIComponent(
    "Peer driver questionnaire"
  )}&body=${encodeURIComponent(`Ten short questions, about 3 minutes. No right answers.\n\n${pageUrl}`)}`;
}

/* Event wiring */
startBtn.addEventListener("click", begin);
nextBtn.addEventListener("click", onNext);
backBtn.addEventListener("click", onBack);
restartBtn.addEventListener("click", () => location.reload());

// (no debug self-checks in v2.1)

