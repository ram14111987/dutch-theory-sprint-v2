import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BY_ID, EXAM, SKILL } from '../lib/bank.js';
import { byTopic, KIND, mmss, when } from '../lib/coach.js';
import { priQ, ordQ } from '../content/v3/questions.js';
import { useStore } from '../lib/store.js';
import { Back, Bar } from '../components/ui.jsx';
import Question from '../components/Question.jsx';

const rebuild = (i) => { if (BY_ID[i.id]) return BY_ID[i.id]; if (!i.v) return null; try { return i.t.startsWith('In which') ? ordQ(i.sk, i.v.J) : priQ(i.sk, i.v.J); } catch { return null; } };
export default function Attempt() {
  const { id } = useParams(), s = useStore(), a = s.attempts.find((x) => x.id === id), [all, setAll] = useState(false);
  if (!a) return <p className="empty">This attempt is no longer saved. <Link to="/progress">Progress</Link></p>;
  const exam = a.kind === 'exam', prev = s.attempts.filter((x) => x.kind === a.kind && (exam || x.ref === a.ref) && x.at < a.at).at(-1), diff = prev && prev.n ? Math.round((a.c / a.n - prev.c / prev.n) * (exam ? 50 : 100)) : null;
  const parts = byTopic(a.items).filter((t) => t.n), was = prev ? byTopic(prev.items) : [], bad = a.items.filter((i) => !i.ok), lessons = Object.entries(bad.reduce((m, i) => ({ ...m, [i.sk]: (m[i.sk] || 0) + 1 }), {})).filter(([k]) => SKILL[k]).sort((x, y) => y[1] - x[1]).slice(0, 5), list = all ? a.items : bad;
  return (<>
    <section className={'verdict ' + (exam ? (a.c >= EXAM.pass ? 'pass' : 'fail') : '')}><Back to={exam ? '/exams' : a.kind === 'lesson' || a.kind === 'old' ? '/progress' : '/practise'}>{exam ? 'Exams' : a.kind === 'lesson' || a.kind === 'old' ? 'Progress' : 'Practise'}</Back>
      <h1>{exam ? (a.c >= EXAM.pass ? 'Passed' : `Not passed yet, ${EXAM.pass - a.c} short`) : KIND[a.kind] + (a.kind === 'module' || a.kind === 'lesson' || a.kind === 'old' ? ': ' + a.title : '')}</h1>
      <p className="big">{a.c}<small>/{a.n}</small></p>
      <p>{when(a.at)}{a.sec ? `, ${mmss(a.sec)} minutes` : ''}{diff === null ? '' : diff === 0 ? '. The same as last time' : exam ? `. ${Math.abs(diff)} ${diff > 0 ? 'more' : 'fewer'} correct than your last exam` : `. ${Math.abs(diff)} points ${diff > 0 ? 'better' : 'lower'} than last time`}</p></section>
    {parts.length > 1 && <section className="block"><h2 className="sec">Score per topic</h2><table className="tp"><tbody>{parts.map((t) => { const w = was.find((x) => x.id === t.id), d = w && w.n ? Math.round((t.c / t.n - w.c / w.n) * 100) : null, p = t.c / t.n; return <tr key={t.id}><th scope="row">{t.name}</th><td><Bar p={p} l={p >= 0.88 ? 'strong' : p >= 0.7 ? 'close' : 'weak'} /></td><td className="n">{t.c}/{t.n}</td><td className={'n d ' + (d > 0 ? 'up' : d < 0 ? 'dn' : '')}>{d === null ? '' : d > 0 ? `+${d}%` : d < 0 ? `−${-d}%` : '='}</td></tr>; })}</tbody></table>{prev && <p className="sub">The last column compares with your previous attempt.</p>}</section>}
    {lessons.length > 0 && <section className="block"><h2 className="sec">What to work on next</h2><ul className="list">{lessons.map(([k, n]) => <li key={k}><Link to={'/lesson/' + k}><span><b>{SKILL[k].title}</b><small>{n} wrong answer{n > 1 ? 's' : ''}</small></span><span className="go">Lesson</span></Link></li>)}</ul><Link className="btn" to="/run/mistakes">Fix my mistakes</Link></section>}
    {a.items.length > 0 && <section className="block"><h2 className="sec">{all ? 'All questions' : bad.length ? 'Questions you missed' : 'You made no mistakes'}</h2><button type="button" className="btn btn--line" onClick={() => setAll(!all)}>{all ? 'Show only mistakes' : 'Show all questions'}</button><div className="rev">{list.map((i, k) => { const q = rebuild(i); return q && <Question key={i.id + k} q={q} value={i.given ?? undefined} show seed={i.seed} />; })}</div></section>}
    {a.kind === 'old' && <p className="empty">This attempt comes from the first version of the app. Only the score was carried over.</p>}
  </>);
}
