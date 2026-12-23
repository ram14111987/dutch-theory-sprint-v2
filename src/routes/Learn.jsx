import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LESSONS, TOPICS } from '../content/v3/lessons.js';
import { analyse } from '../lib/coach.js';
import { useStore } from '../lib/store.js';
import { Level, Scene, Sign } from '../components/ui.jsx';

export default function Learn() {
  const s = useStore(), a = analyse(s), [f, setF] = useState('all');
  const show = (l) => (f === 'all' ? true : f === 'todo' ? !s.lessons[l.id]?.done : f === 'weak' ? ['weak', 'close'].includes(a.skills[l.id].level) : !!l.abroad);
  return (<>
    <header className="top"><h1>Lessons</h1><p>46 short lessons in the 8 topics of the CBR exam. Each one takes about 3 minutes.</p>
      <div className="chips" role="group" aria-label="Show">{[['all', 'All'], ['todo', 'Not done'], ['weak', 'My weak spots'], ['abroad', 'Different abroad']].map(([k, t]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{t}</button>)}</div>
      <nav className="tools"><Link to="/signs">Road signs</Link><Link to="/words">Dutch words</Link><Link to="/numbers">Numbers to know</Link></nav></header>
    {TOPICS.map((t) => { const ls = LESSONS.filter((l) => l.topic === t.id), vis = ls.filter(show), d = ls.filter((l) => s.lessons[l.id]?.done).length; if (!vis.length) return null; return (
      <section className="topic" key={t.id}>
        <div className="topic__h"><Sign c={t.sign} size={44} /><div><h2>{t.name}</h2><p lang="nl">{t.nl}</p></div><span>{d}/{ls.length}</span></div>
        <div className="grid">{vis.map((l) => { const r = s.lessons[l.id]; return (
          <Link className="card" key={l.id} to={'/lesson/' + l.id}><Scene v={l.cards[0].v} small /><b>{l.title}</b><span className="meta">{r?.done ? <span className="tick">Done{r.runs?.length > 1 ? ` ${r.runs.length} times` : ''}</span> : r?.opened ? 'Started' : `${l.cards.length} cards`}{a.skills[l.id].n >= 2 && <Level l={a.skills[l.id].level} />}</span></Link>); })}</div>
        <Link className="btn btn--line" to={'/run/module/' + t.id}>Take the module test</Link>
      </section>); })}
    {!LESSONS.some(show) && <p className="empty">{f === 'weak' ? 'No weak spots yet. Take the weak-spot check on the Today page first.' : 'You have finished every lesson.'}</p>}
  </>);
}
