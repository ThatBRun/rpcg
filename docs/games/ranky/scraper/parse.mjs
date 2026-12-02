// Ranky: turns an MSHSAA schedule page into games.
/* ---------- parse ---------- */
const decode = t => t
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&#039;|&apos;/g, "'")
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n));

// Turn HTML into lines of text, keeping links to other schools as [[S:123|Name]]
export function toLines(html) {
  let h = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  h = h.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href, inner) => {
    const id = decode(href).match(/[?&]s=(\d+)/i);
    const text = decode(inner.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (id && text) return `\n[[S:${id[1]}|${text}]]\n`;
    return ` ${inner} `;
  });
  h = h.replace(/<(br|\/?(div|p|tr|td|th|li|ul|table|tbody|thead|h\d|section|span))\b[^>]*>/gi, '\n');
  h = h.replace(/<[^>]+>/g, ' ');
  return decode(h).split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
}

export function parseTitle(html) {
  const m = html.match(/<title>([\s\S]*?)<\/title>/i);
  const t = m ? decode(m[1]).replace(/\s+/g, ' ').trim() : '';
  // e.g. "2026-2027 Jackson High School Football Class 5 District 1"
  const out = { title: t, year: null, name: null, cls: null, dist: null };
  const y = t.match(/(\d{4})-(\d{4})/); if (y) out.year = `${y[1]}-${y[2]}`;
  const cd = t.match(/Class\s+([\w-]+)\s+District\s+(\d+)/i);
  if (cd) { out.cls = cd[1]; out.dist = +cd[2]; }
  const n = t.replace(/^\d{4}-\d{4}\s*/, '').match(/^(.*?)\s+(High School|Junior High|Middle School)\b/i);
  if (n) out.name = n[1].trim();
  return out;
}

const DATE = /^(\d{1,2})\/(\d{1,2})(?:\s*-\s*(?:\d{1,2}\/)?\d{1,2})?$/;
const DATE_INLINE = /^(\d{1,2})\/(\d{1,2})(?:-\d{1,2})?\s+(.+)$/;
const OUTCOME = /^(Win|Loss|Tie|W|L|T)$/i;
const SCORE = /^(\d{1,3})\s*-\s*(\d{1,3})$/;
const TIME = /^(\d{1,2}:\d{2}\s*[AP]M|TBD|TBA)$/i;

function isoDate(mo, dy, schoolYear) {
  const [y1, y2] = (schoolYear || '').split('-').map(Number);
  const now = new Date();
  const start = y1 || (now.getMonth() >= 6 ? now.getFullYear() : now.getFullYear() - 1);
  const yr = mo >= 7 ? start : (y2 || start + 1);
  return `${yr}-${String(mo).padStart(2, '0')}-${String(dy).padStart(2, '0')}`;
}

export function parseSchedule(html, selfId) {
  const head = parseTitle(html);
  const t = html.match(/<title>([\s\S]*?)<\/title>/i);
  const tt = t ? decode(t[1]).replace(/\s+/g, ' ').trim() : '';
  const nm = tt.replace(/^MSHSAA\s+/i, '').match(/^(.*?)\s+(High School|Junior High|Middle School|Academy)\b/i);
  if (nm) head.name = nm[1].trim();
  const k = html.search(/<table[^>]*class="[^"]*\bschedule\b/i);
  if (k < 0) return { ...head, games: legacyParse(html, selfId, head) };
  const tbl = html.slice(k, html.indexOf('</table>', k));
  const rows = [...tbl.matchAll(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi)];
  const txt = h => decode(String(h || '').replace(/<[^>]+>/g, ' ')).replace(/[⤵⤷]/g, ' ').replace(/\s+/g, ' ').trim();
  const cell = (body, name) => { const m = body.match(new RegExp(`<td[^>]*(?:id="[^"]*${name}"|class="[^"]*${name}[^"]*")[^>]*>([\\s\\S]*?)<\\/td>`, 'i')); return m ? m[1] : null; };
  const levels = rows.map(r => (r[1].match(/data-level="(\d+)"/) || [])[1]).filter(Boolean);
  const varsity = levels.includes('1') ? '1' : levels[0];
  const games = []; let event = null;
  for (const [, attrs, body] of rows) {
    const lvl = (attrs.match(/data-level="(\d+)"/) || [])[1];
    if (lvl && lvl !== varsity) continue;
    const cls = (attrs.match(/class="([^"]*)"/) || [])[1] || '';
    const dateTxt = txt(cell(body, 'gamedate'));
    const dm = dateTxt.match(/(\d{1,2})\/(\d{1,2})/);
    const oppRaw = cell(body, 'tdOpponent') || '';
    const oppTxt = txt(oppRaw).replace(/\(\d+-\d+(-\d+)?\)\s*$/, '').trim();
    if (/\btournament\b/.test(cls) && !/tournamentGame/.test(cls)) {
      event = oppTxt.replace(/\s+\d{1,2}:\d{2}\s*[ap]m\s*$/i, '').trim() || null;
      // a tournament header with no games listed under it is still worth showing
      if (dm) games.push({ date: isoDate(+dm[1], +dm[2], head.year), opp: null, oppS: null, ha: null, time: null, result: null, us: null, them: null, event, _hdr: true });
      continue;
    }
    if (!/tournamentGame/.test(cls)) event = null;
    if (!dm) continue;
    const link = decode(oppRaw).match(/href="[^"]*[?&]s=(\d+)[^"]*"[^>]*>([\s\S]*?)<\/a>/i);
    let opp = link ? txt(link[2]) : oppTxt.replace(/^(at|vs\.?|@)\s+/i, '');
    const ha = /^\s*(at|@)\s/i.test(oppTxt) ? 'A' : /tournamentGame/.test(cls) ? null : /\bhome\b/.test(cls) ? 'H' : /\baway\b/.test(cls) ? 'A' : null;
    const outcome = txt(cell(body, 'tdOutcome')).match(/^(W|L|T)/i);
    const st = txt(cell(body, 'tdScoreTime'));
    const sc = st.match(/^(\d{1,3})\s*-\s*(\d{1,3})/);
    const time = !sc && st ? st : null;
    const g = { date: isoDate(+dm[1], +dm[2], head.year), opp: opp || null, oppS: link ? +link[1] : null, ha, time, result: outcome ? outcome[1].toUpperCase() : null, us: sc ? +sc[1] : null, them: sc ? +sc[2] : null, event };
    if (!g.opp) continue;
    if (g.us != null && !g.result) g.result = g.us > g.them ? 'W' : g.us < g.them ? 'L' : 'T';
    games.push(g);
  }
  // drop tournament headers that got real games under them
  const out = games.filter(g => !g._hdr || !games.some(x => !x._hdr && x.event === g.event));
  out.forEach(g => delete g._hdr);
  for (const g of out) if (g.event && !g.opp) { g.opp = null; }
  return { ...head, games: out.filter(g => g.opp || g.event) };
}

// fallback for pages without the schedule table
function legacyParse(html, selfId, head) {
  const lines = toLines(html);
  const games = [];
  let cur = null;
  const push = () => { if (cur && (cur.opp || cur.event)) games.push(cur); cur = null; };

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    let dm = line.match(DATE), rest = null;
    if (!dm) { const di = line.match(DATE_INLINE); if (di && +di[1] <= 12) { dm = di; rest = di[3]; } }
    if (dm && +dm[1] >= 1 && +dm[1] <= 12 && +dm[2] >= 1 && +dm[2] <= 31) {
      push();
      cur = { date: isoDate(+dm[1], +dm[2], head.year), opp: null, oppS: null, ha: null, time: null, result: null, us: null, them: null, event: null };
      if (rest) line = rest; else continue;
    }
    if (!cur) continue;

    const link = line.match(/^\[\[S:(\d+)\|(.+)\]\]$/);
    if (link) {
      if (+link[1] === +selfId) continue;
      if (!cur.opp) { cur.opp = link[2].replace(/^(@|vs\.?|at)\s+/i, ''); cur.oppS = +link[1]; if (/^(@|at)\s/i.test(link[2])) cur.ha = 'A'; }
      continue;
    }
    if (/^(@|at)$/i.test(line)) { cur.ha = 'A'; continue; }
    if (/^(vs\.?)$/i.test(line)) { cur.ha = cur.ha || 'H'; continue; }
    if (/^(Home)$/i.test(line)) { cur.ha = cur.ha || 'H'; continue; }
    if (/^(Away)$/i.test(line)) { cur.ha = cur.ha || 'A'; continue; }
    if (TIME.test(line)) { cur.time = cur.time || line.toUpperCase(); continue; }
    if (OUTCOME.test(line)) { cur.result = cur.result || line[0].toUpperCase(); continue; }
    const sc = line.match(SCORE);
    if (sc && cur.us == null) { cur.us = +sc[1]; cur.them = +sc[2]; continue; }
    // combined "Win 59 - 54"
    const combo = line.match(/^(Win|Loss|Tie)\s+(\d{1,3})\s*-\s*(\d{1,3})$/i);
    if (combo && cur.us == null) { cur.result = combo[1][0].toUpperCase(); cur.us = +combo[2]; cur.them = +combo[3]; continue; }
    if (/^(V|JV|Varsity|Level\(s\)|Time|Outcome|Score|Level\(s\) Time Outcome Score|C|F|Fr|9th|Sophomore)$/i.test(line)) continue;
    if (/Export Schedule|iCal|Multiple Levels|Processing|Please wait/i.test(line)) { push(); continue; }
    if (!cur.opp && !cur.event && line.length < 90 && !/^\d+$/.test(line)) {
      // opponent without a link, or a tournament/event name
      const clean = line.replace(/^(@|at|vs\.?)\s+/i, '');
      if (/^(@|at)\s/i.test(line)) cur.ha = 'A';
      if (/tournament|classic|invitational|jamboree|district|sectional|quarterfinal|semifinal|championship|state/i.test(line)) cur.event = clean;
      else cur.opp = clean;
    }
  }
  push();

  // dedupe (pages often print each game twice for phone and desktop layouts)
  const seen = new Set();
  const out = [];
  for (const g of games) {
    const key = `${g.date}|${g.oppS || g.opp || g.event}`;
    if (seen.has(key)) {
      const prev = out.find(x => `${x.date}|${x.oppS || x.opp || x.event}` === key);
      for (const k of Object.keys(g)) if (prev[k] == null && g[k] != null) prev[k] = g[k];
      continue;
    }
    seen.add(key); out.push(g);
  }
  for (const g of out) {
    if (g.us != null && !g.result) g.result = g.us > g.them ? 'W' : g.us < g.them ? 'L' : 'T';
  }
  return out;
}

/* ---------- rankings (MSHSAA district-points style) ---------- */
const classNum = c => (/8/.test(String(c)) && /man/i.test(String(c))) ? 0 : (parseInt(c) || 0);
const resPts = r => r === 'W' ? 20 : r === 'T' ? 15 : 10;

export function rank(teams) {
  const byId = teams;
  const rows = [];
  for (const t of Object.values(byId)) {
    const played = t.games.filter(g => g.result && g.us != null && g.opp);
    const w = played.filter(g => g.result === 'W').length;
    const l = played.filter(g => g.result === 'L').length;
    const ti = played.filter(g => g.result === 'T').length;
    const n = played.length;
    let r = 0, c = 0, m = 0, oppPts = 0, oppGames = 0, contrib = 0;
    for (const g of played) {
      r += resPts(g.result);
      m += Math.max(-13, Math.min(13, g.us - g.them));
      const o = g.oppS && byId[g.oppS];
      if (o) {
        const d = classNum(o.cls) - classNum(t.cls); if (d > 0) c += 10 * d;
        const op = o.games.filter(x => x.result && x.us != null && x.opp);
        oppPts += op.reduce((a, x) => a + resPts(x.result), 0); oppGames += op.length;
        contrib += resPts(g.result === 'W' ? 'L' : g.result === 'L' ? 'W' : 'T');
      }
    }
    const sosDen = oppGames - played.filter(g => g.oppS && byId[g.oppS]).length;
    const total = n ? r / n + c / n + m / n + (sosDen > 0 ? (oppPts - contrib) / sosDen : 0) : 0;
    rows.push({ s: t.s, w, l, t: ti, gp: n, pf: played.reduce((a, g) => a + g.us, 0), pa: played.reduce((a, g) => a + g.them, 0), pts: Math.round(total * 100) / 100 });
  }
  rows.sort((a, b) => b.pts - a.pts || (b.w - a.w));
  rows.forEach((x, i) => x.rank = i + 1);
  return rows;
}


/* ---------- season records page (every team in a sport) ----------
   https://www.mshsaa.org/Activities/SeasonRecords.aspx?alg=19
   Table columns: School | Class | District | PF | PA | ... | Wins | Losses | Win% | Points */
export function parseSeasonRecords(html) {
  const rows = [...html.matchAll(/<tr\b[\s\S]*?<\/tr>/gi)].map(m => m[0]);
  const cellsOf = r => [...r.matchAll(/<t([hd])\b[^>]*>([\s\S]*?)<\/t\1>/gi)].map(c => ({ raw: c[2], text: decode(c[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim() }));
  let idx = null; const out = [];
  for (const r of rows) {
    const cells = cellsOf(r);
    if (!cells.length) continue;
    const heads = cells.map(c => c.text.toLowerCase());
    if (heads.includes('school') && heads.includes('class')) {
      const f = name => heads.findIndex(h => h === name);
      const g = (...names) => heads.findIndex(h => names.includes(h));
      idx = { school: f('school'), cls: f('class'), dist: f('district'), w: g('wins', 'win', 'w'), l: g('losses', 'loss', 'l'), t: g('ties', 'tie', 't'), pts: g('points', 'pts'), pf: f('pf'), pa: f('pa') };
      continue;
    }
    if (!idx || idx.school < 0) continue;
    const sc = cells[idx.school]; if (!sc) continue;
    const id = decode(sc.raw).match(/[?&]s=(\d+)/i);
    if (!id || !sc.text) continue;
    const num = i => (i >= 0 && cells[i] && cells[i].text !== '') ? Number(cells[i].text.replace(/[^\d.-]/g, '')) : null;
    const logo = (decode(sc.raw).match(/<img[^>]*src=["']([^"']*\/Logos\/[^"']*)["']/i) || [])[1] || null;
    out.push({ s: +id[1], name: sc.text, logo: logo ? new URL(logo, 'https://www.mshsaa.org/').href : null, cls: idx.cls >= 0 ? cells[idx.cls]?.text || null : null, dist: num(idx.dist), w: num(idx.w), l: num(idx.l), t: num(idx.t), pts: num(idx.pts), pf: num(idx.pf), pa: num(idx.pa) });
  }
  const seen = new Set();
  return out.filter(r => !seen.has(r.s) && seen.add(r.s));
}

/* ---------- daily scoreboard (all games that day, incl. district/state tournament games) ----------
   https://www.mshsaa.org/Activities/ScoreboardMap.aspx?alg=5&date=MMDDYYYY
   Each game is a <div class='scoreboardMapGame'> with an optional title row (tournament + city),
   two team rows (name, record, Class X District Y, score) and a details row (city, Final / time). */
export function parseScoreboard(html, isoDay) {
  const txt = h => decode(String(h || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  const blocks = html.split(/<div class=['"]scoreboardMapGame['"]>/i).slice(1).map(b => b.slice(0, b.search(/<\/table>\s*<\/div>/i) + 1 || 4000));
  const out = [], seen = new Set();
  for (const b of blocks) {
    const title = b.match(/<tr class=['"]title['"]>\s*<td[^>]*>([\s\S]*?)<\/td>/i);
    let event = null, city = null;
    if (title) {
      const c = title[1].match(/<span class=['"]city['"]>([\s\S]*?)<\/span>/i);
      city = c ? txt(c[1]) : null;
      event = txt(title[1].replace(/<span class=['"]city['"]>[\s\S]*?<\/span>/i, '')) || null;
    }
    const teams = [...b.matchAll(/<tr class=['"]([^'"]*)['"]>\s*<td class=['"]logo['"]>[\s\S]*?<td class=['"]team['"][^>]*>([\s\S]*?)<\/td>\s*<td class=['"]score['"]>([\s\S]*?)<\/td>/gi)].map(m => {
      const inner = m[2];
      const name = txt(inner.replace(/<span[\s\S]*?<\/span>/i, '').replace(/<div[\s\S]*?<\/div>/i, ''));
      const rec = (txt(inner).match(/\((\d+-\d+(?:-\d+)?)\)/) || [])[1] || null;
      const cd = txt(inner).match(/Class\s+([\w-]+)\s+District\s+(\d+)/i);
      const sc = txt(m[3]);
      return { s: null, name, record: rec, cls: cd ? cd[1] : null, dist: cd ? +cd[2] : null, score: /^\d+$/.test(sc) ? +sc : null, winner: /winner/.test(m[1]) };
    });
    if (teams.length < 2) continue;
    const det = b.match(/<tr class=['"]details['"]>([\s\S]*?)<\/tr>/i);
    const dc = det && det[1].match(/<span class=['"]city['"]>([\s\S]*?)<\/span>/i);
    const oc = det && det[1].match(/<span class=['"]outcome[^'"]*['"]>([\s\S]*?)<\/span>/i);
    const status = oc ? txt(oc[1]) : null;
    let [away, home] = teams;
    const loc = ((dc ? txt(dc[1]) : '') || city || '').toLowerCase();
    if (loc && loc.startsWith(away.name.toLowerCase()) && !loc.startsWith(home.name.toLowerCase())) [away, home] = [home, away];
    const key = `${away.name}|${home.name}|${event}`;
    if (seen.has(key)) continue; seen.add(key);
    delete away.winner; delete home.winner;
    out.push({ date: isoDay, event, away, home, final: /final/i.test(status || ''), status, location: (dc ? txt(dc[1]) : null) || city });
  }
  return out;
}
