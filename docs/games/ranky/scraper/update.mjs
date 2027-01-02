// Ranky hourly updater
// Reads public MSHSAA team schedule pages, builds ranky/data/ranky.json.
// Run:  node ranky/scraper/update.mjs            (normal)
//       node ranky/scraper/update.mjs --save-html (also keeps raw pages in ranky/scraper/debug/)
// No packages needed (Node 18+).

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSchedule, parseSeasonRecords, parseScoreboard, recordsYear, rank } from './parse.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const CONFIG = JSON.parse(await readFile(join(ROOT, 'teams.json'), 'utf8'));
const OUT = join(ROOT, 'data', 'ranky.json');
const SAVE_HTML = process.argv.includes('--save-html');
const DELAY_MS = 1500; // be polite: one page every 1.5 seconds
const BASE = 'https://www.mshsaa.org/MySchool/Schedule.aspx';

const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- fetch ---------- */
const getPage = (s, alg) => getUrl(`${BASE}?s=${s}&alg=${alg}`, `s${s}-alg${alg}`);
const getBoard = (alg, mmddyyyy) => getUrl(`https://www.mshsaa.org/Activities/ScoreboardMap.aspx?alg=${alg}&date=${mmddyyyy}`, `board-alg${alg}-${mmddyyyy}`);
const getRecordsYear = (alg, y) => getUrl(`https://www.mshsaa.org/Activities/SeasonRecords.aspx?alg=${alg}&year=${y}`, `records-alg${alg}-${y}`);
const getRecords = alg => getUrl(`https://www.mshsaa.org/Activities/SeasonRecords.aspx?alg=${alg}`, `records-alg${alg}`);
async function getUrl(url, tag) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': `Mozilla/5.0 (compatible; RankyBot/1.0; RamPaceCorp; ${CONFIG.contact || 'github.com/ThatBRun/rpcg'})`,
          'Accept': 'text/html',
        },
      });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      if (SAVE_HTML) {
        await mkdir(join(HERE, 'debug'), { recursive: true });
        await writeFile(join(HERE, 'debug', `${tag}.html`), html);
      }
      return html;
    } catch (e) {
      console.warn(`  ! ${url} attempt ${attempt}: ${e.message}`);
      await sleep(3000 * attempt);
    }
  }
  return null;
}

/* ---------- main ---------- */
let previous = null;
try { previous = JSON.parse(await readFile(OUT, 'utf8')); } catch {}
if (previous?.sample) previous = null;
if (previous && previous.split) {
  // ranky.json is a small index; each sport lives in data/<alg>.json
  for (const alg of Object.keys(previous.sports || {})) {
    try { previous.sports[alg] = JSON.parse(await readFile(join(ROOT, 'data', `${alg}.json`), 'utf8')); } catch { delete previous.sports[alg]; }
  }
}
const STATE = join(ROOT, 'data', 'state.json');
let state = {};
try { state = JSON.parse(await readFile(STATE, 'utf8')); } catch {}
// state[alg][s] = { checked: ms, none: bool }

const NOW = Date.now(), HOUR = 3600e3, DAY = 24 * HOUR;
const BUDGET = CONFIG.maxPagesPerRun || 550;   // ~15 minutes at 1.5s per page
const MAX_TEAMS = CONFIG.maxTeamsPerSport || 150;
const near = d => { const t = new Date(d + 'T12:00:00').getTime(); return t > NOW - 2 * DAY && t < NOW + 1 * DAY; };

const lastSeasons = {};
// 0) every team in every sport, with class, district, record and MSHSAA points (one page per sport)
const records = {};
for (const [alg, sportName] of Object.entries(CONFIG.sports)) {
  const html = await getRecords(alg);
  await sleep(DELAY_MS);
  const rows = html ? parseSeasonRecords(html) : [];
  if (rows.length) records[alg] = rows;
  console.log(`[${sportName}] ${rows.length} teams on MSHSAA season records`);
  // last season's margin per game for every school, refreshed weekly (helps early-season rankings)
  const year = html ? recordsYear(html) : null;
  const had = previous?.sports?.[alg]?.lastSeason;
  if (year && (!had || had.year !== year - 1 || Date.now() - (had.at || 0) > 7 * 864e5)) {
    const lh = await getRecordsYear(alg, year - 1);
    await sleep(DELAY_MS);
    const lr = lh ? parseSeasonRecords(lh) : [];
    const mov = {};
    for (const r of lr) {
      const gp = (r.w || 0) + (r.l || 0) + (r.t || 0);
      const m = r.mov != null ? r.mov : (gp && r.pf != null && r.pa != null ? (r.pf - r.pa) / gp : null);
      if (m != null && gp >= 3) mov[r.s] = Math.round(m * 100) / 100;
    }
    if (Object.keys(mov).length) lastSeasons[alg] = { year: year - 1, at: Date.now(), mov };
    console.log(`  last season (${year - 1}): ${Object.keys(mov).length} schools`);
  }
}

// 0b) daily scoreboards: yesterday, today, tomorrow (Missouri time) - every game, with tournament names, times and places
const ctDay = off => new Date(Date.now() + off * 864e5).toLocaleDateString('en-CA', { timeZone: 'America/Chicago' }); // YYYY-MM-DD
const boards = {};
for (const [alg, sportName] of Object.entries(CONFIG.sports)) {
  for (const off of [-1, 0, 1]) {
    const iso = ctDay(off), [y, m, d] = iso.split('-');
    const html = await getBoard(alg, `${m}${d}${y}`);
    await sleep(DELAY_MS);
    const games = html ? parseScoreboard(html, iso) : [];
    (boards[alg] ||= []).push(...games);
  }
  console.log(`[${sportName}] ${boards[alg].length} scoreboard games`);
}

// 1) build the candidate list for every sport: config schools + known teams + their opponents
const plan = [];
for (const [alg, sportName] of Object.entries(CONFIG.sports)) {
  state[alg] ||= {};
  const prevTeams = previous?.sports?.[alg]?.teams || {};
  const ids = new Set(CONFIG.schools.map(x => +x.s));
  for (const r of records[alg] || []) ids.add(r.s);
  for (const t of Object.values(prevTeams)) {
    ids.add(+t.s);
    if (CONFIG.followOpponents) for (const g of t.games) if (g.oppS) ids.add(+g.oppS);
  }
  const limit = records[alg] ? Infinity : MAX_TEAMS;
  for (const s of [...ids].slice(0, limit)) {
    const st = state[alg][s] || {};
    const t = prevTeams[s];
    let pri;
    if (st.none) pri = NOW - st.checked > 7 * DAY ? 1 : -1;            // school doesn't play it: re-check weekly
    else if (!st.checked) pri = 5;                                      // never checked
    else if (t && t.games.some(g => near(g.date) && g.us == null)) pri = 4 + (NOW - st.checked) / DAY; // game day, score not in yet
    else if (t && t.games.some(g => g.date >= new Date(NOW).toISOString().slice(0, 10))) pri = 2 + (NOW - st.checked) / (6 * HOUR); // in season
    else pri = NOW - st.checked > 3 * DAY ? 1 : -1;                     // season over: every 3 days
    if (pri > 0) plan.push({ alg, s, pri });
  }
}
plan.sort((a, b) => b.pri - a.pri);
const todo = plan.slice(0, BUDGET);
console.log(`${plan.length} pages due, checking ${todo.length} this run`);

// 2) fetch
const fresh = {}; let pages = 0, failures = 0;
const DEADLINE = Date.now() + (CONFIG.maxMinutes || 18) * 60e3; // leave time for logos and saving
for (const { alg, s } of todo) {
  if (Date.now() > DEADLINE) { console.log('Time budget used; the rest wait for the next run.'); break; }
  const html = await getPage(s, alg); pages++;
  await sleep(DELAY_MS);
  if (!html) { failures++; continue; }
  const p = parseSchedule(html, s);
  if (!p.games.length && !p.cls) { state[alg][s] = { checked: NOW, none: true }; continue; }
  state[alg][s] = { checked: NOW };
  const cfg = CONFIG.schools.find(x => +x.s === s);
  (fresh[alg] ||= {})[s] = { s, name: p.name || cfg?.name || `School ${s}`, cls: p.cls, dist: p.dist, year: p.year, games: p.games };
  console.log(`  + [${CONFIG.sports[alg]}] ${fresh[alg][s].name}: ${p.games.length} games`);
}

// 3) merge with last run's data and re-rank
const data = { updated: previous?.updated || new Date().toISOString(), sample: false, source: 'mshsaa.org public schedules and season records', order: (CONFIG.order || Object.keys(CONFIG.sports)).filter(k => CONFIG.sports[k]), sports: {} };
for (const [alg, sportName] of Object.entries(CONFIG.sports)) {
  const teams = { ...(previous?.sports?.[alg]?.teams || {}) };
  for (const s of Object.keys(teams)) if (state[alg]?.[s]?.none && !(records[alg] || []).some(r => r.s === +s)) delete teams[s];
  Object.assign(teams, fresh[alg] || {});
  const recs = records[alg] || previous?.sports?.[alg]?.records || [];
  for (const r of recs) {
    const t = teams[r.s] ||= { s: r.s, name: r.name, cls: r.cls, dist: r.dist, year: null, games: [] };
    t.name = r.name || t.name; t.cls = r.cls ?? t.cls; t.dist = r.dist ?? t.dist; if (r.logo) t.logo = r.logo;
  }
  if (!Object.keys(teams).length) continue;
  // rankings: Ranky Power Rating from every game; MSHSAA's own record and points ride along when it has them
  const byRec = Object.fromEntries(recs.map(r => [r.s, r]));
  const lastSeason = lastSeasons[alg] || previous?.sports?.[alg]?.lastSeason || null;
  const rankings = rank(teams, { last: lastSeason?.mov || {} }).map(x => {
    const r = byRec[x.s];
    return r && r.pts != null ? { ...x, mshsaa: r.pts } : x;
  });
  // scoreboard: keep 10 days, newest wins; fill in school ids by name
  const byName = Object.fromEntries(Object.values(teams).map(t => [t.name.toLowerCase(), t.s]));
  const key = g => `${g.date}|${[g.away.name, g.home.name].sort().join('|')}`;
  const board = new Map((previous?.sports?.[alg]?.scoreboard || []).filter(g => !/'>|<small/i.test(g.away.name + g.home.name)).map(g => [key(g), g]));
  for (const g of boards[alg] || []) {
    for (const side of [g.away, g.home]) if (!side.s) side.s = byName[side.name.toLowerCase()] || null;
    board.set(key(g), g);
  }
  const cutoff = ctDay(-10);
  const scoreboard = [...board.values()].filter(g => g.date >= cutoff).sort((a, b) => a.date.localeCompare(b.date));
  data.sports[alg] = { name: sportName, teams, records: recs, rankings, scoreboard, ...(lastSeason ? { lastSeason } : {}) };
}

await mkdir(dirname(OUT), { recursive: true });
await writeFile(STATE, JSON.stringify(state));
console.log(`\n${pages} pages, ${failures} failed`);

// school locations for zones (city + county from each school's MSHSAA page, only ones not saved yet)
try { await import('./schools.mjs'); } catch (e) { console.warn('School locations skipped:', e.message); }

if (!Object.keys(data.sports).length) {
  console.error('Nothing parsed yet. Run with --save-html and check ranky/scraper/debug/.');
  process.exit(failures === pages && pages ? 1 : 0);
}
if (previous && JSON.stringify(previous.sports) === JSON.stringify(data.sports)) {
  console.log('No score or schedule changes; ranky.json left as is.');
  process.exit(0);
}
data.updated = new Date().toISOString();
// one small index for the app, plus one file per sport so phones only download the sport they open
const index = { updated: data.updated, sample: false, split: true, source: data.source, order: data.order.filter(k => data.sports[k]), sports: {} };
for (const [alg, sp] of Object.entries(data.sports)) {
  index.sports[alg] = { name: sp.name, teams: Object.keys(sp.teams).length };
  const changed = JSON.stringify(previous?.sports?.[alg]) !== JSON.stringify(sp);
  if (changed || !previous?.split) await writeFile(join(ROOT, 'data', `${alg}.json`), JSON.stringify(sp));
}
await writeFile(OUT, JSON.stringify(index));
console.log(`Wrote ${OUT} and ${Object.keys(data.sports).length} sport files`);
