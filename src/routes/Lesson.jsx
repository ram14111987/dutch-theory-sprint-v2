import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LESSONS } from '../content/v3/lessons.js';
import { SKILL, TOPIC } from '../lib/bank.js';
import { grade, pick, ready } from '../lib/coach.js';
import { actions, getState } from '../lib/store.js';
import { Back, Scene } from '../components/ui.jsx';
import Question from '../components/Question.jsx';

export default function Lesson() {
  const { id } = useParams(), l = SKILL[id];
  if (!l) return <p className="empty">This lesson does not exist. <Link to="/learn">All lessons</Link></p>;
  return <Run key={id} l={l} />;
}
function Run({ l }) {
  const [i, setI] = useState(0), [qs] = useState(() => pick(getState(), 'lesson', l.id)), [vals, setVals] = useState([]), [shown, setShown] = useState(false);
  const t0 = useRef(0), head = useRef(null), n = l.cards.length, extra = l.abroad || l.terms ? 1 : 0, quiz = i - n - extra, total = n + extra + qs.length;
  useEffect(() => { t0.current = Date.now(); actions.openLesson(l.id); }, [l.id]);
  useEffect(() => { window.scrollTo(0, 0); head.current?.focus({ preventScroll: true }); }, [i]);
  const next = () => {
    if (quiz >= 0 && !shown) { setShown(true); return; }
    if (i + 1 === total) {
      const items = qs.map((q, k) => ({ id: q.id, sk: q.sk, ok: grade(q, vals[k]), given: vals[k], seed: k + 1 })), sec = Math.round((Date.now() - t0.current) / 1000);
      if (items.length) actions.attempt({ kind: 'lesson', ref: l.id, title: l.title, items, sec });
      actions.finishLesson(l.id, sec, items.filter((x) => x.ok).length, items.length);
    }
    setShown(false); setI(i + 1);
  };
  const card = l.cards[i], q = qs[quiz], nx = LESSONS[LESSONS.indexOf(l) + 1];
  return (<div className="lesson">
    <div className="runbar"><Back to="/learn">Lessons</Back><div className="dots" aria-label={`Step ${Math.min(i + 1, total)} of ${total}`}>{Array.from({ length: total }, (_, k) => <i key={k} className={(k < i ? 'd' : k === i ? 'n' : '') + (k >= n + extra ? ' qz' : '')} />)}</div></div>
    <p className="crumb" ref={head} tabIndex={-1}>{TOPIC[l.topic].name} / {l.title}</p>
    {card && <article className="lcard"><Scene key={i} v={card.v} /><div><h1>{card.h}</h1><p>{card.t}</p></div></article>}
    {extra === 1 && i === n && <article className="extra">{l.abroad && <div className="abroad"><h1>If you learned abroad</h1><p>{l.abroad}</p></div>}{l.terms && <div><h2>Dutch words on the road</h2><dl>{l.terms.map(([a, b]) => <div key={a}><dt lang="nl">{a}</dt><dd>{b}</dd></div>)}</dl></div>}</article>}
    {q && <Question key={quiz} q={q} value={vals[quiz]} onChange={(v) => setVals(Object.assign([...vals], { [quiz]: v }))} show={shown} seed={quiz + 1} quiet />}
    {i >= total && <Done l={l} c={qs.filter((x, k) => grade(x, vals[k])).length} n={qs.length} nx={nx} />}
    {i < total && <div className="foot">{i > 0 && !q ? <button type="button" className="btn btn--line" onClick={() => setI(i - 1)}>Back</button> : <span />}
      <button type="button" className="btn" disabled={!!q && !ready(q, vals[quiz])} onClick={next}>{q && !shown ? 'Check' : i + 1 === n + extra && qs.length ? 'Start the check' : i + 1 === total ? 'Finish lesson' : 'Next'}</button></div>}
  </div>);
}
const Done = ({ l, c, n, nx }) => <section className="result"><h1>{c === n ? 'Lesson finished' : 'Lesson finished, one more look helps'}</h1><p className="big">{c}<small>/{n}</small></p><p>{c === n ? 'All questions correct. This lesson is saved in your progress.' : 'It is saved in your progress. The questions you missed are now in your mistakes list.'}</p><div className="row">{nx && <Link className="btn" to={'/lesson/' + nx.id}>Next: {nx.title}</Link>}<Link className="btn btn--line" to={'/run/module/' + l.topic}>Module test</Link><Link className="btn btn--line" to="/">Today</Link></div></section>;
