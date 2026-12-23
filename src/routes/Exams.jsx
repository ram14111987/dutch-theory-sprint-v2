import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BY_ID, EXAM, EXAMS, MOCKS, rng, shuffle } from '../lib/bank.js';
import { examsOf, grade, mmss, smartExam, when, ready } from '../lib/coach.js';
import { actions, getState, useStore } from '../lib/store.js';
import { Arrow, Bar, Scene } from '../components/ui.jsx';
import Question from '../components/Question.jsx';

export function ScoreChart({ list }) {
  const W = 400, H = 200, x = (i) => (list.length === 1 ? W / 2 : 40 + (i * (W - 64)) / (list.length - 1)), y = (c) => 16 + (1 - c / 50) * (H - 46);
  return (<div className="chart"><svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={'Mock exam scores: ' + list.map((a) => a.c).join(', ') + '. 44 is a pass.'}>
    {[0, 25, 50].map((v) => <g key={v}><path d={`M30 ${y(v)}H${W}`} className="gl" /><text x="0" y={y(v) + 5}>{v}</text></g>)}
    <path d={`M30 ${y(44)}H${W}`} className="pass" /><text x={W} y={y(44) - 6} textAnchor="end" className="passT">44 to pass</text>
    <polyline points={list.map((a, i) => `${x(i)},${y(a.c)}`).join(' ')} className="ln" />
    {list.map((a, i) => <g key={a.id}><circle cx={x(i)} cy={y(a.c)} r="7" className={a.c >= 44 ? 'pt ok' : 'pt'} /><text x={x(i)} y={y(a.c) + 25} textAnchor="middle" className="val">{a.c}</text></g>)}
  </svg></div>);
}
export default function Exams() {
  const s = useStore(), all = examsOf(s);
  return (<>
    <header className="top"><h1>Mock exams</h1><p>50 questions in 30 minutes. 44 correct is a pass, as in the real exam. You see the answers at the end.</p></header>
    {s.live && <Link className="resume" to={'/exam/' + s.live.ref}><span><b>Continue exam {s.live.ref === 'smart' ? '' : s.live.ref}</b><small>{Object.keys(s.live.vals).length} of 50 answered. The clock keeps running.</small></span><Arrow /></Link>}
    <div className="exams">{['5'].concat(Array.from({ length: EXAMS }, (_, i) => String(i + 1)), 'smart').map((r) => { const as = all.filter((a) => a.ref === r), best = as.length ? Math.max(...as.map((a) => a.c)) : 0; return (
      <Link key={r} to={'/exam/' + r}><Scene v={r === 'smart' ? { A: 'exam' } : r === '5' ? BY_ID[MOCKS[4].find((id) => BY_ID[id].v.AB)].v : BY_ID[MOCKS[r - 1].find((id) => BY_ID[id].v.P)].v} small /><span><b>{r === 'smart' ? 'Smart exam' : 'Exam ' + r + (r === '5' ? ': closest to CBR' : '')}</b><Bar p={best / 50} l={as.length ? (best >= 44 ? 'strong' : best >= 38 ? 'close' : 'weak') : ''} mark={0.88} /><small>{as.length ? `${as.length} attempt${as.length > 1 ? 's' : ''}. Best ${best}/50, last ${as.at(-1).c}/50` : r === 'smart' ? 'New every time, with more of your weak spots' : r === '5' ? 'Start here. Short questions with small differences, like the CBR samples' : 'Easier and more direct than the real exam'}</small></span></Link>); })}</div>
    {all.length > 0 && <section className="block"><h2 className="sec">Your attempts</h2><ScoreChart list={all.slice(-12)} /><ul className="list">{all.slice().reverse().map((a) => <li key={a.id}><Link to={'/attempt/' + a.id}><span><b>{a.title}: {a.c}/50, {a.c >= EXAM.pass ? 'passed' : 'not passed'}</b><small>{when(a.at)}, {mmss(a.sec)} minutes</small></span><Arrow /></Link></li>)}</ul></section>}
  </>);
}
export function Exam() {
  const { ref } = useParams(), s = useStore(), live = s.live && s.live.ref === ref ? s.live : null;
  const start = () => { const seed = Math.floor(Math.random() * 1e6); actions.live({ ref, seed, t0: Date.now(), ids: ref === 'smart' ? smartExam(getState()) : shuffle(MOCKS[ref - 1], rng(seed)), vals: {}, flag: [], i: 0 }); };
  if (ref !== 'smart' && !MOCKS[ref - 1]) return <p className="empty">This exam does not exist. <Link to="/exams">All exams</Link></p>;
  if (live) return <Sit live={live} />;
  return (<section className="intro"><Scene v={{ A: 'exam' }} /><div><h1>{ref === 'smart' ? 'Smart exam' : 'Mock exam ' + ref}</h1><p>You have 30 minutes for 50 questions, so about 36 seconds each. There is no feedback until the end. You can skip a question and come back to it.</p>{ref === '5' && <p className="tip">The white car is you. Often you compare situation A and B. Look for the one detail that differs before you answer.</p>}{s.live && <p className="warn">You have another exam open. Starting this one closes it without saving a score.</p>}<div className="row"><button type="button" className="btn" onClick={start}>Start the clock</button><Link className="btn btn--line" to="/exams">Not now</Link></div></div></section>);
}
function Sit({ live }) {
  const nav = useNavigate(), [now, setNow] = useState(() => Date.now()), [ask, setAsk] = useState(false), sent = useRef(false);
  const left = Math.max(0, EXAM.seconds - Math.floor((now - live.t0) / 1000)), q = BY_ID[live.ids[live.i]], up = (o) => actions.live({ ...live, ...o });
  const answered = live.ids.filter((id) => ready(BY_ID[id], live.vals[id])).length;
  const hand = () => { if (sent.current) return; sent.current = true; const items = live.ids.map((id, k) => ({ id, sk: BY_ID[id].sk, ok: grade(BY_ID[id], live.vals[id]), given: live.vals[id], seed: live.seed + k }));
    nav('/attempt/' + actions.attempt({ kind: 'exam', ref: live.ref, title: live.ref === 'smart' ? 'Smart exam' : 'Exam ' + live.ref, items, sec: Math.min(EXAM.seconds, Math.round((Date.now() - live.t0) / 1000)) }), { replace: true }); };
  const handRef = useRef(hand); useEffect(() => { handRef.current = hand; });
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  useEffect(() => { if (left === 0) handRef.current(); }, [left]);
  useEffect(() => { window.scrollTo(0, 0); }, [live.i]);
  return (<div className="lesson sit">
    <div className="exbar"><b className={left < 300 ? 'low' : ''} aria-label="Time left">{mmss(left)}</b><span>Question {live.i + 1} of 50</span><button type="button" onClick={() => setAsk(true)}>Hand in</button></div>
    {ask ? <section className="result"><h1>Hand in your exam?</h1><p>{answered} of 50 questions answered{answered < 50 ? '. Open questions count as wrong.' : '.'}</p><div className="row"><button type="button" className="btn" onClick={hand}>Hand in</button><button type="button" className="btn btn--line" onClick={() => setAsk(false)}>Keep going</button></div></section> : <>
      <Question key={live.i} q={q} value={live.vals[q.id]} onChange={(v) => up({ vals: { ...live.vals, [q.id]: v } })} seed={live.seed + live.i} quiet />
      <div className="foot"><button type="button" className="btn btn--line" disabled={!live.i} onClick={() => up({ i: live.i - 1 })}>Previous</button><button type="button" className="flag" aria-pressed={live.flag.includes(q.id)} onClick={() => up({ flag: live.flag.includes(q.id) ? live.flag.filter((x) => x !== q.id) : [...live.flag, q.id] })}>{live.flag.includes(q.id) ? 'Marked' : 'Mark'}</button><button type="button" className="btn" onClick={() => (live.i === 49 ? setAsk(true) : up({ i: live.i + 1 }))}>{live.i === 49 ? 'Hand in' : 'Next'}</button></div>
      <nav className="map" aria-label="All questions">{live.ids.map((id, k) => <button type="button" key={id} className={(ready(BY_ID[id], live.vals[id]) ? 'a' : '') + (live.flag.includes(id) ? ' f' : '')} aria-current={k === live.i} aria-label={`Question ${k + 1}`} onClick={() => up({ i: k })}>{k + 1}</button>)}</nav></>}
  </div>);
}
