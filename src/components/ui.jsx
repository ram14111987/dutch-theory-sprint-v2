import { useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { draw } from '../visuals/draw.js';
import { signSvg } from '../visuals/signs.js';

export function Scene({ v, small, tap, chosen, answer, onTap, order }) {
  const ref = useRef(null), html = useMemo(() => ({ __html: draw(v) }), [v]);
  useEffect(() => {
    if (!tap) return;
    ref.current.querySelectorAll('[data-v]').forEach((g) => {
      const i = Number(g.dataset.v);
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', 'Road user ' + i);
      g.classList.toggle('on', chosen === i || !!order?.includes(i)); g.classList.toggle('good', answer === i);
    });
    ref.current.querySelectorAll('[data-b]').forEach((b) => { const k = order ? order.indexOf(Number(b.dataset.b)) : -1; b.style.display = k < 0 ? 'none' : ''; b.querySelector('text').textContent = k + 1; });
  });
  const hit = (e) => { if (!tap || !onTap) return; const g = e.target.closest?.('[data-v]'); if (g) onTap(Number(g.dataset.v)); };
  return <div ref={ref} className={'pic' + (small ? ' pic--s' : '') + (tap ? ' pic--tap' : '')} onClick={hit} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(e); } }} dangerouslySetInnerHTML={html} />;
}
export const Sign = ({ c, size = 40 }) => <span className="signIcon" dangerouslySetInnerHTML={{ __html: signSvg(c, size) }} />;
export const Arrow = () => <svg className="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h16M13 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3.4" /></svg>;
export const Back = ({ to, children }) => <Link className="back" to={to}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H5M11 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="3" /></svg>{children}</Link>;
const WORD = { new: 'Not tested', weak: 'Weak', close: 'Almost', strong: 'Strong' };
export const Level = ({ l }) => <span className={'lv lv--' + l}>{WORD[l]}</span>;
export const Bar = ({ p, l, mark }) => <span className="bar" aria-hidden="true"><i className={l ? 'b-' + l : ''} style={{ width: Math.round(p * 100) + '%' }} />{mark && <b style={{ left: mark * 100 + '%' }} />}</span>;
