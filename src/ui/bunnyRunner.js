import bunnyUrl from '../assets/game/bunny.svg';
import bushUrl from '../assets/game/bush.svg';
import cloudUrl from '../assets/game/cloud.svg';

/*
 * Bunny runner: the "Work in Progress" mini game behind Play.
 * Built from the Figma frame "Desktop - 4" (1980 x 1024). All numbers below are
 * Figma pixels; the stage is scaled to the window the same way as the menu.
 *
 * Bushes sit on the ground: jump over them (Space / ↑ / tap).
 * Clouds float at jump height: stay on the ground and let them pass over you.
 */

const FRAME_W = 1980;
const FRAME_H = 1024;

const BUNNY = { w: 77, h: 74, offsetX: -347 }; // 643px in the frame = centre - 347
const BUNNY_FLOOR = 549; // bottom of the bunny
const BUSH_FLOOR = 555; // bottom of the bush (it sits a touch lower, like in Figma)
const BUSH = { w: 170, h: 96 };
const GROUND_Y = 552; // the ground line
const TRACK_HALF = 650; // the ground line runs 650px either side of the centre
const CLOUD = { w: 166.7, h: 91, top: 294 };

const GRAVITY = 3800;
const JUMP_SPEED = 1350; // about 240px high
const SHORT_HOP_SPEED = 450; // letting go of Space early cuts the jump short
const START_SPEED = 560;
const MAX_SPEED = 1150;
const SPEED_UP = 14; // px/s gained every second
const BEST_KEY = 'bunny-runner-best';

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const overlap = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const pad = (n) => String(Math.floor(n)).padStart(6, '0');

export function initBunnyRunner({ canvas, stage, scoreEl, statusEl }) {
  const ctx = canvas.getContext('2d');
  const images = {};
  const ready = Promise.all([
    loadImage(bunnyUrl).then((i) => (images.bunny = i)),
    loadImage(bushUrl).then((i) => (images.bush = i)),
    loadImage(cloudUrl).then((i) => (images.cloud = i)),
  ]);

  // ---------- Fitting the stage to the window ----------
  let scale = 1;
  let width = FRAME_W; // visible width in Figma px
  let offsetY = 0; // extra space above the 1024px frame on tall screens
  let dpr = 1;

  const fit = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const narrow = vw / vh < 1.2;
    scale = Math.min(vw / (narrow ? 760 : FRAME_W), vh / FRAME_H);
    width = vw / scale;
    offsetY = (vh / scale - FRAME_H) / 2;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    stage.classList.toggle('is-narrow', narrow);
    stage.style.setProperty('--s', scale);
    stage.style.setProperty('--w', `${width}px`);
    stage.style.setProperty('--h', `${vh / scale}px`);
    stage.style.setProperty('--oy', `${offsetY}px`);

    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    draw();
  };

  // ---------- Game state ----------
  let state = 'ready'; // ready | running | over
  let bunnyY = 0; // height above the floor (negative = up)
  let velocity = 0;
  let holding = false;
  let speed = START_SPEED;
  let score = 0;
  let best = Number(localStorage.getItem(BEST_KEY)) || 0;
  let obstacles = [];
  let nextSpawn = 0; // distance until the next obstacle
  let upcoming = 'bush'; // type of the next obstacle
  let time = 0;
  let overAt = 0;

  // The game happens on a track in the middle of the screen, not edge to edge.
  const trackLeft = () => Math.max(width / 2 - TRACK_HALF, 24);
  const trackRight = () => Math.min(width / 2 + TRACK_HALF, width - 24);
  const bunnyX = () => Math.max(width / 2 + BUNNY.offsetX, trackLeft() + 24);
  const grounded = () => bunnyY >= 0 && velocity >= 0;

  // Touch screens get "Tap" in the hints instead of "Press Space".
  const press = window.matchMedia('(pointer: coarse)').matches ? 'Tap' : 'Press Space';

  const setStatus = (text) => {
    if (statusEl.textContent !== text) statusEl.textContent = text;
  };
  const showScore = () => {
    scoreEl.textContent = pad(score);
  };

  function reset() {
    state = 'ready';
    bunnyY = 0;
    velocity = 0;
    speed = START_SPEED;
    score = 0;
    obstacles = [];
    nextSpawn = 200;
    upcoming = 'bush';
    showScore();
    setStatus(best ? `${press} to start · Best ${pad(best)}` : `${press} to jump over the bushes`);
  }

  function spawn() {
    const x = trackRight();
    const cloud = upcoming === 'cloud';
    if (cloud) {
      obstacles.push({ type: 'cloud', x, y: CLOUD.top + (Math.random() * 40 - 20), w: CLOUD.w, h: CLOUD.h, drift: 60 });
    } else {
      const s = 0.7 + Math.random() * 0.3;
      const pair = score > 250 && Math.random() < 0.25;
      const w = BUSH.w * s * (pair ? 1.55 : 1);
      obstacles.push({ type: 'bush', x, y: BUSH_FLOOR - BUSH.h * s, w, h: BUSH.h * s, s, pair, drift: 0 });
    }
    // Pick what comes next now, so the gap can fit it. Clouds only after a short
    // warm-up, so the first few seconds teach jumping.
    const previous = upcoming;
    upcoming = score > 120 && Math.random() < 0.35 ? 'cloud' : 'bush';

    // Enough room to land and jump again, growing a little with speed. Switching
    // between a bush and a cloud needs extra room: you have to land first.
    const airDistance = speed * ((2 * JUMP_SPEED) / GRAVITY);
    const switching = previous !== upcoming;
    nextSpawn = airDistance * (switching ? 1.1 : 0.7) + 260 + Math.random() * (420 + speed * 0.4);
  }

  function jump() {
    if (state === 'over') {
      if (performance.now() - overAt < 450) return; // don't restart by accident
      reset();
    }
    if (state === 'ready') {
      state = 'running';
      setStatus('Jump the bushes · stay down for clouds');
    }
    if (grounded()) {
      velocity = -JUMP_SPEED;
      bunnyY = -0.01;
    }
  }

  function endGame() {
    state = 'over';
    overAt = performance.now();
    if (score > best) {
      best = Math.floor(score);
      try {
        localStorage.setItem(BEST_KEY, String(best));
      } catch {
        /* private mode: keep it for this visit only */
      }
      setStatus(`New best ${pad(best)}! ${press} to play again`);
    } else {
      setStatus(`Oops! ${press} to try again · Best ${pad(best)}`);
    }
  }

  function bunnyBox() {
    const x = bunnyX();
    const top = BUNNY_FLOOR - BUNNY.h + bunnyY;
    return { x: x + 12, y: top + 22, w: BUNNY.w - 24, h: BUNNY.h - 28 }; // ears and edges don't count
  }

  function obstacleBox(o) {
    return o.type === 'bush'
      ? { x: o.x + o.w * 0.12, y: o.y + o.h * 0.22, w: o.w * 0.76, h: o.h * 0.78 }
      : { x: o.x + o.w * 0.1, y: o.y + o.h * 0.18, w: o.w * 0.8, h: o.h * 0.64 };
  }

  function update(dt) {
    time += dt;
    if (state !== 'running') return;

    // Bunny
    if (!holding && velocity < -SHORT_HOP_SPEED) velocity = -SHORT_HOP_SPEED;
    velocity += GRAVITY * dt;
    bunnyY += velocity * dt;
    if (bunnyY > 0) {
      bunnyY = 0;
      velocity = 0;
    }

    // World
    speed = Math.min(MAX_SPEED, speed + SPEED_UP * dt);
    score += (speed * dt) / 50;
    showScore();

    for (const o of obstacles) o.x -= (speed + o.drift) * dt;
    obstacles = obstacles.filter((o) => o.x + o.w > trackLeft());

    nextSpawn -= speed * dt;
    if (nextSpawn <= 0) spawn();

    const me = bunnyBox();
    if (obstacles.some((o) => overlap(me, obstacleBox(o)))) endGame();
  }

  // ---------- Drawing ----------
  function drawBush(o) {
    if (!images.bush) return;
    if (o.pair) {
      const w = BUSH.w * o.s;
      ctx.drawImage(images.bush, o.x, o.y + o.h * 0.15, w * 0.85, o.h * 0.85);
      ctx.drawImage(images.bush, o.x + o.w - w, o.y, w, o.h);
    } else {
      ctx.drawImage(images.bush, o.x, o.y, o.w, o.h);
    }
  }

  function draw() {
    const k = dpr * scale;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(k, 0, 0, k, 0, k * offsetY);

    // Ground: one line across the track
    const left = trackLeft();
    const right = trackRight();
    ctx.strokeStyle = 'rgba(125, 92, 69, 0.55)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(left, GROUND_Y);
    ctx.lineTo(right, GROUND_Y);
    ctx.stroke();

    // Bushes and clouds appear and disappear at the ends of the line.
    ctx.save();
    ctx.beginPath();
    ctx.rect(left, -offsetY, right - left, FRAME_H + 2 * offsetY);
    ctx.clip();
    for (const o of obstacles) {
      if (o.type === 'bush') drawBush(o);
      else if (images.cloud) ctx.drawImage(images.cloud, o.x - 3, o.y - 3, o.w + 6, o.h + 6);
    }
    ctx.restore();

    if (images.bunny) {
      const x = bunnyX();
      let y = BUNNY_FLOOR - BUNNY.h + bunnyY;
      let tilt = 0;
      let squash = 1;
      if (state === 'running' && grounded()) {
        const hop = Math.abs(Math.sin(time * 13));
        y -= hop * 7;
        squash = 1 - (1 - hop) * 0.06;
      } else if (state === 'running') {
        tilt = Math.max(-0.25, Math.min(0.25, velocity / 5000));
      } else if (state === 'ready') {
        y -= Math.abs(Math.sin(time * 3)) * 4;
      } else if (state === 'over') {
        tilt = 0.35;
      }
      ctx.save();
      ctx.translate(x + BUNNY.w / 2, y + BUNNY.h);
      ctx.rotate(tilt);
      ctx.scale(1 / squash, squash);
      ctx.drawImage(images.bunny, -BUNNY.w / 2 - 3, -BUNNY.h - 3, BUNNY.w + 6, BUNNY.h + 6); // the SVG has 3px padding
      ctx.restore();
    }
  }

  // ---------- Loop (only while the screen is showing) ----------
  let frame = 0;
  let last = 0;
  const loop = (now) => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    update(dt);
    draw();
    frame = requestAnimationFrame(loop);
  };

  // ---------- Input ----------
  const isJumpKey = (e) => e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW';
  const onKeyDown = (e) => {
    if (!isJumpKey(e) || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); // no page scroll, and Space never presses the focused Back button
    holding = true;
    if (!e.repeat) jump();
  };
  const onKeyUp = (e) => {
    if (isJumpKey(e)) holding = false;
  };
  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    holding = true;
    jump();
  };
  const onPointerUp = () => {
    holding = false;
  };
  const onVisibility = () => {
    if (document.hidden && state === 'running') holding = false;
  };

  let running = false;
  return {
    /** Call when the game screen is shown. */
    async start() {
      if (running) return;
      running = true;
      await ready;
      reset();
      fit();
      window.addEventListener('resize', fit);
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
      canvas.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointerup', onPointerUp);
      document.addEventListener('visibilitychange', onVisibility);
      last = performance.now();
      frame = requestAnimationFrame(loop);
    },
    /** Call before the game screen is hidden. */
    stop() {
      if (!running) return;
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', fit);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('visibilitychange', onVisibility);
      holding = false;
    },
  };
}
