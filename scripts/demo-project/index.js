// Heirloom Rooms Theme — five vintage interiors
import { readFile } from 'node:fs/promises';

const ROOMS = {
  poppy: { paper: '#FFF0E5', accent: '#CF4A4D', dusk: '#572F48' },
  palm: { paper: '#F8EEE3', accent: '#8C5862', dusk: '#59404E' },
  bramble: { paper: '#241D37', accent: '#BAACD5', dusk: '#5C1F31' },
  ochre: { paper: '#DDCCAA', accent: '#744C32', dusk: '#543F2E' },
  parlour: { paper: '#1C2F4D', accent: '#D48D91', dusk: '#263D5B' },
};

export class HeirloomRoom {
  constructor(name = 'Vintage interior') {
    this.name = name;
    this.palette = ROOMS;
    this.rooms = Object.keys(ROOMS);
  }

  mix(from, to, ratio = 0.5) {
    const parse = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const [a, b] = [parse(from), parse(to)];
    return '#' + a.map((v, i) => Math.round(v * (1 - ratio) + b[i] * ratio)
      .toString(16).padStart(2, '0')).join('');
  }

  async describe(file) {
    const content = await readFile(file, 'utf8');
    return { room: this.name, count: this.rooms.length,
             lines: content.split('\n').filter(Boolean).length, content };
  }
}

const room = new HeirloomRoom();
console.log(`parlour wash: ${room.mix(ROOMS.poppy.accent, ROOMS.parlour.accent)}`);
