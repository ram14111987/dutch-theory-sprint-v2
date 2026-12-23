import { drawB, drawJ, drawP, drawR, signSvg } from './scenes.js';
import { illo } from './art.js';
// scene = {J|B|R|P: spec} | {S: [codes]} | {A: "name:arg"}
export function draw(sc) {
  if (!sc) return '';
  if (sc.J) return drawJ(sc.J);
  if (sc.B) return drawB(sc.B);
  if (sc.R) return drawR(sc.R);
  if (sc.P) return drawP(sc.P);
  if (sc.S) return `<div class="signs signs--${sc.S.length}">${sc.S.map((c) => signSvg(c)).join('')}</div>`;
  if (sc.A) { const i = sc.A.indexOf(':'); return i < 0 ? illo(sc.A) : illo(sc.A.slice(0, i), sc.A.slice(i + 1)); }
  return '';
}
