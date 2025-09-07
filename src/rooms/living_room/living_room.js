export const id = 'living_room';
export const title = 'Living Room';
const BG = 'assets/Furniture/TopDownHouse_FloorsAndWalls_OpenDoors.png';

export function mount({ layers, router }) {
  console.log('[living_room] mount');
  layers.setRoomBg(BG);
  layers.clear();

  // back to Home hotspot (left side)
  const back = document.createElement('div');
  back.className = 'hotspot';
  back.style.left = '4%'; back.style.top = '40%';
  back.style.width = '10%'; back.style.height = '30%';
  back.title = 'Back to Home';
  back.addEventListener('click', () => router.goToRoom('home'));
  layers.int1.appendChild(back);

  return () => { back.remove(); layers.clear(); };
}
