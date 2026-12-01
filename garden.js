let plant;
let log;
let day;

const roll = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function createPlant(choice) {
  if (choice === 1) {
    return { name: "חמניה", emoji: "🌻", height: 0, goal: 100, health: 120, maxHealth: 120, power: 10, fertilizer: 2 };
  }
  if (choice === 2) {
    return { name: "עגבנייה", emoji: "🍅", height: 0, goal: 100, health: 90, maxHealth: 90, power: 14, fertilizer: 2 };
  }
  return { name: "גזר", emoji: "🥕", height: 0, goal: 100, health: 100, maxHealth: 100, power: 12, fertilizer: 2 };
}

function getStageEmoji(p) {
  if (p.height < 35) return "🌱";
  if (p.height < 75) return "🌿";
  return p.emoji;
}

function progressBar(value, max, color) {
  const percent = Math.round(Math.min(value, max) / max * 100);
  return `<div style="background:#ddd;border-radius:8px;height:16px;width:200px;margin:6px auto">
    <div style="background:${color};width:${percent}%;height:16px;border-radius:8px"></div>
  </div>`;
}

function plantCard(p) {
  return `
    <div style="border: 2px solid #333; border-radius: 12px; padding: 12px; width: 250px; margin: 0 auto; background: #fafafa;">
      <div style="font-size: 48px;">${getStageEmoji(p)}</div>
      <b>${p.name}</b>
      ${progressBar(p.height, p.goal, "#2e9e5b")}
      <div dir="ltr">📏 ${p.height} / ${p.goal} ס״מ</div>
      ${progressBar(p.health, p.maxHealth, "#e0a030")}
      <div dir="ltr">💚 ${p.health} / ${p.maxHealth}</div>
    </div>
  `;
}

function water(p) {
  const growth = roll(p.power - 3, p.power + 3);
  p.height = Math.min(p.height + growth, p.goal);
  return `💧 ${p.name}: השקיה, הצמח גבה ב-${growth} ס״מ`;
}

function sun(p) {
  if (Math.random() < 0.3) {
    return `☁️ ${p.name}: יום מעונן, הצמח לא גבה היום`;
  }
  const growth = roll(p.power + 5, p.power * 2);
  p.height = Math.min(p.height + growth, p.goal);
  return `☀️ ${p.name}: יום שמשי, הצמח גבה ב-${growth} ס״מ!`;
}

function fertilize(p, amount = 30) {
  if (p.fertilizer === 0) {
    return `🧪 נגמר הדשן! לא ניתן לדשן יותר`;
  }
  p.fertilizer--;
  p.health = Math.min(p.health + amount, p.maxHealth);
  return `🧪 ${p.name}: דישון, הבריאות עלתה ב-${amount} נקודות`;
}

function heatWave(p) {
  const damage = roll(10, 18);
  p.health = Math.max(p.health - damage, 0);
  return `🔥 גל חום ייבש את הצמח: ${damage}- נקודות בריאות`;
}

function caterpillars(p) {
  const damage = roll(12, 22);
  p.health = Math.max(p.health - damage, 0);
  return `🐛 זחלים אכלו מהעלים: ${damage}- נקודות בריאות`;
}

function rain(p) {
  const heal = roll(8, 15);
  p.health = Math.min(p.health + heal, p.maxHealth);
  return `🌧️ גשם מרענן: +${heal} נקודות בריאות`;
}

function getResult() {
  if (plant.height >= plant.goal) return "grown";
  if (plant.health <= 0) return "wilted";
  return null;
}

function nextDay(careAction) {
  if (getResult() !== null) return;

  log = careAction(plant);

  if (plant.height < plant.goal) {
    const chance = Math.random();
    const event = chance < 0.5 ? caterpillars : chance < 0.8 ? heatWave : rain;
    log = log + "<br>" + event(plant);
  }

  day++;
  render();
}

function render() {
  const result = getResult();
  let title = `יום ${day}`;
  let controls = `
    <button onclick="nextDay(water)">💧 השקיה</button>
    <button onclick="nextDay(sun)">☀️ שמש</button>
    <button onclick="nextDay(fertilize)">🧪 דשן (${plant.fertilizer})</button>
  `;

  if (result === "grown") {
    title = `${plant.emoji} הצמח גדל! כל הכבוד`;
    controls = `<button onclick="startGame()">🔄 משחק חדש</button>`;
  } else if (result === "wilted") {
    title = `🥀 הצמח נבל... נסי שוב`;
    controls = `<button onclick="startGame()">🔄 משחק חדש</button>`;
  }

  document.body.innerHTML = `<div style="text-align:center;font-family:Arial">
    <h2>${title}</h2>
    ${plantCard(plant)}
    <p style="min-height:50px">${log}</p>
    <div>${controls}</div>
  </div>`;
}

function startGame() {
  plant = createPlant(Math.floor(Math.random() * 3) + 1);
  log = "הצמח נזרע! בחרי איך לטפל בו";
  day = 1;
  render();
}

startGame();