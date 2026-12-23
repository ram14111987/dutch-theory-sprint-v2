import { useEffect } from 'react';
import { HashRouter, MemoryRouter, NavLink, Outlet, Route, Routes, Link, useLocation } from 'react-router-dom';
import './app.css';
import { connect } from './lib/store.js';
import Today from './routes/Today.jsx';
import Learn from './routes/Learn.jsx';
import Lesson from './routes/Lesson.jsx';
import Practise from './routes/Practise.jsx';
import Run, { Priority } from './routes/Run.jsx';
import Exams, { Exam } from './routes/Exams.jsx';
import Attempt from './routes/Attempt.jsx';
import Progress from './routes/Progress.jsx';
import { Numbers, Signs, Words } from './routes/Reference.jsx';

// The claude.ai page cannot use "#/path" addresses, so that build keeps the route in memory.
const Router = import.meta.env.VITE_MEMORY_ROUTER ? MemoryRouter : HashRouter;
const TABS = [['/', 'Today', 'M4 11 12 4l8 7v9h-5v-6H9v6H4z'], ['/learn', 'Learn', 'M4 5h7v15H4zM13 5h7v15h-7z'], ['/practise', 'Practise', 'M12 3v18M3 12h18M7 7l10 10M17 7 7 17'], ['/exams', 'Exams', 'M5 3h14v18H5zM8 8h8M8 12h8M8 16h5'], ['/progress', 'Progress', 'M4 20V12h4v8zM10 20V4h4v16zM16 20V9h4v11z']];
function Shell() {
  const { pathname } = useLocation(), focus = /^\/(lesson|run|priority|exam)(\/|$)/.test(pathname);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (<div className={focus ? 'app app--focus' : 'app'}><nav className="nav" aria-label="Main"><Link className="brand" to="/">Dutch Theory Sprint</Link>{TABS.map(([to, t, d]) => <NavLink key={to} to={to} end={to === '/'}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>{t}</NavLink>)}</nav><main><Outlet /></main></div>);
}
export default function App() {
  useEffect(() => { connect(); }, []);
  return (<Router><Routes><Route element={<Shell />}>
    <Route index element={<Today />} /><Route path="learn" element={<Learn />} /><Route path="lesson/:id" element={<Lesson />} /><Route path="practise" element={<Practise />} /><Route path="run/:mode/:ref?" element={<Run />} /><Route path="priority" element={<Priority />} /><Route path="exams" element={<Exams />} /><Route path="exam/:ref" element={<Exam />} /><Route path="attempt/:id" element={<Attempt />} /><Route path="progress" element={<Progress />} /><Route path="signs" element={<Signs />} /><Route path="words" element={<Words />} /><Route path="numbers" element={<Numbers />} />
    <Route path="*" element={<p className="empty">This page does not exist. <Link to="/">Go to Today</Link></p>} />
  </Route></Routes></Router>);
}
