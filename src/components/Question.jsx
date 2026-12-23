import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { rng, shuffle, SKILL } from '../lib/bank.js';
import { grade } from '../lib/coach.js';
import { Scene } from './ui.jsx';

const isNum = (a) => /^\d/.test(a);
// value: index | [indexes] | "number" ; show = reveal the right answer
export default function Question({ q, value, onChange, show, seed = 1, quiet }) {
  const idx = useMemo(() => { const a = (q.a || []).map((_, i) => i); if (q.yn || q.fix) return a; if (a.every((i) => isNum(q.a[i])) && q.k === 'one') return a.sort((x, y) => parseFloat(q.a[x].replace(',', '')) - parseFloat(q.a[y].replace(',', ''))); return shuffle(a, rng(seed)); }, [q, seed]);
  const [play, setPlay] = useState(0), clip = !!q.v.P?.cl;
  const ok = show && grade(q, value), list = Array.isArray(value) ? value : [];
  const cls = (i) => {
    const on = q.k === 'one' ? value === i : list.includes(i);
    if (!show) return on ? 'ans on' : 'ans';
    if (q.k === 'order') return 'ans ' + (list.indexOf(i) === q.ord.indexOf(i) ? 'good' : 'bad');
    return 'ans ' + (q.ok.includes(i) ? 'good' : on ? 'bad' : 'dim');
  };
  const click = (i) => { if (show) return; if (q.k === 'one') onChange(i); else onChange(list.includes(i) ? list.filter((x) => x !== i) : [...list, i]); };
  return (
    <div className="q">
      <div><Scene key={play} v={q.v} order={q.pic ? (show ? q.ord : list) : undefined} tap={q.k === 'tap' || !!q.pic} chosen={q.k === 'tap' ? value : undefined} answer={show && q.k === 'tap' ? q.n : undefined} onTap={show ? undefined : q.pic ? click : onChange} />{clip && <button type="button" className="replay" onClick={() => setPlay(play + 1)}>Play again</button>}</div>
      <div className="q__side">
        <h2>{q.t}</h2>
        {q.k === 'num' && <label className="num"><input id="number-answer" inputMode="decimal" autoComplete="off" value={value ?? ''} disabled={show} onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ''))} aria-label="Your answer" /><span>{q.unit}</span></label>}
        {q.k === 'tap' && !show && <p className="hint">{value === undefined ? 'Tap a road user in the picture.' : 'Selected. Tap another one to change.'}</p>}
        {q.pic && !show && <p className="hint">{list.length === 0 ? 'Tap who goes first.' : list.length < q.ord.length ? 'Now tap who goes next. Tap again to undo.' : 'Done. Tap a road user to change the order.'}</p>}
        {q.a && !q.pic && <div className={q.yn ? 'answers answers--yn' : 'answers'}>{idx.map((i) => (
          <button key={i} type="button" className={cls(i)} aria-pressed={q.k === 'one' ? value === i : list.includes(i)} disabled={show} onClick={() => click(i)}>
            {q.k === 'order' && <i className="ord">{show ? q.ord.indexOf(i) + 1 : list.includes(i) ? list.indexOf(i) + 1 : ''}</i>}
            {q.k === 'multi' && <i className="box" />}<span>{q.a[i]}</span>
          </button>))}</div>}
        {show && <div className={'why ' + (ok ? 'why--ok' : 'why--no')} role="status"><strong>{ok ? 'Correct' : q.k === 'num' ? `The answer is ${q.n} ${q.unit}` : 'Not correct'}</strong>{q.pic && <p>{q.ord.map((i) => q.a[i]).join(', then ')}.</p>}<p>{q.why}</p>{!quiet && !ok && SKILL[q.sk] && <Link to={'/lesson/' + q.sk}>Read the lesson: {SKILL[q.sk].title}</Link>}</div>}
      </div>
    </div>);
}
