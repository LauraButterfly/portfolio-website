import '@fontsource/fredoka-one';
import './styles/app.css';
import './styles/menu.css';
import './styles/game.css';
import { showScreen } from './ui/screens.js';
import { initMenuScene } from './ui/menuScene.js';
import { initBunnyRunner } from './ui/bunnyRunner.js';

const $ = (id) => document.getElementById(id);

initMenuScene($('menu-stage'));

// Fetch the title font early so the game text doesn't change typeface mid-fade.
document.fonts.load("64px 'Fredoka One'");

// Play: the side-scroller isn't finished yet, so it opens a small bunny runner
// game instead. (The old 3D world in src/world/ is no longer loaded.)
const game = initBunnyRunner({
  canvas: $('game-canvas'),
  stage: $('game-stage'),
  scoreEl: $('game-score'),
  statusEl: $('game-status'),
});

const playButton = $('play-button');

playButton.addEventListener('click', async () => {
  game.start();
  await showScreen('wip');
  $('wip-title').focus();
});

$('wip-back').addEventListener('click', async () => {
  game.stop();
  await showScreen('menu');
  playButton.focus();
});
