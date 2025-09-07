// src/rooms/home/homedoor.js
export function mountHomeDoor({ layers, state, router, pos = {} }) {
  const { left='82%', top='38%', width='10%', height='30%' } = pos;

  const door = document.createElement('div');
  door.className = 'hotspot';
  door.style.left = left;
  door.style.top = top;
  door.style.width = width;
  door.style.height = height;
  door.title = 'Locked Door';

  const onClick = () => {
    if (state.hasFlag('doorUnlocked')) {
      console.log('[door] already unlocked → Living Room');
      router.goToRoom('living_room');
    } else {
      console.log('[door] locked → show keypad overlay');
      showKeypadOverlay({ layers, state });
    }
  };

  door.addEventListener('click', onClick);
  layers.int1.appendChild(door);

  return () => {
    door.removeEventListener('click', onClick);
    door.remove();
  };
}

// helper for keypad overlay
function showKeypadOverlay({ layers, state }) {
  // overlay container
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.style.zIndex = '2000'; // above everything
  overlay.style.display = 'grid';
  overlay.style.placeItems = 'center';
  overlay.style.background = 'rgba(0,0,0,0.65)';

  // panel
  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.style.minWidth = '240px';
  panel.innerHTML = `
    <h2>Enter Code</h2>
    <input type="password" maxlength="4" id="door-code" style="font-size:20px;text-align:center;padding:8px;width:100px;">
    <div style="margin-top:12px;">
      <button class="btn" id="btn-enter-code">Unlock</button>
      <button class="btn ghost" id="btn-cancel-code">Cancel</button>
    </div>
  `;

  overlay.appendChild(panel);
  document.getElementById('screen-game').appendChild(overlay);

  // logic
  const input = panel.querySelector('#door-code');
  const btnEnter = panel.querySelector('#btn-enter-code');
  const btnCancel = panel.querySelector('#btn-cancel-code');

  btnEnter.addEventListener('click', () => {
    if (input.value === '1234') {
      console.log('[door] correct code → unlocked');
      state.setFlag('doorUnlocked', true);
      overlay.remove();
      alert('Door unlocked!');
    } else {
      alert('Wrong code!');
      input.value = '';
    }
  });

  btnCancel.addEventListener('click', () => overlay.remove());
}
