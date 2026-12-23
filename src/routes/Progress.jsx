import { useState } from 'react';
import { Link } from 'react-router-dom';
import { LESSONS, TOPICS } from '../content/v3/lessons.js';
import { EXAM } from '../lib/bank.js';
import { analyse, examsOf, KIND, mmss, when } from '../lib/coach.js';
import { actions, saveStatus, useStore } from '../lib/store.js';
import { Arrow, Bar, Level } from '../components/ui.jsx';
import { ScoreChart } from './Exams.jsx';

export default function Progress() {
  const s = useStore(), a = analyse(s), exams = examsOf(s), [open, setOpen] = useState(''), [f, setF] = useState('all'), [max, setMax] = useState(15), [code, setCode] = useState(''), [msg, setMsg] = useState(''), [sure, setSure] = useState(false);
  const log = s.attempts.slice().reverse().filter((x) => f === 'all' || (f === 'exam' ? x.kind === 'exam' : f === 'module' ? x.kind === 'module' : f === 'lesson' ? x.kind === 'lesson' : !['exam', 'module', 'lesson'].includes(x.kind))), st = saveStatus();
  const copy = async () => { const c = actions.exportCode(); try { await navigator.clipboard.writeText(c); setMsg('Copied. Keep it somewhere safe, for example in a note.'); } catch { setCode(c); setMsg('Copy the text in the box below.'); } };
  return (<>
    <header className="top"><h1>Progress</h1><p>{a.total ? `So far: ${a.total} answers. Lessons finished: ${LESSONS.filter((l) => s.lessons[l.id]?.done).length} of ${LESSONS.length}. Mock exams: ${exams.length}.` : 'Every lesson, test and exam you do is saved here.'}</p></header>
    <section className="ready"><p className="big">{a.score ?? '–'}<small>/50</small></p><div><b>{a.score === null ? 'Not enough answers for an estimate' : a.score >= EXAM.pass ? 'You would probably pass today' : `About ${EXAM.pass - a.score} points short of a pass`}</b><p>{a.score === null ? 'The estimate appears after 40 answers across all 8 topics.' : 'An estimate from your latest answers. Most practice questions are easier than the real exam, so it can be too high. Exam 5 is the better test.'}</p><Bar p={(a.score || 0) / 50} l={a.score === null ? '' : a.score >= 44 ? 'strong' : a.score >= 38 ? 'close' : 'weak'} mark={0.88} /></div></section>
    {exams.length > 0 && <section className="block"><h2 className="sec">Mock exams</h2><ScoreChart list={exams.slice(-12)} /></section>}
    <section className="block"><h2 className="sec">Topics</h2><p className="sub">Tap a topic to see its lessons.</p><div className="tops">{TOPICS.map((t) => { const x = a.topics[t.id]; return (<div key={t.id}><button type="button" aria-expanded={open === t.id} onClick={() => setOpen(open === t.id ? '' : t.id)}><span className="nm">{t.name}</span><Bar p={x.n ? x.est : 0} l={x.level} /><span className="tr">{x.trend === null || Math.abs(x.trend) < 3 ? '' : x.trend > 0 ? `improving, +${x.trend}%` : `slipping, −${-x.trend}%`}</span><Level l={x.level} /></button>
      {open === t.id && <ul>{LESSONS.filter((l) => l.topic === t.id).map((l) => { const r = s.lessons[l.id], k = a.skills[l.id], last = r?.runs?.at(-1); return <li key={l.id}><Link to={'/lesson/' + l.id}><span><b>{l.title}</b><small>{r?.done ? `Taken ${r.runs.length} time${r.runs.length > 1 ? 's' : ''}, last ${when(last.at)}, check ${last.c}/${last.n}` : r?.opened ? 'Opened, not finished' : 'Not taken yet'}</small></span><Level l={k.level} /></Link></li>; })}</ul>}</div>); })}</div></section>
    <section className="block"><h2 className="sec">Everything you did</h2><div className="chips" role="group" aria-label="Filter">{[['all', 'All'], ['lesson', 'Lessons'], ['module', 'Module tests'], ['exam', 'Exams'], ['other', 'Practice']].map(([k, t]) => <button type="button" key={k} aria-pressed={f === k} onClick={() => { setF(k); setMax(15); }}>{t}</button>)}</div>
      {log.length ? <ul className="list">{log.slice(0, max).map((x) => <li key={x.id}><Link to={'/attempt/' + x.id}><span><b>{x.kind === 'exam' ? x.title : KIND[x.kind] + (['lesson', 'module', 'old'].includes(x.kind) ? ': ' + x.title : '')}</b><small>{when(x.at)}{x.sec ? `, ${mmss(x.sec)}` : ''}</small></span><span className="sc">{x.c}/{x.n}</span><Arrow /></Link></li>)}</ul> : <p className="empty">Nothing here yet.</p>}
      {log.length > max && <button type="button" className="btn btn--line" onClick={() => setMax(max + 30)}>Show more</button>}</section>
    <section className="block set"><h2 className="sec">Settings</h2>
      <label>Exam date<input id="exam-date" type="date" value={s.examDate} onChange={(e) => actions.examDate(e.target.value)} /></label>
      <p className="sub">{st.cloud === 'on' || st.cloud === 'saving' ? 'Your progress is saved to your Claude account and on this device.' : st.saved ? 'Your progress is saved in this browser on this device. Use a progress code to back it up or move it to another device.' : 'This browser does not allow saving. Copy a progress code before you close the page.'}</p>
      <div className="row"><button type="button" className="btn btn--line" onClick={copy}>Copy progress code</button></div>
      <label>Paste a progress code<textarea id="progress-code" rows="3" value={code} onChange={(e) => setCode(e.target.value)} /></label>
      <div className="row"><button type="button" className="btn btn--line" disabled={!code.trim()} onClick={() => setMsg(actions.importCode(code) ? 'Progress added.' : 'That code is not complete. Copy the whole code and try again.')}>Add this progress</button></div>
      {msg && <p role="status" className="note">{msg}</p>}
      {sure ? <div className="row"><button type="button" className="btn btn--red" onClick={() => { actions.reset(); setSure(false); setMsg('All progress is deleted.'); }}>Yes, delete everything</button><button type="button" className="btn btn--line" onClick={() => setSure(false)}>Keep it</button></div> : <button type="button" className="link" onClick={() => setSure(true)}>Delete all progress</button>}
    </section>
  </>);
}
