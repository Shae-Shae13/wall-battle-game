const arena = document.getElementById("arena");
const wall = document.getElementById("wall");
const blueHealthEl = document.getElementById("blueHealth");
const redHealthEl = document.getElementById("redHealth");
const blueGoldEl = document.getElementById("blueGold");
const redGoldEl = document.getElementById("redGold");
const message = document.getElementById("message");

const game = {
  blueHealth: 1000,
  redHealth: 1000,
  blueGold: 300,
  redGold: 300,
  troops: [],
  over: false
};

const stats = {
  soldier: { cost: 50, health: 100, damage: 10, speed: 1.25 },
  tank: { cost: 120, health: 260, damage: 24, speed: 0.75 }
};

function arenaRect() {
  return arena.getBoundingClientRect();
}

function spawnTroop(team, type) {
  if (game.over) return;
  const stat = stats[type];
  const goldKey = `${team}Gold`;

  if (game[goldKey] < stat.cost) {
    flashMessage(`${team.toUpperCase()} needs ${stat.cost - game[goldKey]} more gold`, 600);
    return;
  }

  game[goldKey] -= stat.cost;
  const rect = arenaRect();
  const y = 220 + Math.random() * 180;
  const x = team === "blue" ? 120 : rect.width - 160;

  const element = document.createElement("div");
  element.className = `troop ${type} ${team === "red" ? "red" : ""}`;
  element.textContent = type === "tank" ? "TANK" : "SOL";

  const healthBar = document.createElement("div");
  healthBar.className = "health-bar";
  element.appendChild(healthBar);
  arena.appendChild(element);

  game.troops.push({
    team,
    type,
    element,
    healthBar,
    x,
    y,
    health: stat.health,
    maxHealth: stat.health,
    damage: stat.damage,
    speed: stat.speed,
    cooldown: 0
  });

  updateUI();
}

function troopWidth(troop) {
  return troop.element.offsetWidth;
}

function updateTroops() {
  if (game.over) return;
  const rect = arenaRect();
  const wallRect = wall.getBoundingClientRect();
  const wallLeft = wallRect.left - rect.left;
  const wallRight = wallRect.right - rect.left;

  for (const troop of [...game.troops]) {
    if (troop.health <= 0) continue;

    troop.cooldown = Math.max(0, troop.cooldown - 1);
    const direction = troop.team === "blue" ? 1 : -1;

    let target = null;
    for (const opponent of game.troops) {
      if (opponent.team === troop.team || opponent.health <= 0) continue;
      const distance = Math.abs(opponent.x - troop.x);
      if (distance < (target ? Math.abs(target.x - troop.x) : 999)) {
        target = opponent;
      }
    }

    if (target) {
      const distance = Math.abs(target.x - troop.x);
      if (distance < 52) {
        if (troop.cooldown === 0) {
          target.health -= troop.damage;
          troop.cooldown = 35;
          troop.element.style.filter = "brightness(1.8)";
          setTimeout(() => troop.element.style.filter = "", 100);
        }
      } else {
        troop.x += direction * troop.speed;
      }
    } else {
      const blockedByWall = troop.team === "blue"
        ? troop.x + troopWidth(troop) >= wallLeft
        : troop.x <= wallRight;

      if (!blockedByWall) {
        troop.x += direction * troop.speed;
      }
    }

    troop.element.style.left = `${troop.x}px`;
    troop.element.style.top = `${troop.y}px`;
    troop.healthBar.style.width = `${Math.max(0, troop.health / troop.maxHealth * troopWidth(troop))}px`;

    const reachedRedBase = troop.team === "blue" && troop.x > rect.width - 125;
    const reachedBlueBase = troop.team === "red" && troop.x < 125;

    if (reachedRedBase) {
      game.redHealth -= troop.damage;
      removeTroop(troop);
    } else if (reachedBlueBase) {
      game.blueHealth -= troop.damage;
      removeTroop(troop);
    }

    if (troop.health <= 0) removeTroop(troop);
  }

  updateUI();
  checkWinner();
}

function removeTroop(troop) {
  troop.element.remove();
  const index = game.troops.indexOf(troop);
  if (index !== -1) game.troops.splice(index, 1);
}

function updateUI() {
  blueHealthEl.textContent = Math.max(0, game.blueHealth);
  redHealthEl.textContent = Math.max(0, game.redHealth);
  blueGoldEl.textContent = game.blueGold;
  redGoldEl.textContent = game.redGold;
}

function checkWinner() {
  if (game.blueHealth <= 0) endGame("RED WINS!");
  if (game.redHealth <= 0) endGame("BLUE WINS!");
}

function endGame(text) {
  game.over = true;
  message.textContent = text;
  message.style.display = "grid";
}

function flashMessage(text, duration) {
  message.textContent = text;
  message.style.display = "grid";
  message.style.fontSize = "28px";
  setTimeout(() => {
    if (!game.over) {
      message.style.display = "none";
      message.style.fontSize = "";
    }
  }, duration);
}

setInterval(() => {
  if (game.over) return;
  game.blueGold += 8;
  game.redGold += 8;
  updateUI();
}, 1000);

setInterval(updateTroops, 16);

document.querySelectorAll("button[data-team]").forEach(button => {
  button.addEventListener("click", () => {
    spawnTroop(button.dataset.team, button.dataset.type);
  });
});

updateUI();
