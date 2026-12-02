# Ranky

Missouri high school scores, schedules and rankings for the RamPaceStore.
Black, orange and yellow. Updates itself every hour.

## What's in here
- `index.html`: the app (works with Add to Home Screen)
- `teams.json`: which schools and sports Ranky checks
- `data/ranky.json`: the scores file the app reads (starts as sample data)
- `scraper/update.mjs` + `scraper/parse.mjs`: the hourly MSHSAA reader
- `.github/workflows/ranky.yml` (repo root): runs the reader every hour on GitHub

## Setup (one time)
1. On github.com, open rpcg → Settings → Actions → General → Workflow permissions → choose "Read and write permissions" → Save.
2. Open the Actions tab → "Ranky hourly update" → Run workflow. When it finishes, the app shows real scores.

## What Ranky reads every hour
- MSHSAA season records for all 15 sports: every team, class, district, record and MSHSAA points
- MSHSAA daily scoreboards (yesterday, today, tomorrow): every game, with times, places and tournament names
- Team schedule pages: full schedules, a few hundred per hour, game-day teams first

## Adding schools and sports
Edit `teams.json`. A school's id is the `s=` number in its MSHSAA address. A sport's id is the `alg=` number
(all 15 MSHSAA scoreboard sports are already listed). With `followOpponents` on, Ranky also adds
every opponent it finds, up to `maxTeamsPerSport`. Each hour it checks up to `maxPagesPerRun` pages, game-day teams first.

## If scores don't show up
Run `node docs/games/ranky/scraper/update.mjs --save-html` on your PC. It saves the raw MSHSAA pages to
`docs/games/ranky/scraper/debug/`. Send one of those files to Claude to fix the reader.
