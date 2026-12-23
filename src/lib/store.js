// Progress store. Every lesson, module test and exam attempt is kept, with each answer.
// Always in localStorage; on claude.ai it is also saved to a private database so it follows her account.
import { useSyncExternalStore } from 'react';
import { BY_ID } from './bank.js';

const KEY = 'dts.v2.progress', OLD = 'dts.v1.progress', MAX = 400, DAY = 864e5;
const WAIT = [0, 1, 3, 7, 16];
const fresh = () => ({ v: 2, examDate: '', answers: {}, lessons: {}, attempts: [], live: null, reset: 0, t: 0 });
const OLD_NAMES = { signs: 'Road signs and markings', priority: 'Priority and junctions' };

const valid = (s) => s && typeof s === 'object' && s.v === 2 && Array.isArray(s.attempts) && s.answers && s.lessons;
function importV1(s) {
  try {
    const old = JSON.parse(localStorage.getItem(OLD) || 'null');
    if (!old || old.version !== 1) return s;
    const at = (a) => Date.parse(a.finishedAt) || +a.finishedAt || Date.now();
    const list = [];
    for (const [slug, as] of Object.entries(old.attemptsByModule || {})) for (const a of as) {
      list.push({ id: 'v1-' + (a.id || slug + at(a)), kind: 'old', title: OLD_NAMES[slug] || slug.replaceAll('-', ' '), at: at(a), c: a.correct || 0, n: a.total || 0, items: [] });
      for (const p of a.perQuestion || a.questions || []) if (BY_ID[p.questionId]) s = answer(s, p.questionId, !!p.correct, at(a));
    }
    for (const a of old.examAttempts || []) list.push({ id: 'v1-exam-' + at(a), kind: 'old', title: 'Mock exam (first version)', at: at(a), c: a.correct || 0, n: a.total || 0, items: [] });
    return { ...s, attempts: list.sort((a, b) => a.at - b.at) };
  } catch { return s; }
}
function read() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (valid(s)) return { ...fresh(), ...s };
  } catch { /* storage blocked or damaged */ }
  return importV1(fresh());
}
let state = read(), saved = true, cloud = 'off', doc = null, timer = 0;
const subs = new Set();
const emit = () => subs.forEach((f) => f());
const keepLocal = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); saved = true; } catch { saved = false; } };
function set(next) { state = { ...next, t: Date.now() }; keepLocal(); clearTimeout(timer); if (doc) timer = setTimeout(push, 1500); emit(); }

function answer(s, id, ok, at = Date.now()) {
  const p = s.answers[id] || { n: 0, c: 0, box: 0, miss: 0 };
  const box = ok ? Math.min(4, p.box + 1) : 0;
  // a missed question leaves the mistakes list after two correct answers in a row
  const miss = ok ? Math.max(0, p.miss - 1) : 2;
  return { ...s, answers: { ...s.answers, [id]: { n: p.n + 1, c: p.c + (ok ? 1 : 0), box, miss, at, due: at + WAIT[box] * DAY } } };
}
export function merge(a, b) {
  const reset = Math.max(a.reset || 0, b.reset || 0), newer = (a.t || 0) >= (b.t || 0) ? a : b;
  const byId = new Map([...a.attempts, ...b.attempts].filter((x) => x.at > reset).map((x) => [x.id, x]));
  const answers = {}, lessons = {};
  for (const s of [a, b]) {
    for (const [k, v] of Object.entries(s.answers)) if (v.at > reset && (!answers[k] || v.n > answers[k].n || (v.n === answers[k].n && v.at > answers[k].at))) answers[k] = v;
    for (const [k, v] of Object.entries(s.lessons)) if ((v.at || 0) > reset && (!lessons[k] || (v.runs || []).length > (lessons[k].runs || []).length || (v.done && !lessons[k].done))) lessons[k] = v;
  }
  return { ...newer, reset, answers, lessons, attempts: [...byId.values()].sort((x, y) => x.at - y.at).slice(-MAX) };
}
export const actions = {
  openLesson(id) { const l = state.lessons[id] || { runs: [] }; set({ ...state, lessons: { ...state.lessons, [id]: { ...l, at: Date.now(), opened: l.opened || Date.now() } } }); },
  finishLesson(id, sec, c, n) { const l = state.lessons[id] || { runs: [] }, at = Date.now(); set({ ...state, lessons: { ...state.lessons, [id]: { ...l, at, done: l.done || at, runs: [...(l.runs || []), { at, sec, c, n }].slice(-20) } } }); },
  // items: [{ id, ok, given, seed }]
  attempt({ kind, ref = '', title, items, sec, extra }) {
    const at = Date.now(), id = at.toString(36) + Math.random().toString(36).slice(2, 5);
    let s = state;
    for (const i of items) if (BY_ID[i.id]) s = answer(s, i.id, i.ok, at);
    const a = { id, kind, ref, title, at, sec, c: items.filter((i) => i.ok).length, n: items.length, items, ...extra };
    set({ ...s, attempts: [...s.attempts, a].slice(-MAX), live: kind === 'exam' ? null : s.live });
    return id;
  },
  live(l) { set({ ...state, live: l }); },
  examDate(d) { set({ ...state, examDate: d }); },
  reset() { try { localStorage.removeItem(OLD); } catch { /* ignore */ } set({ ...fresh(), reset: Date.now() }); },
  exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify({ ...state, live: null })))); },
  importCode(code) { try { const s = JSON.parse(decodeURIComponent(escape(atob(code.trim())))); if (!valid(s)) return false; set(merge(state, { ...fresh(), ...s, reset: 0 })); return true; } catch { return false; } },
};
async function push() { if (!doc) return; const at = state.t; try { cloud = 'saving'; await doc.set({ json: JSON.stringify(state), at }); cloud = 'on'; } catch { cloud = 'error'; } emit(); if (state.t !== at) { clearTimeout(timer); timer = setTimeout(push, 1500); } }
export async function connect() {
  const api = globalThis.claude; if (!api?.use) return;
  try {
    const [db, user] = await Promise.all([api.use('db'), api.use('user')]); if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const d = db.doc(`data/users/${id}/progress`), snap = await d.get();
    if (!snap.exists && snap.metadata?.fromCache) return;
    if (snap.exists) { try { const s = JSON.parse(snap.data().json); if (valid(s)) { state = merge(state, { ...fresh(), ...s }); keepLocal(); } } catch { /* unreadable copy: keep local */ } }
    doc = d; cloud = 'on'; emit(); push();
  } catch { cloud = 'error'; emit(); }
}
export const useStore = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => state, () => state);
export const getState = () => state;
export const saveStatus = () => ({ saved, cloud });
