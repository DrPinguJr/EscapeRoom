// builds/reuses 3 stacked divs inside #room: room(0), int-1(1), int-2(2)
export function ensureLayers(root) {
  let room = root.querySelector('#layer-room');
  let int1 = root.querySelector('#layer-int-1');
  let int2 = root.querySelector('#layer-int-2');

  if (!room) {
    room = document.createElement('div'); room.id = 'layer-room';
    int1 = document.createElement('div'); int1.id = 'layer-int-1';
    int2 = document.createElement('div'); int2.id = 'layer-int-2';
    [room, int1, int2].forEach(el => {
      el.style.position = 'absolute';
      el.style.inset = '0';
      el.style.imageRendering = 'pixelated';
    });
    room.style.zIndex = 0; int1.style.zIndex = 1; int2.style.zIndex = 2;
    root.innerHTML = '';
    root.style.position = 'relative';
    root.append(room, int1, int2);
  }

  function setRoomBg(url) {
    // contain keeps full image visible; change to cover if you prefer cropping
    room.style.background = `url("${url}") center/contain no-repeat`;
  }
  function clear() {
    int1.innerHTML = '';
    int2.innerHTML = '';
  }
  return { room, int1, int2, setRoomBg, clear };
}
