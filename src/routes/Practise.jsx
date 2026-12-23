import { Link } from 'react-router-dom';
import { TOPICS } from '../content/v3/lessons.js';
import { analyse, due, mistakes } from '../lib/coach.js';
import { useStore } from '../lib/store.js';
import { Arrow, Bar, Level, Scene, Sign } from '../components/ui.jsx';

const PRI = { J: { me: 'SW', gw: '', o: ['NS car red', 'EW bike'] } }, SGN = { S: ['B6', 'F5', 'J21'] };
export default function Practise() {
  const s = useStore(), a = analyse(s), m = mistakes(s).length, d = due(s).length;
  return (<>
    <header className="top"><h1>Practise</h1><p>You see the answer and the reason after every question.</p></header>
    <section className="duo">
      <Link to="/priority"><Scene v={PRI} small /><span><b>Priority trainer</b><small>Endless junctions. Who goes first?</small></span></Link>
      <Link to="/run/signs"><Scene v={SGN} small /><span><b>Sign trainer</b><small>15 signs, the ones you know least first</small></span></Link>
    </section>
    <ul className="list">
      <li><Link to={m ? '/run/mistakes' : '/practise'} aria-disabled={!m}><span><b>Fix my mistakes</b><small>{m ? `${m} open. A question leaves after two correct answers in a row` : 'Nothing open. Missed questions appear here'}</small></span><Arrow /></Link></li>
      <li><Link to={a.weak.length ? '/run/weak' : '/run/checkup'}><span><b>{a.weak.length ? 'Train weak spots' : 'Find my weak spots'}</b><small>{a.weak.length ? 'Questions from your lowest lessons' : '24 questions, 3 from each topic'}</small></span><Arrow /></Link></li>
      {d > 0 && <li><Link to="/run/review"><span><b>Repeat before you forget</b><small>{d} question{d > 1 ? 's' : ''} due today</small></span><Arrow /></Link></li>}
      <li><Link to="/run/quick"><span><b>Quick 10</b><small>Ten mixed questions</small></span><Arrow /></Link></li>
    </ul>
    <section className="block"><h2 className="sec">Module tests</h2><p className="sub">12 questions per topic. 10 correct is a good sign.</p>
      <div className="mods">{TOPICS.map((t) => { const as = s.attempts.filter((x) => x.kind === 'module' && x.ref === t.id), best = as.length ? Math.max(...as.map((x) => x.c / x.n)) : 0; return (
        <Link key={t.id} to={'/run/module/' + t.id}><Sign c={t.sign} size={48} /><span><b>{t.name}</b><Bar p={best} l={as.length ? (best >= 0.83 ? 'strong' : best >= 0.65 ? 'close' : 'weak') : ''} /><small>{as.length ? `Taken ${as.length} time${as.length > 1 ? 's' : ''}. Best ${Math.round(best * 100)}%, last ${Math.round((as.at(-1).c / as.at(-1).n) * 100)}%` : 'Not taken yet'}</small></span><Level l={a.topics[t.id].level} /></Link>); })}</div></section>
  </>);
}
