import { state } from './state.js';
import { ensureLayers } from './layers.js';

import * as Home from '../rooms/home/home.js';
import * as Living from '../rooms/living_room/living_room.js';  // this file must exist

const ROOMS = { home: Home, living_room: Living };


let current = null;

export function showScreen(id) {
  const screens = {
    menu: document.getElementById('screen-menu'),
    credits: document.getElementById('screen-credits'),
    game: document.getElementById('screen-game'),
  };
  Object.values(screens).forEach(s => s?.classList.remove('active'));
  screens[id]?.classList.add('active');
}

export function goToRoom(id) {
  const mod = ROOMS[id];
  if (!mod) return console.warn('Unknown room:', id);

  if (current?.unmount) current.unmount();

  const root = document.getElementById('room');
  const layers = ensureLayers(root);

  const cleanup = mod.mount({ root, layers, state, router: { goToRoom } });
  current = { id, unmount: cleanup || (() => {}) };
  state.setRoom(id);

  const nameEl = document.getElementById('room-name');
  if (nameEl && mod.title) nameEl.textContent = mod.title;
}
