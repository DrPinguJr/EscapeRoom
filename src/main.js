import { showScreen, goToRoom } from './core/router.js';

document.getElementById('btn-start')?.addEventListener('click', () => {
  showScreen('game');
  goToRoom('home'); // start in home
});
document.getElementById('btn-credits')?.addEventListener('click', () => showScreen('credits'));
document.getElementById('btn-back-menu')?.addEventListener('click', () => showScreen('menu'));

const overlay = document.getElementById('pause-overlay');
document.getElementById('btn-pause')?.addEventListener('click', () => overlay.classList.remove('hidden'));
document.getElementById('btn-resume')?.addEventListener('click', () => overlay.classList.add('hidden'));
document.getElementById('btn-exit')?.addEventListener('click', () => { overlay.classList.add('hidden'); showScreen('menu'); });

// default
showScreen('menu');
