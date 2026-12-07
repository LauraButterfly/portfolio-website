import { motion } from './motion.js';

const SWING_PERIOD = 2.6; // seconds per swing
const DAMPING = 0.9; // higher = settles sooner
const REACH = 45; // how close (Figma px) the pointer must come to touch it
const PUSH = 2; // strength of a mouse / finger push
const MAX_ANGLE = 14; // degrees
const MAX_SPEED = 45; // degrees per second
const PIVOT_X = 57.5; // matches transform-origin in menu.css
const ROPE_LENGTH = 471; // desktop rope height in menu.css

const clamp = (v, max) => Math.min(max, Math.max(-max, v));

/**
 * The star rope is a small pendulum hanging from the top: a breeze keeps it
 * swaying, and brushing it with the pointer pushes it.
 */
export function initStarString(stage) {
  const string = stage.querySelector('.star-string');
  const rope = string.querySelector('.star-rope');
  const omega = (2 * Math.PI) / SWING_PERIOD;
  let angle = 0; // degrees, positive = bottom swings left
  let speed = 0; // degrees per second
  let last = null; // previous frame time
  let previousSide = null; // where the pointer last was, sideways from the rope

  window.addEventListener('pointermove', (event) => {
    const box = stage.getBoundingClientRect();
    if (!box.width) return; // menu not on screen
    const scale = box.width / stage.offsetWidth;
    const dx = (event.clientX - box.left) / scale - (string.offsetLeft + PIVOT_X);
    const dy = (event.clientY - box.top) / scale - string.offsetTop;

    // Pointer position relative to the (tilted) rope.
    const rad = (angle * Math.PI) / 180;
    const side = dx * Math.cos(rad) + dy * Math.sin(rad);
    const along = dy * Math.cos(rad) - dx * Math.sin(rad);
    const before = previousSide;
    previousSide = side;

    if (before === null || along < 100 || along > rope.offsetHeight + REACH) return;
    const crossed = Math.sign(side) !== Math.sign(before) && Math.abs(side - before) < 400;
    if (Math.abs(side) > REACH && !crossed) return;

    const moved = clamp(side - before, 150);
    speed = clamp(speed - (moved / Math.max(along, 200)) * (180 / Math.PI) * PUSH, MAX_SPEED);
  });
  // A new touch shouldn't count as a sweep from wherever the last one ended.
  window.addEventListener('pointerdown', () => (previousSide = null));

  const frame = (now) => {
    requestAnimationFrame(frame);
    const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!stage.offsetWidth) return; // menu not on screen

    // Two overlapping waves make the breeze feel less mechanical.
    const t = now / 1000;
    const shorten = ROPE_LENGTH / rope.offsetHeight; // longer rope, smaller angle
    const wind = motion.reduced ? 0 : (1.8 * Math.sin(t * 1.1) + 0.8 * Math.sin(t * 2.3 + 1)) * shorten;

    speed += (-omega * omega * (angle - wind) - DAMPING * speed) * dt;
    angle = clamp(angle + speed * dt, MAX_ANGLE * shorten);
    string.style.setProperty('--angle', `${angle.toFixed(3)}deg`);
  };
  requestAnimationFrame(frame);
}
