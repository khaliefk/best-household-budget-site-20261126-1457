# The Monthly Pot — Household Budget

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/khaliefk/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/khaliefk/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A household budget site for the Harper family, November 2026. One screen
for the whole month: what came in, what went out, and what is left before
December. Built for the make.fun bounty
[best-household-budget-site-20261126-1457](https://make.fun/bounty/best-household-budget-site-20261126-1457).

## What it does

- **Overview** — income, spending, money left, savings targets at a glance;
  spending by week, spending by group, budget warnings, latest transactions,
  and three things worth knowing.
- **Money in & out** — every pound in and out, newest first. Add income or
  spending through the form; delete a mistake with the ×.
- **Plans** — a monthly plan per group with a progress bar and a status
  (on track, nearly there, over). Change any plan number and the bar moves.
- **Targets** — four savings targets with progress and a form to add money
  to each one out of the month's leftover.
- **Month in review** — the month in numbers: planned vs spent per group
  and four concrete things to do next month.

Everything is stored in the browser (localStorage), so the family's figures
stay on their own device. The site is plain static files under `app/` — no
build step, no network request, no framework. Charts are drawn on canvas.
The section you last opened is remembered, so a reload takes you back
there.

## Layout

```
app/
  index.html   shell: sidebar, five section skeletons; JS fills the numbers
  style.css    the whole look: slate sidebar, pale content, teal accent
  data.js      opening figures for November 2026 (paydays, spending, plans, targets)
  charts.js    canvas bar and ring charts, drawn from numbers
  app.js       state, sidebar panels, and the five section fillers
main.ts        hand-in script: copies app/ + screenshots/ to /output, writes dossier.json
vendor/
  makefun-frontend.ts   kit library, unchanged
screenshots/  renders of the site itself
```

## Run it

Serve `app/` with any static server, for example:

```
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 — desktop or phone size. The build check:

```
node cli/makefun.mjs check --kit <kit> --repo .
```

## License

MIT — see [LICENSE](LICENSE).
