// Endless junctions for the priority trainer. The rules engine works out every answer.
import { ordQ, priQ } from '../content/v3/questions.js';
const any = (a) => a[Math.floor(Math.random() * a.length)];
const ARMS = ['N', 'E', 'S', 'W'];
export function junction() {
  for (let tries = 0; tries < 80; tries++) {
    const type = any(['equal', 'equal', 'gwMe', 'gwThem', 'unpaved', 'tram', 'ped']);
    const j = { me: 'S' + any(['N', 'N', 'E', 'W']), o: [] };
    if (type === 'gwMe') j.gw = 'NS'; if (type === 'gwThem') j.gw = 'EW'; if (type === 'unpaved') j.un = any(['E', 'W', 'S']);
    if (type === 'ped') { j.o = [any(['N', 'E', 'W']) + 'R ' + any(['ped', 'ped', 'blind'])]; if (Math.random() < 0.4) j.z = j.o[0][0]; }
    else {
      const col = ['red', 'yellow', 'green', 'white'], n = type === 'tram' ? 1 : any([1, 1, 2]), used = [];
      for (let i = 0; i < n; i++) { const from = any(ARMS.filter((a) => a !== 'S' && !used.includes(a))); used.push(from); const to = any(ARMS.filter((a) => a !== from));
        const kind = type === 'tram' ? 'tram' : any(['car', 'car', 'bike', 'van', 'truck', 'moped']); j.o.push(`${from}${kind === 'tram' ? { N: 'S', E: 'W', W: 'E' }[from] : to} ${kind} ${col[i]}`); if (kind === 'tram') j.tr = from === 'N' ? 'N' : 'E'; }
    }
    try {
      if (j.o.length === 2) return { ...ordQ('right', j), id: 'gen' };
      const q = priQ('right', j); if (q.why.startsWith('Your paths') && Math.random() < 0.8) continue;
      return { ...q, sk: type === 'tram' ? 'tram' : type === 'ped' ? 'ped' : type.startsWith('gw') ? 'sharks' : 'right', id: 'gen' };
    } catch { /* no single right order: try another junction */ }
  }
  return { ...priQ('right', { me: 'SN', o: ['EW car red'] }), id: 'gen' };
}
