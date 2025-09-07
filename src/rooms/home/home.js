import { mountHomeDoor } from './homedoor.js';

export const id = 'home';
export const title = 'Home';

const BG = 'assets/Furniture/TopDownHouse_FloorsAndWalls.png';

export function mount({ layers, state, router }) {
  console.log('[home] mount');
  layers.setRoomBg(BG);
  layers.clear();

  const cleanupDoor = mountHomeDoor({
    layers, state, router,
    pos: { left: '82%', top: '38%', width: '10%', height: '30%' }
  });

  return () => {
    cleanupDoor?.();
    layers.clear();
  };
}
