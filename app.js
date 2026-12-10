
"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const games = [
  // 3–5 yosh
  ["Ranglarni top","Ranglarni tanib ol va to‘g‘ri rangni top.","🎨","Ta'limiy","easy","3-5","color"],
  ["Hayvonlarni top","Hayvonlarni rasmlari va ovozlari orqali tani.","🦁","Ta'limiy","easy","3-5","animal"],
  ["Shakllarni o‘rgan","Doira, kvadrat va uchburchakni ajrat.","🔺","Ta'limiy","easy","3-5","shape"],
  ["Mevalarni ajrat","Mevalarni to‘g‘ri tanlab savatga joyla.","🍎","Puzzle","easy","3-5","fruit"],
  ["Raqamlarni o‘rgan","1 dan 10 gacha raqamlarni top.","🔢","Ta'limiy","easy","3-5","number"],
  ["Puzzle Kids","Bo‘laklardan chiroyli rasmni yig‘.","🧩","Puzzle","easy","3-5","puzzle"],
  ["Baby Memory","Bir xil rasmlarni eslab top.","🐻","Xotira","easy","3-5","memory"],
  ["Mashinalarni joylashtir","Mashinalarni mos joylariga olib bor.","🚗","Puzzle","easy","3-5","car"],
  ["Rang berish","Rasmlarni ranglar bilan bezat.","🖍️","Ijod","easy","3-5","paint"],
  ["Alifboni o‘rgan","Harflarni tanib, to‘g‘ri javobni top.","🔤","Ta'limiy","easy","3-5","letter"],

  // 6–10 yosh
  ["Math Challenge","Matematik misollarni tez va to‘g‘ri yech.","➗","Mantiqiy","medium","6-10","math"],
  ["Word Master","Harflardan kerakli so‘zni top.","📚","Ta'limiy","medium","6-10","word"],
  ["Memory Challenge","Yashirilgan juftliklarni eslab qol.","🧠","Xotira","medium","6-10","memory"],
  ["Space Adventure","Kosmik sayohatda yulduzlarni yig‘.","🚀","Sarguzasht","medium","6-10","space"],
  ["Car Racing Kids","Mashinalar orasidan xavfsiz harakatlan.","🏎️","Poyga","medium","6-10","racing"],
  ["Dino World","Dinozavrlar olamidagi savollarga javob ber.","🦖","Sarguzasht","medium","6-10","dino"],
  ["Fruit Ninja Kids","Uchib kelayotgan mevalarni tanla.","🍉","Arcade","medium","6-10","fruit"],
  ["Maze Runner","Labirintdan chiqish yo‘lini top.","🌀","Mantiqiy","medium","6-10","maze"],
  ["Puzzle Master","Murakkabroq rasmli jumboqni yech.","🧩","Puzzle","medium","6-10","puzzle"],
  ["Animal Quiz","Hayvonlar haqidagi savollarga javob ber.","🐼","Ta'limiy","medium","6-10","quiz"],
  ["Color Match","Bir xil ranglarni moslashtir.","🌈","Puzzle","medium","6-10","color"],
  ["Treasure Hunt","Xazinaga eltuvchi yo‘lni top.","💎","Sarguzasht","medium","6-10","treasure"],
  ["Basketball Challenge","To‘pni savatga tushirishga harakat qil.","🏀","Sport","medium","6-10","basket"],
  ["Soccer Stars","Futbol to‘pini darvozaga yo‘naltir.","⚽","Sport","medium","6-10","football"],
  ["Build Your City","Shaharni binolar bilan rivojlantir.","🏙️","Strategiya","medium","6-10","build"],

  // 11–16 yosh
  ["3D Car Racing","Poygada yo‘ldagi to‘siqlardan qoch.","🏎️","Poyga","hard","11-16","racing"],
  ["Subway Runner","Cheksiz yo‘lda to‘siqlardan sakrab o‘t.","🏃","Arcade","hard","11-16","runner"],
  ["Basketball Pro","Aniq nishonga olib savatga to‘p tashla.","🏀","Sport","hard","11-16","basket"],
  ["Football Penalty","Darvozaga aniq penalti tep.","⚽","Sport","hard","11-16","football"],
  ["Chess Master","Shaxmat yurishlarini mashq qil.","♟️","Strategiya","hard","11-16","chess"],
  ["Sudoku Challenge","Raqamlar bilan sudoku jumboqlarini yech.","🔢","Mantiqiy","hard","11-16","sudoku"],
  ["Tower Defense","Strategik joylashtirish orqali minoralarni himoya qil.","🏰","Strategiya","hard","11-16","tower"],
  ["Space Shooter","Kosmik nishonlarni mo‘ljalga ol.","🛸","Arcade","hard","11-16","shooter"],
  ["Parkour Challenge","Sakrash vaqtini to‘g‘ri tanla.","🤸","Arcade","hard","11-16","parkour"],
  ["Drift Racing","Burilishlarda mashinani boshqar.","🏁","Poyga","hard","11-16","drift"],
  ["Logic Master","Mantiqiy ketma-ketlikni davom ettir.","💡","Mantiqiy","hard","11-16","logic"],
  ["Escape Room","Xonadan chiqish uchun jumboqlarni yech.","🔐","Puzzle","hard","11-16","escape"],
  ["Block Puzzle","Bloklarni joylashtirib qatorlarni to‘ldir.","🟦","Puzzle","hard","11-16","blocks"],
  ["Racing Simulator","Reaksiya va boshqaruv mahoratingni sinab ko‘r.","🚘","Poyga","hard","11-16","racing"],
  ["Strategy Battle","Strategik qarorlar bilan bosqichlardan o‘t.","🛡️","Strategiya","hard","11-16","strategy"]
].map((g, i) => ({
  id: i + 1, title: g[0], description: g[1], emoji: g[2],
  category: g[3], difficulty: g[4], age: g[5], type: g[6]
}));

const ageInfo = {
  "3-5": { label: "3–5 yosh", title: "Kichkintoylar olami", welcome: "O‘rganamiz, ranglaymiz va quvnoq o‘ynaymiz!", theme: "little" },
  "6-10": { label: "6–10 yosh", title: "Sarguzashtlar olami", welcome: "Yangi topshiriqlar va sarguzashtlar seni kutmoqda!", theme: "junior" },
  "11-16": { label: "11–16 yosh", title: "Gamerlar olami", welcome: "Rekordlarni yangila va mahoratingni sinab ko‘r!", theme: "teen" }
};

const categories = ["Barchasi","Sarguzasht","Poyga","Mantiqiy","Puzzle","Sport","Ta'limiy","Xotira","Strategiya","Arcade","Ijod"];
const state = {
  age: null, category: "Barchasi", search: "", sort: "default",
  currentGame: null, score: 0, level: 1, round: 0, paused: false,
  sound: true, parentA: 0, parentB: 0
};

const load = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem("playora_" + key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => localStorage.setItem("playora_" + key, JSON.stringify(value));

let player = load("player", { name: "", favorites: [], played: [], stars: 0, best: 0, history: [] });

function renderCategories() {
  $("#categoryList").innerHTML = categories.map(c =>
    `<button class="category-chip ${state.category === c ? "active" : ""}" data-category="${c}">${c === "Barchasi" ? "✨ " : ""}${c}</button>`
  ).join("");
  $$("#categoryList button").forEach(btn => btn.addEventListener("click", () => {
    state.category = btn.dataset.category;
    renderCategories();
    renderGames();
  }));
}

function visibleGames() {
  let list = games.filter(g => g.age === state.age);
  if (state.category !== "Barchasi") {
    list = list.filter(g => g.category.toLowerCase().includes(state.category.toLowerCase()));
  }
  if (state.search) {
    const q = state.search.toLowerCase();
    list = list.filter(g => `${g.title} ${g.description} ${g.category} ${g.type}`.toLowerCase().includes(q));
  }
  if (state.sort === "az") list.sort((a,b) => a.title.localeCompare(b.title));
  if (state.sort === "za") list.sort((a,b) => b.title.localeCompare(a.title));
  return list;
}

function gameCard(g) {
  const favorite = player.favorites.includes(g.id);
  return `<article class="game-card">
    <div class="game-art">
      <span class="art-emoji">${g.emoji}</span>
      <span class="game-age">${ageInfo[g.age].label}</span>
      <button class="favorite-btn ${favorite ? "active" : ""}" data-fav="${g.id}" aria-label="Sevimlilarga qo‘shish">${favorite ? "♥" : "♡"}</button>
    </div>
    <div class="game-info">
      <h3>${g.title}</h3>
      <p>${g.description}</p>
      <div class="game-tags"><span>${g.category}</span><span>${g.difficulty === "easy" ? "Oson" : g.difficulty === "medium" ? "O‘rtacha" : "Murakkab"}</span></div>
      <button class="play-btn" data-play="${g.id}">▶ O‘ynash</button>
    </div>
  </article>`;
}

function renderGames() {
  const list = visibleGames();
  $("#gamesGrid").innerHTML = list.map(gameCard).join("");
  $("#resultCount").textContent = `${list.length} ta o‘yin`;
  $("#emptyState").classList.toggle("hidden", list.length !== 0);
  $("#gamesGrid").classList.toggle("hidden", list.length === 0);
  $$("#gamesGrid [data-play]").forEach(b => b.addEventListener("click", () => openGame(+b.dataset.play)));
  $$("#gamesGrid [data-fav]").forEach(b => b.addEventListener("click", () => toggleFavorite(+b.dataset.fav)));
}

function chooseAge(age) {
  state.age = age;
  save("age", age);
  $("#ageScreen").classList.add("hidden");
  $("#mainContent").classList.remove("hidden");
  $("#currentAge").textContent = "Yosh: " + ageInfo[age].label;
  $("#welcomeTitle").textContent = ageInfo[age].title;
  $("#welcomeText").textContent = ageInfo[age].welcome;
  $("#gamesSubtitle").textContent = ageInfo[age].welcome;
  document.body.dataset.age = age;
  state.category = "Barchasi";
  renderCategories();
  renderGames();
  updateProfile();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

$$(".age-card").forEach(btn => btn.addEventListener("click", () => chooseAge(btn.dataset.age)));
$("#changeAge").addEventListener("click", openParentGate);
$("#changeAgeHero").addEventListener("click", openParentGate);

function toggleFavorite(id) {
  player.favorites = player.favorites.includes(id)
    ? player.favorites.filter(x => x !== id)
    : [...player.favorites, id];
  save("player", player);
  renderGames();
  updateProfile();
}

function openGame(id) {
  const game = games.find(g => g.id === id);
  if (!game) return;
  state.currentGame = game;
  state.score = 0;
  state.round = 0;
  state.level = 1;
  state.paused = false;
  $("#gameTitle").textContent = game.title;
  $("#gameCategory").textContent = game.category.toUpperCase();
  $("#gameModal").classList.remove("hidden");
  $("#gameFeedback").textContent = "To‘g‘ri javoblar uchun ball yig‘!";
  updateGameMeta();
  renderGameRound();
}

function updateGameMeta() {
  $("#gameScore").textContent = "⭐ " + state.score;
  $("#gameLevel").textContent = "Level " + state.level;
  $("#gameSound").textContent = state.sound ? "🔊 Ovoz" : "🔇 Ovoz";
}

function randomChoice(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function renderGameRound() {
  const g = state.currentGame;
  if (!g) return;
  updateGameMeta();
  const area = $("#gameArea");
  const type = g.type;
  const round = state.round;

  if (type === "color" || type === "paint") {
    const colors = [{n:"Qizil",v:"#f05b68"},{n:"Ko‘k",v:"#4b9cff"},{n:"Yashil",v:"#4ac78c"},{n:"Sariq",v:"#f4c84c"}];
    const answer = randomChoice(colors);
    const opts = [...colors].sort(() => Math.random() - .5);
    area.innerHTML = `<div><div class="game-question"> ${type === "paint" ? "Qaysi rangni tanlaysan?" : answer.n + " rangni top!"}</div><div class="answer-grid">${opts.map(c => `<button class="answer-btn" data-answer="${c.n}" style="background:${c.v};color:#fff">${type === "paint" ? "🎨" : c.n}</button>`).join("")}</div></div>`;
    area.dataset.correct = answer.n;
  } else if (type === "number" || type === "math") {
    const a = 1 + Math.floor(Math.random() * (type === "number" ? 9 : 20));
    const b = 1 + Math.floor(Math.random() * (type === "number" ? 5 : 15));
    const correct = type === "number" ? a : a + b;
    const options = [...new Set([correct, correct + 1, Math.max(1,correct - 1), correct + 3])].sort(() => Math.random() - .5);
    area.innerHTML = `<div><div class="game-question">${type === "number" ? "Qaysi raqam?" : `${a} + ${b} = ?`}</div><div class="answer-grid">${options.map(n => `<button class="answer-btn" data-answer="${n}">${n}</button>`).join("")}</div></div>`;
    area.dataset.correct = correct;
  } else if (type === "animal" || type === "quiz" || type === "dino") {
    const items = type === "dino"
      ? [{q:"Qaysi biri dinozavr?",a:"🦖",o:["🦖","🐱","🐟"]},{q:"Dinozavrlar qachon yashagan?",a:"Qadimda",o:["Hozir","Qadimda","Kelajakda"]}]
      : [{q:"Qaysi hayvon miyovlaydi?",a:"🐱",o:["🐱","🐶","🐮"]},{q:"Qaysi hayvon eng baland?",a:"🦒",o:["🐰","🦒","🐸"]},{q:"Qaysi hayvon suvda yashaydi?",a:"🐟",o:["🐦","🐟","🐴"]}];
    const item = items[round % items.length];
    area.innerHTML = `<div><div class="game-question">${item.q}</div><div class="answer-grid">${item.o.map(x => `<button class="answer-btn" data-answer="${x}">${x}</button>`).join("")}</div></div>`;
    area.dataset.correct = item.a;
  } else if (type === "shape" || type === "fruit" || type === "letter" || type === "word") {
    const sets = {
      shape: [{q:"Doirani tanla",a:"⚪",o:["⚪","🟥","🔺"]},{q:"Uchburchakni tanla",a:"🔺",o:["🟦","🔺","⚪"]}],
      fruit: [{q:"Qaysi biri meva?",a:"🍎",o:["🚗","🍎","⚽"]},{q:"Sariq mevani top",a:"🍌",o:["🍇","🍌","🍓"]}],
      letter: [{q:"A harfini top",a:"A",o:["B","A","D"]},{q:"B harfini top",a:"B",o:["C","D","B"]}],
      word: [{q:"Qaysi so‘z hayvon?",a:"Mushuk",o:["Mushuk","Stol","Kitob"]},{q:"Qaysi so‘z meva?",a:"Olma",o:["Uy","Olma","Qalam"]}]
    };
    const item = sets[type][round % sets[type].length];
    area.innerHTML = `<div><div class="game-question">${item.q}</div><div class="answer-grid">${item.o.map(x => `<button class="answer-btn" data-answer="${x}">${x}</button>`).join("")}</div></div>`;
    area.dataset.correct = item.a;
  } else if (type === "memory") {
    const icons = ["🍎","🚀","🐻","⭐"];
    const shuffled = [...icons,...icons].sort(() => Math.random() - .5);
    area.innerHTML = `<div><div class="game-question">Bir xil rasmlarni top!</div><div class="answer-grid">${shuffled.map((x,i) => `<button class="answer-btn memory-card" data-memory="${x}" data-index="${i}">❔</button>`).join("")}</div></div>`;
    let selected = [];
    area.querySelectorAll("[data-memory]").forEach(btn => btn.addEventListener("click", () => {
      if (btn.disabled || selected.length === 2) return;
      btn.textContent = btn.dataset.memory;
      selected.push(btn);
      if (selected.length === 2) {
        if (selected[0].dataset.memory === selected[1].dataset.memory) {
          selected.forEach(x => x.disabled = true);
          addPoints(10, "Ajoyib! Juftlik topildi.");
        } else {
          setTimeout(() => selected.forEach(x => x.textContent = "❔"), 650);
        }
        selected = [];
      }
    }));
    return;
  } else if (type === "racing" || type === "runner" || type === "drift" || type === "parkour") {
    const obstacles = ["⬅️","⬆️","➡️"];
    const correct = randomChoice(obstacles);
    area.innerHTML = `<div><div class="game-question">${type === "parkour" ? "Qaysi tomonga sakraysan?" : "To‘siqdan qochish uchun yo‘nalishni tanla!"}</div><div style="font-size:55px;margin:12px">🏁 🚗</div><div class="answer-grid">${obstacles.map(x => `<button class="answer-btn" data-answer="${x}">${x}</button>`).join("")}</div></div>`;
    area.dataset.correct = correct;
  } else if (type === "basket" || type === "football") {
    const target = Math.floor(Math.random() * 3);
    area.innerHTML = `<div><div class="game-question">${type === "basket" ? "To‘pni savatga yo‘naltir!" : "Darvozaning qaysi burchagini tanlaysan?"}</div><div style="font-size:65px">${type === "basket" ? "🏀" : "⚽"}</div><div class="answer-grid">${["Chap","Markaz","O‘ng"].map((x,i) => `<button class="answer-btn" data-answer="${i}">${x}</button>`).join("")}</div></div>`;
    area.dataset.correct = target;
  } else if (type === "maze" || type === "treasure" || type === "escape") {
    const correct = Math.floor(Math.random() * 4);
    area.innerHTML = `<div><div class="game-question">${type === "treasure" ? "Xazina qaysi yo‘lda?" : "To‘g‘ri yo‘lni top!"}</div><div style="font-size:65px">🗺️ 💎</div><div class="answer-grid">${["⬅️","⬆️","➡️","⬇️"].map((x,i) => `<button class="answer-btn" data-answer="${i}">${x}</button>`).join("")}</div></div>`;
    area.dataset.correct = correct;
  } else if (type === "sudoku" || type === "logic" || type === "chess" || type === "tower" || type === "strategy" || type === "build" || type === "space" || type === "shooter" || type === "puzzle" || type === "blocks" || type === "car") {
    const qs = [
      {q:"Ketma-ketlikni davom ettir: 2, 4, 6, ?",a:"8",o:["7","8","10"]},
      {q:"Bir haftada necha kun bor?",a:"7",o:["5","7","10"]},
      {q:"Qaysi biri eng katta?",a:"9",o:["3","6","9"]},
      {q:"5 × 3 = ?",a:"15",o:["10","15","20"]}
    ];
    const item = qs[round % qs.length];
    area.innerHTML = `<div><div class="game-question">${item.q}</div><div class="answer-grid">${item.o.map(x => `<button class="answer-btn" data-answer="${x}">${x}</button>`).join("")}</div></div>`;
    area.dataset.correct = item.a;
  } else {
    const qs = [
      {q:"Qaysi biri yulduz?",a:"⭐",o:["⭐","🌙","☀️"]},
      {q:"Qaysi rang ko‘k?",a:"Ko‘k",o:["Qizil","Ko‘k","Yashil"]},
      {q:"2 + 3 = ?",a:"5",o:["4","5","6"]}
    ];
    const item = qs[round % qs.length];
    area.innerHTML = `<div><div class="game-question">${item.q}</div><div class="answer-grid">${item.o.map(x => `<button class="answer-btn" data-answer="${x}">${x}</button>`).join("")}</div></div>`;
    area.dataset.correct = item.a;
  }

  area.querySelectorAll("[data-answer]").forEach(btn => btn.addEventListener("click", () => {
    const correct = String(area.dataset.correct) === btn.dataset.answer;
    if (correct) {
      addPoints(10, "To‘g‘ri! Barakalla! ⭐");
      state.round++;
      if (state.round % 5 === 0) state.level++;
      setTimeout(renderGameRound, 550);
    } else {
      $("#gameFeedback").textContent = "Yana bir bor urinib ko‘r! 💪";
      btn.style.borderColor = "#ff6688";
    }
  }));
}

function addPoints(points, message) {
  state.score += points;
  $("#gameFeedback").textContent = message;
  updateGameMeta();
  if (state.score > player.best) player.best = state.score;
  save("player", player);
  updateProfile();
}

function finishGame() {
  if (!state.currentGame) return;
  const g = state.currentGame;
  player.stars += Math.floor(state.score / 10);
  player.played = [...new Set([...player.played, g.id])];
  player.history.unshift({ title: g.title, score: state.score, date: new Date().toLocaleDateString("uz-UZ") });
  player.history = player.history.slice(0, 10);
  save("player", player);
  updateProfile();
  $("#gameArea").innerHTML = `<div><div style="font-size:65px">🏆</div><h2>Barakalla!</h2><p>Natijang: <strong>${state.score}</strong> ball</p><p>Yig‘ilgan yulduzlar: ⭐ ${Math.floor(state.score / 10)}</p></div>`;
  $("#gameFeedback").textContent = "Yana o‘ynash yoki boshqa o‘yinni tanlash mumkin.";
}

$("#restartGame").addEventListener("click", () => {
  if (state.currentGame) openGame(state.currentGame.id);
});
$("#nextLevel").addEventListener("click", () => {
  if (!state.currentGame) return;
  state.level++;
  state.round = 0;
  state.score += 5;
  renderGameRound();
  $("#gameFeedback").textContent = "Yangi bosqich boshlandi!";
});
$("#gameSound").addEventListener("click", () => {
  state.sound = !state.sound;
  updateGameMeta();
});
$("#closeGame").addEventListener("click", () => {
  finishGame();
  setTimeout(() => $("#gameModal").classList.add("hidden"), 1100);
});
$("#gameModal").addEventListener("click", e => {
  if (e.target === $("#gameModal")) $("#gameModal").classList.add("hidden");
});

function updateProfile() {
  $("#totalStars").textContent = player.stars;
  $("#playedCount").textContent = player.played.length;
  $("#profileStars").textContent = player.stars;
  $("#profilePlayed").textContent = player.played.length;
  $("#profileBest").textContent = player.best;
  $("#profileName").textContent = player.name || "PLAYORA o‘yinchisi";
  $("#profileAge").textContent = "Yosh guruhi: " + (state.age ? ageInfo[state.age].label : "tanlanmagan");
  $("#playerNameInput").value = player.name || "";
  $("#levelText").textContent = `${Math.floor(player.stars / 10) + 1}-daraja`;
  $("#favoriteGrid").innerHTML = games.filter(g => player.favorites.includes(g.id)).map(gameCard).join("") || "<p>Hali sevimli o‘yin yo‘q.</p>";
  $("#historyList").innerHTML = player.history.map(h => `<div class="history-item"><strong>${h.title}</strong><span>${h.score} ball · ${h.date}</span></div>`).join("") || "<p>Hali o‘yin tarixi yo‘q.</p>";
  $("#gameCount").textContent = games.filter(g => g.age === state.age).length;
  $$("#favoriteGrid [data-play]").forEach(b => b.addEventListener("click", () => openGame(+b.dataset.play)));
  $$("#favoriteGrid [data-fav]").forEach(b => b.addEventListener("click", () => toggleFavorite(+b.dataset.fav)));
}

$("#saveName").addEventListener("click", () => {
  player.name = $("#playerNameInput").value.trim().slice(0,20);
  save("player", player);
  updateProfile();
});
$("#profileNav").addEventListener("click", () => {
  $("#profilePanel").classList.remove("hidden");
  $("#profilePanel").scrollIntoView({ behavior: "smooth" });
});
$("#closeProfile").addEventListener("click", () => $("#profilePanel").classList.add("hidden"));
$("#favoritesNav").addEventListener("click", () => {
  $("#profilePanel").classList.remove("hidden");
  $("#profilePanel").scrollIntoView({ behavior: "smooth" });
  $("#favoriteGrid").scrollIntoView({ behavior: "smooth", block: "center" });
});

$("#searchInput").addEventListener("input", e => {
  state.search = e.target.value.trim();
  renderGames();
});
$("#clearSearch").addEventListener("click", () => {
  $("#searchInput").value = "";
  state.search = "";
  renderGames();
});
$("#sortSelect").addEventListener("change", e => {
  state.sort = e.target.value;
  renderGames();
});

function toggleTheme() {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  save("theme", dark ? "dark" : "light");
  $("#themeToggle").textContent = dark ? "☀" : "☾";
}
$("#themeToggle").addEventListener("click", toggleTheme);
if (load("theme","light") === "dark") {
  document.body.classList.add("dark");
  $("#themeToggle").textContent = "☀";
}

$("#hamburger").addEventListener("click", () => $("#navLinks").classList.toggle("open"));
$$(".nav-links a").forEach(a => a.addEventListener("click", () => $("#navLinks").classList.remove("open")));
$("#homeLink").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

function openParentGate() {
  const a = 3 + Math.floor(Math.random() * 7);
  const b = 2 + Math.floor(Math.random() * 6);
  state.parentA = a;
  state.parentB = b;
  $("#parentQuestion").textContent = `${a} + ${b} = ?`;
  $("#parentAnswer").value = "";
  $("#parentFeedback").textContent = "";
  $("#parentModal").classList.remove("hidden");
}
$("#parentSettings").addEventListener("click", openParentGate);
$("#closeParent").addEventListener("click", () => $("#parentModal").classList.add("hidden"));
$("#parentConfirm").addEventListener("click", () => {
  if (+$("#parentAnswer").value === state.parentA + state.parentB) {
    $("#parentModal").classList.add("hidden");
    $("#ageScreen").classList.remove("hidden");
  } else {
    $("#parentFeedback").textContent = "Javob noto‘g‘ri. Qayta urinib ko‘ring.";
  }
});

$("#yearNow").textContent = new Date().getFullYear();

const savedAge = load("age", null);
if (savedAge && ageInfo[savedAge]) chooseAge(savedAge);
else {
  $("#ageScreen").classList.remove("hidden");
  $("#mainContent").classList.add("hidden");
}
