import '@fontsource/fredoka-one';
import './styles/app.css';
import './styles/menu.css';
import { initMenuScene } from './ui/menuScene.js';

const $ = (id) => document.getElementById(id);

initMenuScene($('menu-stage'));

// Play is a plain link to the portfolio (static.html).
// Quit opens the "Already Leaving?" pop-up.
const quitButton = $('quit-button');
const dialog = $('quit-dialog');

quitButton.addEventListener('click', () => dialog.showModal());
$('quit-close').addEventListener('click', () => dialog.close());

// Click outside the card (on the dimmed backdrop) to close it.
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  const inside = event.clientX >= r.left && event.clientX <= r.right && event.clientY >= r.top && event.clientY <= r.bottom;
  if (!inside) dialog.close();
});
