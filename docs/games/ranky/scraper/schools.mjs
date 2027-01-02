// Ranky school locations
// Reads each school's public MSHSAA home page once and saves its city and county to data/schools.json,
// so the app can place every school in a zone. Schools already saved are skipped, so after the first
// few runs this only looks up schools that are new to Ranky.
// Run:  node ranky/scraper/schools.mjs
// No packages needed (Node 18+).

import { readFile, writeFile, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const OUT = join(ROOT, 'data', 'schools.json');
const CONFIG = JSON.parse(await readFile(join(ROOT, 'teams.json'), 'utf8'));
const LIMIT = +(process.env.RANKY_SCHOOL_LIMIT || 180);
const MINUTES = +(process.env.RANKY_SCHOOL_MINUTES || 5);
const DELAY_MS = 1500; // one page every 1.5 seconds
const sleep = ms => new Promise(r => setTimeout(r, ms));
const deadline = Date.now() + MINUTES * 60e3;

let saved = {};
try { saved = JSON.parse(await readFile(OUT, 'utf8')); } catch {}
const schools = saved.schools || {};

// every school that appears in any sport
const ids = new Set();
for (const f of await readdir(join(ROOT, 'data'))) {
  if (!/^\d+\.json$/.test(f)) continue;
  try { for (const t of Object.values(JSON.parse(await readFile(join(ROOT, 'data', f), 'utf8')).teams || {})) ids.add(String(t.s)); } catch {}
}
const todo = [...ids].filter(s => !schools[s] || (schools[s].src !== 'mshsaa' && (schools[s].tries || 0) < 3));
console.log(`${ids.size} schools, ${todo.length} still to locate`);

const text = html => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<br\s*\/?>|<\/(p|div|li|tr|td|h\d|span|a)>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'")
  .split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);

function parse(html) {
  const L = text(html);
  const bd = L.findIndex(l => /^Board District/i.test(l));
  let county = null;
  const near = bd > 0 ? L.slice(Math.max(0, bd - 6), bd).reverse() : L;
  for (const l of near) { const m = l.match(/^([A-Z][A-Za-z.' ]+?) (County|City)$/); if (m) { county = m[2] === 'City' ? `${m[1]} City` : m[1]; break; } }
  const cityLine = L.find(l => /, MO \d{5}/.test(l));
  const city = cityLine ? cityLine.replace(/, MO \d{5}.*$/, '').trim() : null;
  const board = bd >= 0 ? (L[bd].match(/#\d+\s*(.*)$/) || [])[1] || null : null;
  return { county, city, board };
}

let n = 0, fails = 0;
for (const s of todo) {
  if (n >= LIMIT || Date.now() > deadline) { console.log('Budget used; the rest wait for the next run.'); break; }
  n++;
  try {
    const res = await fetch(`https://www.mshsaa.org/MySchool/?s=${s}`, { headers: {
      'User-Agent': `Mozilla/5.0 (compatible; RankyBot/1.0; RamPaceCorp; ${CONFIG.contact || 'github.com/ThatBRun/rpcg'})`, 'Accept': 'text/html' }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const info = parse(await res.text());
    schools[s] = info.county ? { ...info, src: 'mshsaa' } : { ...(schools[s] || {}), ...info, county: schools[s]?.county || null, tries: (schools[s]?.tries || 0) + 1 };
    console.log(`  ${s}: ${info.city || '?'} · ${info.county || 'county not found'}`);
  } catch (e) {
    console.warn(`  ! ${s}: ${e.message}`);
    if (++fails >= 8) { console.log('MSHSAA school pages are not answering; trying again next run.'); break; }
    schools[s] = { ...(schools[s] || {}), tries: (schools[s]?.tries || 0) + 1 };
  }
  await sleep(DELAY_MS);
}
async function save() { await writeFile(OUT, JSON.stringify({ updated: new Date().toISOString(), schools })); }
await save();
console.log(`Saved ${Object.values(schools).filter(x => x.county).length} located schools.`);
