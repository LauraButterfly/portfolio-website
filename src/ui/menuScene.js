import { initStarString } from './starString.js';

const CLOUD_SPEED = 20; // Figma px per second
const CLOUD_WIDTH = 759;

/**
 * Scales the 1980x1024 menu artwork to the window. The stage always fills the
 * whole window; CSS anchors each layer to an edge or the centre of it.
 */
export function initMenuScene(stage) {
  const fit = () => {
    const { innerWidth: vw, innerHeight: vh } = window;
    const narrow = vw / vh < 1.2;
    const scale = Math.min(vw / (narrow ? 900 : 1980), vh / 1024);
    const width = vw / scale;

    stage.classList.toggle('is-narrow', narrow);
    stage.style.setProperty('--s', scale);
    stage.style.setProperty('--w', `${width}px`);
    stage.style.setProperty('--h', `${vh / scale}px`);

    // Start each cloud where it sits in the design, then let it loop.
    const travel = width + CLOUD_WIDTH;
    const duration = travel / CLOUD_SPEED;
    for (const [selector, startX] of [['.cloud-a', width - 558], ['.cloud-b', -272]]) {
      const cloud = stage.querySelector(selector);
      cloud.style.setProperty('--duration', `${duration}s`);
      cloud.style.setProperty('--delay', `${-((width - startX) / travel) * duration}s`);
    }
  };

  window.addEventListener('resize', fit);
  fit();
  initStarString(stage);
}
