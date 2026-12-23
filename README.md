# Dutch Theory Sprint v3

A visual study app in English for the Dutch (CBR) car theory exam, category B. React 19 + Vite, no backend needed.

## What is in it

- **46 lessons, 174 cards** in the 8 topics of the CBR exam plan. Every card has a drawing. Lessons include notes for people who learned to drive abroad.
- **414 questions, all with a picture**: 220 new, 90 kept from v1 after a rules check, and one per road sign. Types: single choice, yes/no, several answers, number, put in order, and tap in the picture.
- **8 module tests**, 5 fixed **mock exams** (50 questions, 30 minutes, 44 to pass; exam 5 follows the style of the public CBR samples) and an endless **smart exam** that leans towards weak lessons. The 250 mock exam questions never appear in practice before that exam was taken.
- **Priority trainer** with endless generated junctions, a **sign trainer**, a sign library, a Dutch word list and a page with numbers to know.
- **Progress**: every lesson, test and exam attempt is stored with score, time, topic scores and each answer. The app shows weak areas, trends, an exam estimate and a daily plan.

The questions are original. The public CBR samples were used only to learn the question types; no CBR text or picture is copied.

## Run

```bash
npm install
npm run dev              # local development
npm test                 # content and rules tests
npm run lint
npm run build            # Cloudflare build
npm run build:artifact   # static build for a claude.ai artifact, in dist-artifact/
```

## Structure

| Path | What |
| --- | --- |
| `src/content/v3/lessons.js` | Topics and lessons |
| `src/content/v3/questions.js` | New questions. Priority answers come from the rules engine |
| `src/content/v3/reviewed.js` | Questions kept from v1, same ids |
| `src/visuals/` | SVG drawings: signs, junctions, roads, roundabouts, driver's view, illustrations. `scenes.js` also has the priority rules engine |
| `src/lib/bank.js` | Question bank and mock exam dealing |
| `src/lib/coach.js` | Weak areas, trends, estimate, question picking |
| `src/lib/store.js` | Progress store |

## Progress storage

- `localStorage`, key `dts.v2.progress`. Progress from v1 (`dts.v1.progress`) is imported once.
- As a claude.ai artifact it is also saved to a private per-person document in the artifact database.
- The last 400 attempts are kept. A progress code moves everything to another device.

## Sources

Rules were checked against RVV 1990 (wetten.overheid.nl), Rijksoverheid, RDW and ANWB in December 2026. Rules change: check again when you edit content. See `docs/content-audit-v3.md`.
