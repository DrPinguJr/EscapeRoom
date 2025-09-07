// src/core/state.js
const listeners = new Map();

const data = {
  roomId: 'home',
  flags: {},
  inventory: []
};

function emit(event, payload){ listeners.get(event)?.forEach(fn => fn(payload)); }

export const state = {
  // subscribe
  on(event, fn){
    if(!listeners.has(event)) listeners.set(event, new Set());
    listeners.get(event).add(fn);
    return () => listeners.get(event)?.delete(fn);
  },

  // reads
  get roomId(){ return data.roomId; },
  get flags(){ return data.flags; },
  get inventory(){ return data.inventory; },

  // writes
  setRoom(id){ data.roomId = id; emit('room:change', id); },
  setFlag(k, v=true){ data.flags[k] = v; emit('flag:change', {k,v}); },
  hasFlag(k){ return Boolean(data.flags[k]); },

  addItem(id){
    if(!data.inventory.includes(id)){
      data.inventory.push(id);
      emit('inv:add', id);
    }
  },
  hasItem(id){ return data.inventory.includes(id); },
};
