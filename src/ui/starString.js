const PIVOT_X = 57.5; // Figma px, matches transform-origin in menu.css
const SWAY_PERIOD = 9; // seconds for one idle back-and-forth
const SPRING = 15; // how hard the rope pulls back to its idle sway
const DAMPING = 1.1; // how quickly a push dies down
const GRAB_SPRING = 220; // how tightly the rope follows a dragging pointer
const GRAB_DAMPING = 22;
const MAX_ANGLE = (24 * Math.PI) / 180; // furthest the rope can be pulled
const MAX_SPEED = 4; // rad/s cap, so a fast flick can't spin it
const BRUSH_GAIN = 5; // push from a mouse passing through the rope
const BRUSH_REACH = 55; // Figma px either side of the rope that count as touching it

const clamp = (value, max) => Math.max(-max, Math.min(max, value));

/**
 * Swings the star string like a little pendulum. It sways on its own, gets
 * pushed when the mouse brushes through it, and can be grabbed and dragged.
 * The angle is written to --angle; CSS turns the stars back so they stay upright.
 */
export function initStarString(stage) {
  const string = stage.querySelector('.star-string');
  if (!string) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let angle = 0; // radians, positive = clockwise (bottom swings left)
  let velocity = 0;
  let grab = null; // { pointerId, offset, target } while dragging
  let last = null; // last pointer position in stage px, for brushing
  let previousTime = performance.now();

  // Pointer position in stage px, relative to the pivot at the top of the rope.
  const toPivot = (event) => {
    const rect = stage.getBoundingClientRect();
    const scale = rect.width / stage.offsetWidth || 1;
    return {
      x: (event.clientX - rect.left) / scale - (string.offsetLeft + PIVOT_X),
      y: (event.clientY - rect.top) / scale - string.offsetTop,
    };
  };
  const angleOf = ({ x, y }) => -Math.atan2(x, Math.max(y, 1));

  string.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    string.setPointerCapture(event.pointerId);
    string.classList.add('is-grabbed');
    const offset = angleOf(toPivot(event)) - angle;
    grab = { pointerId: event.pointerId, offset, target: angle };
  });

  const release = (event) => {
    if (!grab || event.pointerId !== grab.pointerId) return;
    grab = null;
    string.classList.remove('is-grabbed');
  };
  string.addEventListener('pointerup', release);
  string.addEventListener('pointercancel', release);

  stage.addEventListener('pointermove', (event) => {
    const point = toPivot(event);

    if (grab && event.pointerId === grab.pointerId) {
      grab.target = clamp(angleOf(point) - grab.offset, MAX_ANGLE);
    } else if (event.pointerType === 'mouse' && last) {
      // Turn the pointer into the rope's own frame to see if it passes through.
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const along = point.x * sin + point.y * cos;
      const across = point.x * cos - point.y * sin;
      if (Math.abs(across) < BRUSH_REACH && along > 40 && along < string.offsetHeight) {
        const dx = point.x - last.x;
        velocity = clamp(velocity - (dx / along) * BRUSH_GAIN, MAX_SPEED);
      }
    }
    last = point;
  });
  stage.addEventListener('pointerleave', () => { last = null; });

  const tick = (now) => {
    const dt = Math.min((now - previousTime) / 1000, 1 / 30);
    previousTime = now;

    let accel;
    if (grab) {
      accel = GRAB_SPRING * (grab.target - angle) - GRAB_DAMPING * velocity;
    } else {
      const amplitude = reducedMotion.matches || stage.classList.contains('is-still') ? 0 : stage.classList.contains('is-narrow') ? 1.5 : 2.5;
      const rest = ((amplitude * Math.PI) / 180) * Math.sin((now / 1000) * ((2 * Math.PI) / SWAY_PERIOD));
      accel = SPRING * (rest - angle) - DAMPING * velocity;
    }
    velocity = clamp(velocity + accel * dt, MAX_SPEED);
    angle = clamp(angle + velocity * dt, MAX_ANGLE * 1.2);

    string.style.setProperty('--angle', `${angle}rad`);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
