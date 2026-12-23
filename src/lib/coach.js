// Turns the stored answers into weak areas, trends, an exam estimate and a plan.
import { BANK, BY_ID, EXAM, HELD, SKILL, TOPIC, shuffle, topicOf } from './bank.js';
import { LESSONS, TOPICS } from '../content/v3/lessons.js';

const cache = new WeakMap();
export function analyse(s) {
  if (cache.has(s.attempts)) return cache.get(s.attempts);
  const skills = Object.fromEntries(LESSONS.map((l) => [l.id, []])), topics = Object.fromEntries(TOPICS.map((t) => [t.id, []]));
  for (const a of s.attempts) for (const i of a.items || []) { const sk = i.sk || BY_ID[i.id]?.sk; if (!skills[sk]) continue; skills[sk].push(i.ok ? 1 : 0); topics[SKILL[sk].topic].push(i.ok ? 1 : 0); }
  // recent answers weigh more; one neutral answer keeps a single result from deciding
  const est = (h) => { let w = 1, up = 0.5, down = 1; for (const ok of h.slice(-12).reverse()) { up += w * ok; down += w; w *= 0.85; } return up / down; };
  const level = (h) => (h.length < 2 ? 'new' : est(h) < 0.66 ? 'weak' : est(h) < 0.84 ? 'close' : 'strong');
  const sk = Object.fromEntries(LESSONS.map((l) => [l.id, { id: l.id, n: skills[l.id].length, est: est(skills[l.id]), level: level(skills[l.id]) }]));
  const tp = Object.fromEntries(TOPICS.map((t) => { const h = topics[t.id], k = Math.min(20, Math.floor(h.length / 2)); const avg = (x) => x.reduce((a, b) => a + b, 0) / x.length;
    return [t.id, { id: t.id, n: h.length, est: est(h), level: h.length < 5 ? 'new' : est(h) < 0.7 ? 'weak' : est(h) < 0.88 ? 'close' : 'strong', trend: k >= 5 ? Math.round((avg(h.slice(-k)) - avg(h.slice(-2 * k, -k))) * 100) : null }]; }));
  const total = LESSONS.reduce((n, l) => n + skills[l.id].length, 0);
  const seen = TOPICS.filter((t) => topics[t.id].length >= 3).length;
  const score = total >= 40 && seen === TOPICS.length ? Math.round(TOPICS.reduce((n, t) => n + t.q * tp[t.id].est, 0)) : null;
  const weak = Object.values(sk).filter((x) => x.level === 'weak' || (x.level === 'close' && x.est < 0.78)).sort((a, b) => a.est - b.est);
  const out = { skills: sk, topics: tp, total, score, weak };
  cache.set(s.attempts, out); return out;
}
export const examsOf = (s) => s.attempts.filter((a) => a.kind === 'exam');
// a held-back exam question becomes free once that exam has been taken
export const isFree = (s, id) => { const e = HELD[id]; return e === undefined || s.attempts.some((a) => a.kind === 'exam' && a.ref === String(e + 1)); };
export const mistakes = (s) => Object.entries(s.answers).filter(([id, a]) => a.miss > 0 && BY_ID[id]).sort((a, b) => a[1].at - b[1].at).map(([id]) => id);
export const due = (s, now = Date.now()) => Object.entries(s.answers).filter(([id, a]) => a.due <= now && a.box < 4 && BY_ID[id]).map(([id]) => id);

const prefer = (s, list) => shuffle(list).sort((a, b) => { const x = s.answers[a.id], y = s.answers[b.id]; return (x ? x.n * 2 + x.box : 0) - (y ? y.n * 2 + y.box : 0); });
export function pick(s, mode, ref) {
  const free = BANK.filter((q) => isFree(s, q.id));
  if (mode === 'lesson') return prefer(s, free.filter((q) => q.sk === ref)).slice(0, 3);
  if (mode === 'module') { // one question per lesson first, then fill to 12
    const own = prefer(s, free.filter((q) => topicOf(q) === ref)), out = [];
    for (const l of LESSONS.filter((x) => x.topic === ref)) { const q = own.find((x) => x.sk === l.id); if (q) out.push(q); }
    return shuffle([...out, ...own.filter((q) => !out.includes(q))].slice(0, 12));
  }
  if (mode === 'mistakes') return shuffle(mistakes(s).slice(0, 15).map((id) => BY_ID[id]));
  if (mode === 'review') return shuffle(due(s).slice(0, 15).map((id) => BY_ID[id]));
  if (mode === 'weak') { const w = analyse(s).weak.slice(0, 4).map((x) => x.id); return shuffle(w.flatMap((id) => prefer(s, free.filter((q) => q.sk === id)).slice(0, 4))).slice(0, 12); }
  if (mode === 'signs') return prefer(s, BANK.filter((q) => q.sign)).slice(0, 15);
  if (mode === 'quick') return prefer(s, free).slice(0, 10);
  if (mode === 'checkup') return shuffle(TOPICS.flatMap((t) => prefer(s, free.filter((q) => topicOf(q) === t.id && !q.sign)).slice(0, 3)));
  return [];
}
// a fifth exam that is new every time and leans towards weak lessons
export function smartExam(s) {
  const a = analyse(s), free = BANK.filter((q) => isFree(s, q.id));
  return shuffle(TOPICS.flatMap((t) => {
    const own = free.filter((q) => topicOf(q) === t.id).map((q) => ({ q, w: Math.random() * (1.6 - a.skills[q.sk].est) * (q.sign ? 0.35 : 1) / (1 + (s.answers[q.id]?.box || 0) * 0.4) }));
    return own.sort((x, y) => y.w - x.w).slice(0, t.q).map((x) => x.q);
  })).slice(0, EXAM.size).map((q) => q.id);
}
export function grade(q, given) {
  if (given === undefined || given === null) return false;
  if (q.k === 'num') return Number(String(given).replace(',', '.')) === q.n && String(given).trim() !== '';
  if (q.k === 'tap') return Number(given) === q.n;
  if (q.k === 'order') return Array.isArray(given) && given.length === q.ord.length && q.ord.every((x, i) => given[i] === x);
  if (q.k === 'multi') return Array.isArray(given) && given.length === q.ok.length && q.ok.every((x) => given.includes(x));
  return given === q.ok[0];
}
export const byTopic = (items) => TOPICS.map((t) => { const x = items.filter((i) => (i.sk || BY_ID[i.id]?.sk) && SKILL[i.sk || BY_ID[i.id].sk].topic === t.id); return { ...t, c: x.filter((i) => i.ok).length, n: x.length }; });

export function plan(s) {
  const a = analyse(s), out = [], done = (id) => s.lessons[id]?.done, exams = examsOf(s);
  if (!s.attempts.some((x) => x.kind === 'checkup')) out.push({ to: '/run/checkup', t: 'Find my weak spots', d: '24 questions, 3 from each topic' });
  const weakTodo = a.weak.find((w) => !done(w.id)), first = LESSONS.find((l) => !done(l.id)), next = weakTodo ? SKILL[weakTodo.id] : first;
  if (next) out.push({ to: '/lesson/' + next.id, t: next.title, d: weakTodo ? 'Lesson picked from your weak spots' : 'Next lesson, about 3 minutes' });
  const m = mistakes(s).length; if (m) out.push({ to: '/run/mistakes', t: 'Fix my mistakes', d: `${m} question${m > 1 ? 's' : ''} to get right` });
  if (a.weak.length >= 2) out.push({ to: '/run/weak', t: 'Train weak spots', d: a.weak.slice(0, 2).map((w) => SKILL[w.id].title).join(', ') });
  if (out.length < 4 && a.total >= 60) { const n = [5, 1, 2, 3, 4].find((e) => !exams.some((x) => x.ref === String(e))); out.push({ to: n ? '/exam/' + n : '/exam/smart', t: n ? 'Mock exam ' + n : 'Smart exam', d: '50 questions in 30 minutes' }); }
  if (out.length < 3) { const t = TOPICS.slice().sort((x, y) => a.topics[x.id].n - a.topics[y.id].n)[0]; out.push({ to: '/run/module/' + t.id, t: 'Test: ' + TOPIC[t.id].name, d: 'Module test with 12 questions' }); }
  return out.slice(0, 4);
}
export const KIND = { lesson: 'Lesson check', module: 'Module test', exam: 'Mock exam', checkup: 'Weak-spot check', mistakes: 'Mistakes', weak: 'Weak-spot training', signs: 'Sign trainer', quick: 'Quick 10', review: 'Repeat', priority: 'Priority trainer', old: 'First version' };
export const mmss = (n) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`;
export const when = (t) => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
// has this question been answered far enough to check?
export const ready = (q, v) => (q.k === 'order' ? Array.isArray(v) && v.length === q.ord.length : q.k === 'multi' ? Array.isArray(v) && v.length > 0 : v !== undefined && v !== '');
