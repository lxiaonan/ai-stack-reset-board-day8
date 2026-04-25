# agents.md

## Project Purpose

`ai-stack-reset-board-day8` is a bilingual local-first decision board for teams or solo builders who have accumulated too many AI tools, overlapping subscriptions, and unclear renewal risk. The product helps users inventory tools, map workflow coverage, compare leaner stack scenarios, and export a concrete decision memo.

## File Map

- `index.html`: Vite entry HTML and metadata.
- `vite.config.js`: GitHub Pages-friendly base-path configuration.
- `src/main.jsx`: React mount entry.
- `src/App.jsx`: Main product logic, deterministic recommendation engine, local persistence, export/import, and UI composition.
- `src/styles.css`: Full visual system and layout rules.
- `.github/workflows/deploy.yml`: GitHub Pages build and deployment workflow.
- `README.md`: Bilingual product overview, inspiration sources, implemented scope, and usage notes.
- `docs/BEGINNER-GUIDE.md`: Detailed bilingual beginner guide.
- `docs/screenshot.png`: Required preview screenshot.
- `docs/demo.gif`: Required demo GIF.

## Guardrails

- Do not imply a live external AI recommendation engine. All recommendations in the shipped build must remain deterministic and local.
- Keep the bilingual toggle visible inside the UI.
- Preserve layout stability with many tools, long product names, and long notes.
- If adding new import formats later, make sure export and restore stay honest and reversible.
- Do not remove the same-day inspiration references from the README.

## Next-Step Ideas

- Add CSV import for subscription exports from finance or password-manager reports.
- Add collaborator roles and team ownership views for shared tool stacks.
- Add a “trial cleanup week” mode that tracks whether a tool was actually missed after removal.
- Add richer timeline visualization for annual renewals and budget forecasting.
