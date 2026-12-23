import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { TOPIC } from '../lib/bank.js';
import { grade, KIND, pick, ready } from '../lib/coach.js';
import { junction } from '../lib/priorityGen.js';
import { actions, getState } from '../lib/store.js';
import { Back } from '../components/ui.jsx';
import Question from '../components/Question.jsx';

export default function Run() { const l = useLocation(); return <Quiz key={l.key} />; }
function Quiz() {
  const { mode, ref } = useParams(), nav = useNavigate(), [qs] = useState(() => pick(getState(), mode, ref)), [i, setI] = useState(0), [v, setV] = useState(), [show, setShow] = useState(false), [items, setItems] = useState([]);
  const t0 = useRef(0); useEffect(() => { t0.current = Date.now(); }, []); useEffect(() => { window.scrollTo(0, 0); }, [i]);
  const title = mode === 'module' ? TOPIC[ref]?.name : KIND[mode], q = qs[i];
  if (!q) return <p className="empty">There are no questions here right now. <Link to="/practise">Back to practice</Link></p>;
  const go = () => {
    if (!show) { setShow(true); setItems([...items, { id: q.id, sk: q.sk, ok: grade(q, v), given: v, seed: i + 1 }]); return; }
    if (i + 1 < qs.length) { setI(i + 1); setV(undefined); setShow(false); return; }
    nav('/attempt/' + actions.attempt({ kind: mode, ref, title, items, sec: Math.round((Date.now() - t0.current) / 1000) }), { replace: true });
  };
  return (<div className="lesson">
    <div className="runbar"><Back to="/practise">Stop</Back><div className="dots">{qs.map((x, k) => <i key={k} className={items[k] ? (items[k].ok ? 'ok' : 'no') : k === i ? 'n' : ''} />)}</div></div>
    <p className="crumb">{KIND[mode]}{mode === 'module' ? ': ' + title : ''}, question {i + 1} of {qs.length}</p>
    <Question key={i} q={q} value={v} onChange={setV} show={show} seed={i + 1} />
    <div className="foot"><span /><button type="button" className="btn" disabled={!ready(q, v)} onClick={go}>{!show ? 'Check' : i + 1 < qs.length ? 'Next' : 'See my result'}</button></div>
  </div>);
}
export function Priority() {
  const nav = useNavigate(), [q, setQ] = useState(junction), [v, setV] = useState(), [show, setShow] = useState(false), [items, setItems] = useState([]), [k, setK] = useState(0), t0 = useRef(0);
  useEffect(() => { t0.current = Date.now(); }, []); useEffect(() => { window.scrollTo(0, 0); }, [k]);
  const ok = items.filter((x) => x.ok).length;
  const go = () => { if (!show) { setShow(true); setItems([...items, { id: 'gen', sk: q.sk, ok: grade(q, v), given: v, seed: k + 1, v: q.v, t: q.t }]); } else { setQ(junction()); setV(undefined); setShow(false); setK(k + 1); } };
  const stop = () => (items.length ? nav('/attempt/' + actions.attempt({ kind: 'priority', title: 'Priority trainer', items, sec: Math.round((Date.now() - t0.current) / 1000) }), { replace: true }) : nav('/practise'));
  return (<div className="lesson"><div className="runbar"><Back to="/practise">Practise</Back><span className="score">{ok} of {items.length} correct</span></div><p className="crumb">Priority trainer, junction {k + 1}</p>
    <Question key={k} q={q} value={v} onChange={setV} show={show} seed={k + 1} />
    <div className="foot"><button type="button" className="btn btn--line" onClick={stop}>{items.length ? 'Stop and save' : 'Stop'}</button><button type="button" className="btn" disabled={!ready(q, v)} onClick={go}>{show ? 'Next junction' : 'Check'}</button></div></div>);
}
