import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LESSONS } from '../content/v3/lessons.js';
import { BANK, EXAM, HELD, SKILL } from '../lib/bank.js';
import { analyse, examsOf, plan } from '../lib/coach.js';
import { useStore } from '../lib/store.js';
import { Arrow, Bar, Level, Scene } from '../components/ui.jsx';
import Question from '../components/Question.jsx';

export default function Today() {
  const s = useStore(), a = analyse(s), steps = plan(s), exams = examsOf(s), done = LESSONS.filter((l) => s.lessons[l.id]?.done).length;
  const daily = useMemo(() => { const p = BANK.filter((q) => q.v.J && q.yn && !(q.id in HELD)); const d = new Date(); return p[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % p.length]; }, []);
  const [v, setV] = useState();
  const left = s.examDate ? Math.round((new Date(s.examDate + 'T00:00') - new Date(new Date().toDateString())) / 864e5) : null;
  return (<>
    <section className="gantry">
      <div className="panel">
        <h1>{a.total ? 'Today’s route' : 'Welcome. Start here'}</h1>
        <ol>{steps.map((p) => <li key={p.to}><Link to={p.to}><span><b>{p.t}</b><small>{p.d}</small></span><Arrow /></Link></li>)}</ol>
      </div>
      <div className="posts" aria-hidden="true"><i /><i /></div>
    </section>
    <section className="stats">
      <Link to="/progress"><b>{a.score === null ? '–' : a.score}<small>/50</small></b><span>{a.score === null ? `Estimated exam score. Answer ${a.total < 40 ? `${40 - a.total} more questions` : 'every topic'} to see it` : a.score >= EXAM.pass ? 'Estimated exam score: a pass today' : `Estimated exam score. ${EXAM.pass} is a pass`}</span></Link>
      <Link to="/learn"><b>{done}<small>/{LESSONS.length}</small></b><span>Lessons finished</span></Link>
      <Link to="/exams"><b>{exams.length ? Math.max(...exams.map((e) => e.c)) : '–'}<small>{exams.length ? '/50' : ''}</small></b><span>{exams.length ? `Best of ${exams.length} mock exam${exams.length > 1 ? 's' : ''}` : 'No mock exam yet'}</span></Link>
      <Link to="/progress"><b>{left === null ? '–' : Math.max(0, left)}</b><span>{left === null ? 'Set your exam date' : left < 0 ? 'Exam date has passed' : 'Days until your exam'}</span></Link>
    </section>
    <section className="block"><h2 className="sec">Question of the day</h2><Question q={daily} value={v} onChange={setV} show={v !== undefined} seed={3} /></section>
    {a.weak.length > 0 && <section className="block"><h2 className="sec">Where you lose points</h2><div className="weak">{a.weak.slice(0, 3).map((w) => { const l = SKILL[w.id]; return <Link key={w.id} to={'/lesson/' + w.id}><Scene v={l.cards[0].v} small /><span><b>{l.title}</b><Bar p={w.est} l={w.level} /><Level l={w.level} /></span></Link>; })}</div></section>}
  </>);
}
