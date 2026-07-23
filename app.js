const canvas = document.getElementById('graph');
const ctx = canvas.getContext('2d');
const slopeInput = document.getElementById('slope');
const interceptInput = document.getElementById('intercept');
const slopeValue = document.getElementById('slopeValue');
const interceptValue = document.getElementById('interceptValue');
const formula = document.getElementById('formula');
const insight = document.getElementById('insight');
const pointBadge = document.getElementById('pointBadge');
const replay = document.getElementById('replay');
const presets = [...document.querySelectorAll('.preset')];

let state = { a: 1, b: 0, progress: 1 };
let animationFrame = null;

function formatNumber(value) {
  const rounded = Math.abs(value) < 0.05 ? 0 : value;
  return rounded.toFixed(1);
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function canvasMetrics() {
  const width = canvas.getBoundingClientRect().width;
  const height = canvas.getBoundingClientRect().height;
  const scale = Math.min(width / 14, height / 11);
  return { width, height, scale, originX: width / 2, originY: height / 2 };
}

function toCanvas(x, y, m) {
  return [m.originX + x * m.scale, m.originY - y * m.scale];
}

function drawGrid(m) {
  ctx.clearRect(0, 0, m.width, m.height);
  ctx.lineWidth = 1;
  ctx.font = '11px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  const xRange = Math.ceil(m.width / m.scale / 2);
  const yRange = Math.ceil(m.height / m.scale / 2);

  for (let x = -xRange; x <= xRange; x++) {
    const [px] = toCanvas(x, 0, m);
    ctx.strokeStyle = x === 0 ? '#9aa4b4' : '#e9ecf1';
    ctx.lineWidth = x === 0 ? 1.4 : 1;
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, m.height);
    ctx.stroke();

    if (x !== 0 && Math.abs(x) <= 6) {
      ctx.fillStyle = '#9aa4b4';
      ctx.fillText(String(x), px, m.originY + 7);
    }
  }

  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let y = -yRange; y <= yRange; y++) {
    const [, py] = toCanvas(0, y, m);
    ctx.strokeStyle = y === 0 ? '#9aa4b4' : '#e9ecf1';
    ctx.lineWidth = y === 0 ? 1.4 : 1;
    ctx.beginPath();
    ctx.moveTo(0, py);
    ctx.lineTo(m.width, py);
    ctx.stroke();

    if (y !== 0 && Math.abs(y) <= 5) {
      ctx.fillStyle = '#9aa4b4';
      ctx.fillText(String(y), m.originX - 7, py);
    }
  }

  ctx.fillStyle = '#687387';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText('x', m.width - 10, m.originY - 8);
  ctx.textAlign = 'left';
  ctx.fillText('y', m.originX + 9, 15);
}

function drawFunction(m) {
  const xMin = -m.originX / m.scale;
  const xMax = (m.width - m.originX) / m.scale;
  const xEnd = xMin + (xMax - xMin) * state.progress;

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, m.width, m.height);
  ctx.clip();

  const gradient = ctx.createLinearGradient(0, 0, m.width, 0);
  gradient.addColorStop(0, '#16a39a');
  gradient.addColorStop(1, '#6258e8');
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.shadowColor = 'rgba(98, 88, 232, .22)';
  ctx.shadowBlur = 10;

  ctx.beginPath();
  const steps = 180;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (xEnd - xMin) * (i / steps);
    const y = state.a * x + state.b;
    const [px, py] = toCanvas(x, y, m);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();

  if (state.progress > 0.72) {
    const [px, py] = toCanvas(0, state.b, m);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#6258e8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

function draw() {
  const m = canvasMetrics();
  drawGrid(m);
  drawFunction(m);
}

function updateText() {
  slopeValue.value = formatNumber(state.a);
  interceptValue.value = formatNumber(state.b);

  const sign = state.b >= 0 ? '+' : '−';
  formula.textContent = `y = ${formatNumber(state.a)}x ${sign} ${formatNumber(Math.abs(state.b))}`;
  pointBadge.textContent = `Průsečík s osou y: ${formatNumber(state.b)}`;

  const direction = state.a > 0.05 ? 'roste' : state.a < -0.05 ? 'klesá' : 'je vodorovná';
  const crossing = Math.abs(state.b) < 0.05
    ? 'prochází počátkem souřadnic'
    : `protíná osu y v bodě [0; ${formatNumber(state.b)}]`;
  insight.textContent = `Přímka ${direction} a ${crossing}.`;
}

function animateLine() {
  cancelAnimationFrame(animationFrame);
  const start = performance.now();
  const duration = 520;
  state.progress = 0;

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    state.progress = 1 - Math.pow(1 - t, 3);
    draw();
    if (t < 1) animationFrame = requestAnimationFrame(tick);
  }
  animationFrame = requestAnimationFrame(tick);
}

function setState(a, b, shouldAnimate = true) {
  state.a = Number(a);
  state.b = Number(b);
  slopeInput.value = state.a;
  interceptInput.value = state.b;
  updateText();
  if (shouldAnimate) animateLine();
  else draw();
}

function clearActivePreset() {
  presets.forEach(button => button.classList.remove('active'));
}

slopeInput.addEventListener('input', () => {
  clearActivePreset();
  setState(slopeInput.value, state.b, false);
});

interceptInput.addEventListener('input', () => {
  clearActivePreset();
  setState(state.a, interceptInput.value, false);
});

slopeInput.addEventListener('change', animateLine);
interceptInput.addEventListener('change', animateLine);
replay.addEventListener('click', animateLine);

presets.forEach(button => {
  button.addEventListener('click', () => {
    presets.forEach(item => item.classList.toggle('active', item === button));
    setState(button.dataset.a, button.dataset.b, true);
  });
});

window.addEventListener('resize', resizeCanvas);

updateText();
resizeCanvas();
animateLine();
