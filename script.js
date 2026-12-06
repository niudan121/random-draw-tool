const namesInput = document.querySelector("#namesInput");
const participantCount = document.querySelector("#participantCount");
const winnerCountInput = document.querySelector("#winnerCount");
const noRepeatInput = document.querySelector("#noRepeat");
const drawBtn = document.querySelector("#drawBtn");
const clearBtn = document.querySelector("#clearBtn");
const minusBtn = document.querySelector("#minusBtn");
const plusBtn = document.querySelector("#plusBtn");
const results = document.querySelector("#results");
const statusText = document.querySelector("#status");
const copyBtn = document.querySelector("#copyBtn");
const resetBtn = document.querySelector("#resetBtn");
const redrawBtn = document.querySelector("#redrawBtn");

let lastWinners = [];

function getNames() {
  return namesInput.value
    .split(/\r?\n/)
    .map(name => name.trim())
    .filter(Boolean);
}

function updateCount() {
  const count = getNames().length;
  participantCount.textContent = `${count} 人`;
  drawBtn.disabled = count === 0;
  if (!count) statusText.textContent = "添加参与名单后即可开始抽奖";
  else if (count === 1) statusText.textContent = "已识别 1 位参与者";
  else statusText.textContent = `已识别 ${count} 位参与者`;
}

function setWinnerCount(value) {
  const parsed = Number.parseInt(value, 10);
  const safeValue = Number.isFinite(parsed) ? Math.min(999, Math.max(1, parsed)) : 1;
  winnerCountInput.value = safeValue;
}

function secureRandomIndex(max) {
  // 使用 Web Crypto 生成随机索引；拒绝采样可避免取模偏差。
  if (window.crypto && window.crypto.getRandomValues) {
    const range = 0x100000000;
    const limit = range - (range % max);
    const buffer = new Uint32Array(1);
    let value;
    do {
      window.crypto.getRandomValues(buffer);
      value = buffer[0];
    } while (value >= limit);
    return value % max;
  }
  return Math.floor(Math.random() * max);
}

function chooseWinners(pool, count) {
  const working = [...pool];
  const winners = [];
  for (let i = 0; i < count; i += 1) {
    const index = secureRandomIndex(working.length);
    winners.push(working[index]);
    working.splice(index, 1);
  }
  return winners;
}

function renderWinners(winners) {
  results.classList.remove("empty");
  results.replaceChildren();
  winners.forEach((name, index) => {
    const row = document.createElement("div");
    row.className = "winner";
    const number = document.createElement("span");
    number.className = "winner-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const winnerName = document.createElement("span");
    winnerName.className = "winner-name";
    winnerName.textContent = name;
    const label = document.createElement("span");
    label.className = "winner-label";
    label.textContent = "WINNER";
    row.append(number, winnerName, label);
    results.append(row);
  });
  copyBtn.disabled = false;
  resetBtn.disabled = false;
  redrawBtn.disabled = false;
}

function draw() {
  const names = getNames();
  if (!names.length) {
    statusText.textContent = "请先输入参与者名单";
    return;
  }

  const requested = Math.min(999, Math.max(1, Number.parseInt(winnerCountInput.value, 10) || 1));
  const uniquePool = noRepeatInput.checked ? [...new Set(names)] : names;
  const count = Math.min(requested, uniquePool.length);

  if (requested > uniquePool.length) {
    statusText.textContent = `名单数量不足，已调整为抽取 ${uniquePool.length} 人`;
    setWinnerCount(uniquePool.length);
  } else {
    statusText.textContent = `抽奖完成，共抽出 ${count} 人`;
  }

  lastWinners = chooseWinners(uniquePool, count);
  renderWinners(lastWinners);
}

function resetResults() {
  lastWinners = [];
  results.className = "results empty";
  results.replaceChildren();
  const icon = document.createElement("div");
  icon.className = "empty-icon";
  icon.textContent = "✦";
  const message = document.createElement("p");
  message.textContent = "中奖名单将在这里显示";
  results.append(icon, message);
  copyBtn.disabled = true;
  resetBtn.disabled = true;
  redrawBtn.disabled = true;
  updateCount();
}

namesInput.addEventListener("input", updateCount);
clearBtn.addEventListener("click", () => {
  namesInput.value = "";
  resetResults();
  updateCount();
});
minusBtn.addEventListener("click", () => setWinnerCount(Number(winnerCountInput.value) - 1));
plusBtn.addEventListener("click", () => setWinnerCount(Number(winnerCountInput.value) + 1));
winnerCountInput.addEventListener("change", () => setWinnerCount(winnerCountInput.value));
drawBtn.addEventListener("click", draw);
redrawBtn.addEventListener("click", draw);
resetBtn.addEventListener("click", resetResults);
copyBtn.addEventListener("click", async () => {
  if (!lastWinners.length) return;
  const text = `随机抽奖结果\n${lastWinners.map((name, i) => `${i + 1}. ${name}`).join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    statusText.textContent = "中奖结果已复制";
  } catch {
    statusText.textContent = "复制失败，请手动选择结果复制";
  }
});

updateCount();
