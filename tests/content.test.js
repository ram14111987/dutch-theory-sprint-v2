import test from 'node:test';
import assert from 'node:assert/strict';
import { BANK, EXAM, HELD, MOCKS } from '../src/lib/bank.js';
import { analyse, byTopic, grade, pick, smartExam } from '../src/lib/coach.js';
import { LESSONS, TOPICS } from '../src/content/v3/lessons.js';
import { order, parseJ, yields } from '../src/visuals/scenes.js';
import { draw } from '../src/visuals/draw.js';
import { junction } from '../src/lib/priorityGen.js';

const empty = { attempts: [], answers: {}, lessons: {} };
const right = (q) => (q.k === 'num' ? String(q.n) : q.k === 'tap' ? q.n : q.k === 'order' ? q.ord : q.k === 'multi' ? q.ok : q.ok[0]);
test('every question and lesson card has a picture', () => {
  for (const q of BANK) assert.match(draw(q.v), /<svg/, q.id);
  for (const l of LESSONS) for (const c of l.cards) assert.match(draw(c.v), /<svg/, l.id + c.h);
});
test('questions are complete, unique and gradable', () => {
  assert.equal(new Set(BANK.map((q) => q.id)).size, BANK.length);
  for (const q of BANK) { assert.ok(q.why && q.t, q.id); assert.ok(LESSONS.some((l) => l.id === q.sk), q.id); if (q.a) assert.equal(new Set(q.a).size, q.a.length, q.id); assert.ok(grade(q, right(q)), q.id); assert.ok(!grade(q, undefined), q.id); assert.ok(!grade(q, ''), q.id); }
});
test('five mock exams of 50, no overlap, 8 topics each', () => {
  assert.equal(MOCKS.length, 5); assert.equal(new Set(MOCKS.flat()).size, 250);
  for (const m of MOCKS) { assert.equal(m.length, EXAM.size); assert.equal(byTopic(m.map((id) => ({ id, ok: true }))).filter((t) => t.n >= 2).length, 8); }
});
test('practice never shows an exam question before that exam was taken', () => {
  for (const t of TOPICS) { const p = pick(empty, 'module', t.id); assert.ok(p.length >= 8, t.id); assert.ok(p.every((q) => !(q.id in HELD))); }
  for (const l of LESSONS) { const p = pick(empty, 'lesson', l.id); assert.ok(p.length >= 2, l.id); assert.ok(p.every((q) => !(q.id in HELD))); }
  assert.equal(new Set(smartExam(empty)).size, 50);
});
test('priority rules', () => {
  const y = (j, k = 1) => { const p = parseJ(j); return !!yields(p.v[0], p.v[k], p); };
  assert.ok(y({ me: 'SN', o: ['EW bike'] })); assert.ok(!y({ me: 'SN', o: ['WE car red'] }));
  assert.ok(!y({ me: 'SN', un: 'E', o: ['EW car red'] })); assert.ok(y({ me: 'SW', o: ['NW car red'] })); assert.ok(!y({ me: 'SE', o: ['NE car red'] }));
  assert.ok(y({ me: 'SN', o: ['WE tram'] })); assert.ok(!y({ me: 'SN', gw: 'EW', o: ['WE tram'] })); assert.ok(y({ me: 'SN', gw: 'EW', o: ['WE amb yellow siren'] }));
  assert.ok(!y({ me: 'SN', o: ['NR ped'] })); assert.ok(y({ me: 'SN', z: 'N', o: ['NR ped'] }));
  assert.deepEqual(order({ me: 'SW', gw: 'NS', o: ['EW car green', 'NS car red'] }).out, [1, 2, 0]);
  for (let i = 0; i < 500; i++) { const q = junction(); assert.ok(q.why && draw(q.v)); }
});
test('weak lessons are found from answers', () => {
  const it = (sk, ok) => ({ id: 'gen', sk, ok }), s = { ...empty, attempts: [{ kind: 'quick', items: [it('turn', false), it('turn', false), it('turn', true), it('tyres', true), it('tyres', true), it('tyres', true), it('tyres', true)] }] };
  const a = analyse(s); assert.equal(a.weak[0].id, 'turn'); assert.equal(a.skills.tyres.level, 'strong'); assert.equal(a.score, null);
});
