// One question bank: new questions, reviewed v1 questions, and one question per road sign.
// 200 questions are held back for four fixed mock exams, so she never meets them while practising.
import { LESSONS, TOPICS } from '../content/v3/lessons.js';
import { NEW } from '../content/v3/questions.js';
import { REVIEWED } from '../content/v3/reviewed.js';
import { STYLE } from '../content/v3/examstyle.js';
import { SIGNS } from '../visuals/signs.js';

export const EXAMS = 4; // dealt from the bank; exam 5 has its own questions in the style of the CBR samples
export const EXAM = { size: 50, pass: 44, seconds: 30 * 60 };
export const SKILL = Object.fromEntries(LESSONS.map((l) => [l.id, l]));
export const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
export const topicOf = (q) => SKILL[q.sk].topic;

export const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const shuffle = (list, r = Math.random) => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

const SIGN_SKILL = { Speed: 'info', Priority: 'sharks', 'No entry': 'prohibit', 'One-way': 'orders', 'Size limits': 'prohibit', Zones: 'prohibit', Orders: 'orders', Parking: 'zone', 'Overtaking and meeting': 'prohibit', Lanes: 'info', Areas: 'info', Warnings: 'warnings', Information: 'info' };
const NEAR = { E1: ['E2'], E2: ['E1'], J2: ['J4'], J4: ['J2'], J10: ['J11', 'J14'], J11: ['J10', 'J14'], J14: ['J11', 'J10'], J8: ['B3', 'J9'], J21: ['J22'], J22: ['J21'], J17: ['J18'], J18: ['J17'], B3: ['J8', 'B5'], B4: ['B5', 'B3'], B5: ['B4', 'B3'], C1: ['C2'], C2: ['C1'], C6: ['C12'], C12: ['C6'], F5: ['F6'], F6: ['F5'], G1: ['G3'], G3: ['G1'], A1: ['A4'], A4: ['A1'], J12: ['J13'], J13: ['J12'], L2: ['J22'], G11: ['G13', 'C14'], G13: ['G11'], C14: ['G11'], J20: ['J25'], J25: ['J20'], J1: ['J38'], J38: ['J1'] };
export const SIGN_Q = Object.entries(SIGNS).map(([code, s], i) => {
  const near = NEAR[code] || [], fam = Object.keys(SIGNS).filter((c) => c !== code && !near.includes(c) && SIGNS[c].f === s.f);
  const any = Object.keys(SIGNS).filter((c) => c !== code && !near.includes(c) && !fam.includes(c));
  const wrong = [...near, ...shuffle(fam, rng(i + 7)), ...shuffle(any, rng(i + 99))].slice(0, 2).map((c) => SIGNS[c].n);
  return { id: 'sign-' + code, sk: SIGN_SKILL[s.f], sign: code, k: 'one', t: 'What does this sign mean?', a: [s.n, ...wrong], ok: [0], why: `${s.n}. In Dutch: ${s.d}.`, v: { S: [code] } };
});
export const BANK = [...NEW, ...REVIEWED, ...SIGN_Q, ...STYLE];
export const BY_ID = Object.fromEntries(BANK.map((q) => [q.id, q]));

// Deal the mock exams. Every lesson keeps at least two questions for practice.
const held = Object.fromEntries(TOPICS.map((t) => [t.id, []]));
for (const t of TOPICS) {
  const lists = LESSONS.filter((l) => l.topic === t.id).map((l) => {
    const own = BANK.filter((q) => q.sk === l.id && !q.sign && !q.id.startsWith('x5-'));
    return own.filter((_, i) => i !== 0 && i !== 2);
  });
  if (t.id === 'signs') lists.push(shuffle(SIGN_Q.filter((q) => SKILL[q.sk].topic === 'signs'), rng(5)).slice(0, 16));
  const need = t.q * EXAMS;
  for (let i = 0; held[t.id].length < need && i < 60; i++) for (const l of lists) if (l[i] && held[t.id].length < need) held[t.id].push(l[i]);
}
const spare = [];
for (const t of TOPICS) { // a topic without enough questions is topped up from the largest ones
  const short = t.q * EXAMS - held[t.id].length;
  if (short > 0) { const from = BANK.filter((q) => ['use', 'prio'].includes(topicOf(q)) && !q.sign && !q.id.startsWith('x5-') && !held[topicOf(q)].includes(q) && !spare.includes(q) && BANK.filter((x) => x.sk === q.sk && !x.sign && !x.id.startsWith('x5-') && !held[topicOf(q)].includes(x)).length > 2); spare.push(...from.filter((_, i) => i % 5 === 3).slice(0, short)); }
}
const deal = (e) => { const own = TOPICS.flatMap((t) => held[t.id].filter((_, i) => i % EXAMS === e)); return own; };
const dealt = Array.from({ length: EXAMS }, (_, e) => deal(e));
for (const d of dealt) while (d.length < EXAM.size && spare.length) d.push(spare.shift());
export const MOCKS = dealt.map((d, e) => shuffle(d, rng(e + 1)).map((q) => q.id));
MOCKS.push(STYLE.map((q) => q.id));
export const HELD = Object.fromEntries(MOCKS.flatMap((ids, e) => ids.map((id) => [id, e])));
