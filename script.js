/* =========================================================
   script.js  —  the "brain" of SWS Suraksha Bot
   1. ASK:     the user types, speaks or taps a button
   2. ANALYSE: we look for red-flag keywords
   3. WARN:    we show the verdict, reason, what to do + 1930
   ========================================================= */

// ---------- Get the parts of the page we need ----------
const chat      = document.getElementById("chat");
const chips     = document.getElementById("chips");
const userInput = document.getElementById("userInput");
const sendBtn   = document.getElementById("sendBtn");
const micBtn    = document.getElementById("micBtn");
const attachBtn = document.getElementById("attachBtn");
const fileInput = document.getElementById("fileInput");
const previewSlot = document.getElementById("previewSlot");

// Picture waiting to be sent + the boxes the user tapped (same as the old bot)
let pendingImage = null;
let selectedFlags = { pin: false, refund: false, unknown: false };

let lang = "en";   // current language: "en", "hi" or "pa"

// School logo file (keep school-logo.png in the same folder as index.html)
const SCHOOL_LOGO = "school-logo.png";

// Language codes used by the phone's voice system
const VOICE_CODE = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };
const SHORT_NAME = { en: "EN", hi: "हिं", pa: "ਪੰ" };


/* =========== 1. SHOWING MESSAGES =========== */

// Add the user's message (right side)
// save = false means "don't put it in history" (used when we reload old history)
function addUserMessage(text, save) {
  const row = document.createElement("div");
  row.className = "msg user";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;          // textContent is safe: no code can run
  row.appendChild(bubble);
  chat.appendChild(row);
  scrollDown();
  if (save !== false) remember({ from: "user", text: text });
}

// Add a picture the user attached (with any words they typed under it)
function addUserImage(src, text) {
  const row = document.createElement("div");
  row.className = "msg user";
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  const img = document.createElement("img");
  img.className = "img-thumb";
  img.alt = "Attached picture";
  img.src = src;
  bubble.appendChild(img);
  if (text) {
    const span = document.createElement("span");
    span.textContent = text;          // safe: no code can run
    bubble.appendChild(span);
  }
  row.appendChild(bubble);
  chat.appendChild(row);
  scrollDown();
}

// Add a bot message (left side).
// item = { key: "greet" }  for normal text
// item = { scenario: {...} }  for a scam card
function addBotMessage(item, save) {
  const row = document.createElement("div");
  row.className = "msg bot";
  // School logo next to every bot message
  const avatar = document.createElement("img");
  avatar.src = SCHOOL_LOGO;
  avatar.alt = "";
  avatar.className = "avatar";
  row.appendChild(avatar);
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  if (item.key === "warning" || item.key === "pinAlert") bubble.className += " pin-warning";
  row.appendChild(bubble);
  chat.appendChild(row);
  showInLanguage(bubble, item, lang);
  scrollDown();
  if (save !== false) {
    if (item.scenario)   remember({ from: "bot", id: item.scenario.id });
    else if (item.image) remember({ from: "bot", image: item.image });
    else                 remember({ from: "bot", key: item.key });
  }
}

// Fill a bot bubble in the chosen language (this is our translate feature)
function showInLanguage(bubble, item, l) {
  let html = "";

  if (item.image) {
    // Result of a picture check: the Suraksha meter + reasons (from the old bot)
    const r = item.image.risk;
    html += '<div class="say">';
    html +=   '<div class="meter-head">' + gaugeSvg(r) +
              '<div><small class="meter-label">' + TEXT[l].meter + '</small>' +
              '<div class="verdict ' + r + '">' + TEXT[l]["meter" + r] + '</div></div></div>';
    if (item.image.flags.length === 0) {
      html += '<p>' + TEXT[l].imgNoFlag + '</p>';
    } else {
      item.image.flags.forEach(function (f) { html += '<p>• ' + TEXT[l][FLAG_EXP[f]] + '</p>'; });
    }
    html += '</div>';
    if (r !== "SAFE") html += '<p class="helpline">📞 ' + TEXT[l].helpline + '</p>';
  } else if (item.scenario) {
    const s = item.scenario;
    const r = (s.verdict === "safe") ? "SAFE" : "DANGER";
    html += '<div class="say">';
    html +=   '<div class="meter-head">' + gaugeSvg(r) +
              '<div><small class="meter-label">' + TEXT[l].meter + '</small>' +
              '<span class="stamp ' + s.verdict + '">' + TEXT[l][s.verdict] + '</span></div></div>';
    html +=   '<h2 class="card-title">' + s.icon + " " + s.title[l] + '</h2>';
    html +=   '<p><b>' + TEXT[l].why + '</b> ' + s.reason[l] + '</p>';
    html +=   '<p><b>' + TEXT[l].todo + '</b> ' + s.todo[l] + '</p>';
    html += '</div>';
    if (s.verdict !== "safe") {
      html += '<p class="helpline">📞 ' + TEXT[l].helpline + '</p>';
    }
  } else {
    html += '<p class="say">' + TEXT[l][item.key] + '</p>';
  }

  // Buttons: Listen + EN / हिं / ਪੰ
  html += '<div class="tools"><button class="speak">' + TEXT[l].listen + '</button>';
  for (const code of ["en", "hi", "pa"]) {
    const on = (code === l) ? " on" : "";
    html += '<button class="tr' + on + '" data-to="' + code + '">' + SHORT_NAME[code] + '</button>';
  }
  html += '</div>';

  bubble.innerHTML = html;

  // When a language button is tapped, show this same reply in that language
  bubble.querySelectorAll(".tr").forEach(function (btn) {
    btn.onclick = function () { showInLanguage(bubble, item, btn.dataset.to); };
  });
  // When Listen is tapped, read the reply aloud
  bubble.querySelector(".speak").onclick = function () {
    speak(bubble.querySelector(".say").innerText, l);
  };
}

// Show "..." for a moment, then the bot replies (feels more natural)
function botReply(items) {
  const row = document.createElement("div");
  row.className = "msg bot";
  row.innerHTML = '<div class="bubble dots"><span></span><span></span><span></span></div>';
  chat.appendChild(row);
  scrollDown();

  setTimeout(function () {
    row.remove();
    items.forEach(function (item) { addBotMessage(item); });
  }, 600);
}

function scrollDown() {
  chat.scrollTop = chat.scrollHeight;
}

// The Suraksha meter: a small half-circle gauge (green / orange / red)
function gaugeSvg(risk) {
  const rot = risk === "SAFE" ? -60 : risk === "DANGER" ? 60 : 0;
  return '<svg class="gauge" viewBox="0 0 240 130" aria-hidden="true">' +
    '<path d="M 20 120 A 100 100 0 0 1 70 33.4" fill="none" stroke="#2F7A4D" stroke-width="20" stroke-linecap="round"/>' +
    '<path d="M 70 33.4 A 100 100 0 0 1 170 33.4" fill="none" stroke="#C87F1E" stroke-width="20" stroke-linecap="round"/>' +
    '<path d="M 170 33.4 A 100 100 0 0 1 220 120" fill="none" stroke="#B23A2E" stroke-width="20" stroke-linecap="round"/>' +
    '<g transform="translate(120,120) rotate(' + rot + ')"><rect x="-4" y="-88" width="8" height="88" rx="4" fill="currentColor"/></g>' +
    '<circle cx="120" cy="120" r="11" fill="currentColor"/></svg>';
}


/* =========== 2. THE BRAIN: finding the scam =========== */

// Give 1 point for each keyword found. The scenario with most points wins.
function findScenario(text) {
  text = text.toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const s of SCENARIOS) {
    let score = 0;
    for (const word of s.keywords) {
      if (text.includes(word.toLowerCase())) score++;
    }
    if (score > bestScore) {
      best = s;
      bestScore = score;
    }
  }
  return best;   // null if nothing matched
}

// Hide numbers that could be a PIN, OTP, phone or account number
function hideSecrets(text) {
  let found = false;
  const talksAboutPin = /otp|pin|ओटीपी|पिन|ਓਟੀਪੀ|ਪਿੰਨ/i.test(text);

  // 9 or more digits = phone / account / card number
  text = text.replace(/\d[\d\s-]{7,}\d/g, function () { found = true; return "••••••"; });

  // 4 to 6 digits next to the word OTP or PIN
  if (talksAboutPin) {
    text = text.replace(/\b\d{4,6}\b/g, function () { found = true; return "••••"; });
  }
  return { text: text, found: found };
}

// Main function: runs every time the user sends something
function handleUserText(raw) {
  if (raw.trim() === "") return;

  const safe = hideSecrets(raw);
  addUserMessage(safe.text);

  const replies = [];
  if (safe.found) replies.push({ key: "pinAlert" });

  const s = findScenario(safe.text);
  if (s) replies.push({ scenario: s });
  else   replies.push({ key: "notSure" });

  botReply(replies);
}


/* =========== 3. BUTTONS AND INPUTS =========== */

// Send button and Enter key
// If a picture is waiting, send it with the words; otherwise check the words
function submit(text) {
  if (pendingImage) handleImageSend(text);
  else handleUserText(text);
}

sendBtn.onclick = function () {
  submit(userInput.value);
  userInput.value = "";
  userInput.focus();
};
userInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") sendBtn.onclick();
});

// Quick buttons for the 17 situations
function drawChips() {
  chips.innerHTML = "";
  SCENARIOS.forEach(function (s) {
    const b = document.createElement("button");
    b.className = "chip";
    b.textContent = s.icon + " " + s.title[lang];
    b.onclick = function () {
      addUserMessage(s.title[lang]);
      botReply([{ scenario: s }]);
    };
    chips.appendChild(b);
  });
}

// Language buttons at the top
document.querySelectorAll(".lang-btn").forEach(function (btn) {
  btn.onclick = function () { setLanguage(btn.dataset.lang); };
});

function setLanguage(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll(".lang-btn").forEach(function (b) {
    b.classList.toggle("active", b.dataset.lang === l);
  });
  // Change every element that has data-t="..."
  document.querySelectorAll("[data-t]").forEach(function (el) {
    el.textContent = TEXT[l][el.dataset.t];
  });
  userInput.placeholder = TEXT[l].placeholder;
  document.getElementById("historyBtn").title = TEXT[l].historyLbl;
  document.getElementById("clearBtn").title   = TEXT[l].clearLbl;
  drawChips();
  renderPreview();   // the picture bar changes language too
}


/* =========== 4. ATTACHMENT (works like the old Suraksha UPI bot) =========== */
// 1) Pick a picture  ->  2) a bar shows above the typing box with 3 buttons
// 3) tap what the picture shows  ->  4) Send  ->  the bot shows the Suraksha meter.
// The picture stays only on this phone. It is NOT uploaded anywhere.

// Each tapped box adds points. 3+ = Danger, 1-2 = Be careful, 0 = Looks safe.
const FLAG_POINTS = { pin: 3, refund: 1, unknown: 1 };
const FLAG_LABEL  = { pin: "flagPin", refund: "flagRefund", unknown: "flagUnknown" };
const FLAG_EXP    = { pin: "expPin",  refund: "expRefund",  unknown: "expUnknown" };

attachBtn.onclick = function () { fileInput.click(); };

fileInput.onchange = function () {
  const file = fileInput.files[0];
  if (!file) return;

  if (file.type.startsWith("image/")) {
    const reader = new FileReader();
    reader.onload = function () {
      pendingImage = reader.result;
      selectedFlags = { pin: false, refund: false, unknown: false };
      renderPreview();
      userInput.focus();
    };
    reader.readAsDataURL(file);
  } else if (file.name.endsWith(".txt")) {
    // Read a text file and check it like a typed message
    file.text().then(function (words) { handleUserText(words.slice(0, 600)); });
  } else {
    botReply([{ key: "attachOther" }]);
  }
  fileInput.value = "";   // so the same file can be picked again
};

// The bar above the typing box: small picture, message, ✕, and the 3 buttons
function renderPreview() {
  previewSlot.innerHTML = "";
  if (!pendingImage) return;

  const bar = document.createElement("div");
  bar.className = "preview";

  const top = document.createElement("div");
  top.className = "preview-top";
  const thumb = document.createElement("img");
  thumb.src = pendingImage;
  thumb.alt = "";
  top.appendChild(thumb);
  const msg = document.createElement("span");
  msg.textContent = "📎 " + TEXT[lang].imgAttached;
  top.appendChild(msg);
  const rm = document.createElement("button");
  rm.className = "preview-x";
  rm.textContent = "✕";
  rm.title = TEXT[lang].removeImg;
  rm.setAttribute("aria-label", TEXT[lang].removeImg);
  rm.onclick = function () { pendingImage = null; renderPreview(); };
  top.appendChild(rm);

  const flags = document.createElement("div");
  flags.className = "flag-row";
  ["pin", "refund", "unknown"].forEach(function (key) {
    const b = document.createElement("button");
    b.className = "flag-btn" + (selectedFlags[key] ? " on" : "");
    b.textContent = TEXT[lang][FLAG_LABEL[key]];
    b.setAttribute("aria-pressed", selectedFlags[key] ? "true" : "false");
    b.onclick = function () { selectedFlags[key] = !selectedFlags[key]; renderPreview(); };
    flags.appendChild(b);
  });

  bar.appendChild(top);
  bar.appendChild(flags);
  previewSlot.appendChild(bar);
}

// Send the picture (plus any words) and check it
function handleImageSend(raw) {
  const safe = hideSecrets(raw.trim());
  addUserImage(pendingImage, safe.text);
  remember({ from: "user", text: "📎 🖼️ " + safe.text });   // we save only a note, never the picture

  // Points from the tapped boxes (strongest first)
  const flags = ["pin", "refund", "unknown"].filter(function (k) { return selectedFlags[k]; });
  let score = 0;
  flags.forEach(function (k) { score += FLAG_POINTS[k]; });

  // Points from the typed words
  const s = safe.text ? findScenario(safe.text) : null;
  if (s && s.verdict !== "safe") score += 3;

  const risk = score >= 3 ? "DANGER" : score >= 1 ? "CAUTION" : "SAFE";

  const replies = [];
  if (safe.found) replies.push({ key: "pinAlert" });
  replies.push({ image: { flags: flags, risk: risk } });
  if (s) replies.push({ scenario: s });     // also show the matching scam card

  pendingImage = null;
  selectedFlags = { pin: false, refund: false, unknown: false };
  renderPreview();
  botReply(replies);
}


/* =========== 5. VOICE: speak to the bot =========== */
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

micBtn.onclick = function () {
  if (!SpeechRec) { botReply([{ key: "noMic" }]); return; }

  const rec = new SpeechRec();
  rec.lang = VOICE_CODE[lang];           // listen in the chosen language
  rec.interimResults = false;

  rec.onstart  = function () {
    micBtn.classList.add("listening");
    userInput.placeholder = TEXT[lang].listening;
  };
  rec.onresult = function (e) { submit(e.results[0][0].transcript); };
  rec.onerror  = function () { botReply([{ key: "micError" }]); };
  rec.onend    = function () {
    micBtn.classList.remove("listening");
    userInput.placeholder = TEXT[lang].placeholder;
  };
  rec.start();
};


/* =========== 6. VOICE: the bot reads aloud =========== */
function speak(text, l) {
  if (!("speechSynthesis" in window)) { botReply([{ key: "noVoice" }]); return; }
  speechSynthesis.cancel();   // stop anything already speaking

  const code = VOICE_CODE[l];
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(function (v) { return v.lang.replace("_", "-") === code; })
             || voices.find(function (v) { return v.lang.startsWith(l); });

  if (voices.length > 0 && !voice) { botReply([{ key: "noVoice" }]); return; }

  const talk = new SpeechSynthesisUtterance(text);
  talk.lang = code;
  if (voice) talk.voice = voice;
  talk.rate = 0.95;
  speechSynthesis.speak(talk);
}
// Some phones load voices late; this asks for them early
if ("speechSynthesis" in window) speechSynthesis.getVoices();


/* =========== 7. HISTORY (saved only on this phone) =========== */
// localStorage is a small box inside the browser that keeps data after closing.
// We save every chat with the bot. Each chat is a list of messages.
// We only save the hidden (••••) version of messages, never pictures.
const HISTORY_KEY = "sws-suraksha-chats";
let allChats = loadChats();     // [ { id, time, messages: [...] }, ... ]
let currentId = allChats.length > 0 ? allChats[allChats.length - 1].id : null;

function loadChats() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch (e) {
    return [];   // if the browser blocks storage, start empty
  }
}

function saveChats() {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(allChats)); } catch (e) {}
}

// Find the chat that is open right now
function currentChat() {
  return allChats.find(function (c) { return c.id === currentId; });
}

// Add one message to the open chat (a new chat is made on the first message)
function remember(entry) {
  let c = currentChat();
  if (!c) {
    currentId = Date.now();
    c = { id: currentId, time: Date.now(), messages: [] };
    allChats.push(c);
    if (allChats.length > 50) allChats.shift();   // keep only the newest 50 chats
  }
  c.messages.push(entry);
  saveChats();
}

// Show all messages of the open chat on the screen
function showChat() {
  chat.innerHTML = "";
  startChat();
  const c = currentChat();
  if (!c) return;
  c.messages.forEach(function (m) {
    if (m.from === "user") {
      addUserMessage(m.text, false);
    } else if (m.image) {
      addBotMessage({ image: m.image }, false);
    } else if (m.id) {
      const s = SCENARIOS.find(function (x) { return x.id === m.id; });
      if (s) addBotMessage({ scenario: s }, false);
    } else {
      addBotMessage({ key: m.key }, false);
    }
  });
}

// ----- Clear chat: empty the screen, but KEEP it in history -----
document.getElementById("clearBtn").onclick = function () {
  const hadChat = currentChat();
  currentId = null;              // the next message starts a new chat
  chat.innerHTML = "";
  startChat();
  if (hadChat) addBotMessage({ key: "cleared" }, false);
};

// ----- History: list of past chats with the bot -----
const historyPanel = document.getElementById("historyPanel");
const historyList  = document.getElementById("historyList");
const confirmBox   = document.getElementById("confirmBox");
const LOCALE = { en: "en-IN", hi: "hi-IN", pa: "pa-IN" };

document.getElementById("historyBtn").onclick = function () {
  historyList.innerHTML = "";
  confirmBox.hidden = true;

  if (allChats.length === 0) {
    historyList.innerHTML = '<p class="history-empty">' + TEXT[lang].noHistory + '</p>';
  }

  // newest chat first
  allChats.slice().reverse().forEach(function (c) {
    const userMsgs = c.messages.filter(function (m) { return m.from === "user"; });
    const item = document.createElement("button");
    item.className = "list-group-item list-group-item-action history-item";
    if (c.id === currentId) item.className += " active-chat";

    // Title = the first question in that chat
    const title = document.createElement("span");
    title.className = "d-block text-truncate";
    title.textContent = userMsgs.length ? userMsgs[0].text : "…";
    item.appendChild(title);

    const info = document.createElement("small");
    info.textContent = new Date(c.time).toLocaleString(LOCALE[lang]) +
                       "  |  " + userMsgs.length + " " + TEXT[lang].questions;
    item.appendChild(info);

    // Tap a chat to open it again
    item.onclick = function () {
      currentId = c.id;
      historyPanel.hidden = true;
      showChat();
    };
    historyList.appendChild(item);
  });

  historyPanel.hidden = false;
};

document.getElementById("closeHistory").onclick = function () {
  historyPanel.hidden = true;
};

// ----- Delete all history (inside the History panel, asks first) -----
document.getElementById("deleteAllBtn").onclick = function () { confirmBox.hidden = false; };
document.getElementById("noClear").onclick      = function () { confirmBox.hidden = true; };

document.getElementById("yesClear").onclick = function () {
  allChats = [];
  currentId = null;
  try { localStorage.removeItem(HISTORY_KEY); } catch (e) {}
  confirmBox.hidden = true;
  historyPanel.hidden = true;
  chat.innerHTML = "";
  startChat();
  showPopup("historyDeleted");   // pop-up, not a chat message
};

// ----- Pop-up message: appears at the bottom and hides after 3 seconds -----
let popupTimer;
function showPopup(key) {
  const popup = document.getElementById("popup");
  popup.textContent = "✅ " + TEXT[lang][key];
  popup.hidden = false;
  clearTimeout(popupTimer);
  popupTimer = setTimeout(function () { popup.hidden = true; }, 3000);
}


/* =========== START =========== */
function startChat() {
  addBotMessage({ key: "greet" }, false);
  addBotMessage({ key: "warning" }, false);   // the PIN/OTP reminder the rules ask for, inside the chat
}

setLanguage("en");
showChat();     // opens the last chat (or a fresh one)
