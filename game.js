console.log("Mice & Dice OK 🎲");

let hp = 10;
let progress = 0;
let rolling = false;

/* 🎲 dado */
function rollDice() {
  return Math.floor(Math.random() * 20) + 1;
}

/* 🎮 start */
function startGame() {
  hp = 10;
  progress = 0;

  document.getElementById("start-screen").style.display = "none";
  document.getElementById("game").style.display = "flex";
  document.getElementById("end-screen").style.display = "none";

  updateUI();
  nextEvent();
}

/* 📦 evento */
function nextEvent() {
  const ev = getRandomEvent();

  document.getElementById("event-box").innerText = ev.text;

  const img = document.getElementById("event-image");

  if (ev.image) {
    img.src = ev.image;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }

  renderButtons(ev);

  document.getElementById("dice-result").innerText = "...";
}

/* ⚔️ botões */
function renderButtons(ev) {
  const box = document.getElementById("buttons");

  box.innerHTML = "";

  ev.options.forEach(opt => {

    const btn = document.createElement("button");

    btn.innerText = opt.label;

    btn.onclick = () => playTurn(opt.effect);

    box.appendChild(btn);

  });
}

/* 🎲 jogada */
async function playTurn(effect) {

  if (rolling) return;

  rolling = true;

  const dice = document.getElementById("dice");
  const resultBox = document.getElementById("dice-result");

  const rollingNumber = rollDice();

  // reinicia animação
  dice.classList.remove("roll");
  void dice.offsetWidth;
  dice.classList.add("roll");

  // 🎲 parado
  resultBox.innerText = "...";

  // delay pequeno
  await new Promise(r => setTimeout(r, 120));

  // 🎲 girando
  resultBox.innerText = rollingNumber;

  // duração da rotação
  await new Promise(r => setTimeout(r, 900));

  // 🎲 parado novamente
  resultBox.innerText = "...";

  dice.classList.remove("roll");

  // aplica efeitos
  if (effect === "damage") {
    hp -= Math.floor(rollingNumber / 3);
  }

  if (effect === "heal") {
    hp += 2;
  }

  if (hp > 10) {
    hp = 10;
  }

  progress++;

  updateUI();

  checkEnd();

  // espera antes de trocar evento
  await new Promise(r => setTimeout(r, 1000));

  rolling = false;

  if (hp > 0 && progress < 20) {
    nextEvent();
  }
}

/* 📊 UI */
function updateUI() {
  document.getElementById("hp").innerText = hp;
  document.getElementById("progress").innerText = progress;
}

/* 🏁 fim */
function checkEnd() {

  if (hp <= 0) {
    endGame(false);
  }

  if (progress >= 20) {
    endGame(true);
  }
}

function endGame(win) {

  document.getElementById("game").style.display = "none";

  document.getElementById("end-screen").style.display = "flex";

  document.getElementById("end-icon").innerText =
    win ? "🏆" : "💀";

  document.getElementById("end-text").innerText =
    win ? "Você venceu!" : "Você morreu!";
}

function restartGame() {
  location.reload();
}

function exitGame() {
  location.reload();
}