// Turn-taking rules used in our model comparison: when to ask the model, what to send it, how to read its answer and what
// it is told of its own recent moves. The code is the same as ours; only the folder the two prompt files are read from
// differs.
//
//   memory()                                  one per run
//   due(mem, state, now)                      ask now?
//   request(mem, state, instructions, now)    -> {system, messages}: the manual and guide, the task, recent moves, state
//   parse(text)                               -> {actions, thought, note}, or throws 'no actions in answer'
//   sent(mem, state, parsed, now)             the answer was sent: wait for the game to take it, keep the history
//
// An answer is asked for again: at once when a step fails or the plan runs out, or when something changes (hurt, dusk,
// a chaser close by, a building seen for the first time), and otherwise after 60 seconds.
'use strict';
const fs = require('fs');
const path = require('path');

const RECHECK_MS = 60000;
const HISTORY = 10;
const PICKUP_MS = 2500;
const MAX_TOKENS = 500;
const PLAN_MAX = 8;
const FAIL_FREE = 3;
const FAIL_WAIT_MS = 5000;
const FAIL_WAIT_MAX_MS = 30000;

let manualText = null, manualSeen = '';
function manual() {
  const dir = path.join(__dirname, 'prompts'), files = ['manual.txt', 'guide.md'].map(f => path.join(dir, f));
  let seen = ''; try { seen = files.map(f => fs.statSync(f).mtimeMs).join('|'); } catch { seen = ''; }
  if (manualText === null || seen !== manualSeen) { manualText = files.map(f => fs.readFileSync(f, 'utf8').trim()).join('\n\n'); manualSeen = seen; }
  return manualText;
}

const memory = () => ({ seenViews: new Set(), history: [], lastAsk: 0, lastSeenLast: null, sentAt: 0, sentAfterCur: null, seenEventT: -1, lastChasers: '', lastHeard: '', lastTeam: '', ownerDown: false, turns: 0, bad: 0, fails: 0, doneSince: false });

function due(mem, st, now) {
  if (!st || st.run !== 'playing') return false;
  if (Number.isFinite(st.t) && Number.isFinite(mem.lastT) && st.t < mem.lastT) mem.seenViews.clear();
  if (Number.isFinite(st.t)) mem.lastT = st.t;
  const curId = st.current?.id ?? st.last?.id ?? null;
  if (mem.sentAt && curId === mem.sentAfterCur && now - mem.sentAt < PICKUP_MS) return false;
  mem.sentAt = 0;
  const lastKey = st.last ? `${st.last.id}:${st.last.status}` : null;
  if (st.last?.status === 'done') mem.doneSince = true;
  const ended = lastKey !== mem.lastSeenLast && st.last?.status === 'failed';
  const idle = !st.current && !(st.plan_left || []).length;
  const danger = (st.events || []).some((e) => ['hurt', 'downed', 'blackout', 'dusk', 'night', 'day'].includes(e.kind) && e.t > mem.seenEventT);
  const cameIntoView = (st.events || []).some((e) => e.kind === 'came_into_view' && !mem.seenViews.has(e.id));
  const chasers = (st.things || []).filter((x) => (x.kind === 'zombie' || x.kind === 'raider' || x.kind === 'giant') && (x.looks === 'coming at you' || x.looks === 'attacking') && x.dist < 12).map((x) => x.id).sort().join();
  const newChase = !!chasers && chasers !== mem.lastChasers;
  mem.lastChasers = chasers;
  const heard = (st.person?.says || st.owner?.says || []).slice(-1).map((x) => `${x.t}:${x.text}`)[0] || '';
  const newWord = !!heard && heard !== mem.lastHeard;
  mem.lastHeard = heard;
  const team = (st.team || []).slice(-1).map((x) => `${x.t}:${x.from}:${x.text}`)[0] || '';
  const newTeam = !!team && team !== mem.lastTeam;
  mem.lastTeam = team;
  const ownerDown = !!(st.owner?.down || st.owner?.dead), newDown = ownerDown && !mem.ownerDown;
  mem.ownerDown = ownerDown;
  if (danger || cameIntoView || newChase || newWord || newTeam || newDown || now - mem.lastAsk > RECHECK_MS) return true;
  if (!idle && !ended) return false;
  if (st.last?.status === 'failed' && !mem.doneSince && mem.fails >= FAIL_FREE) return now - mem.lastAsk >= Math.min(FAIL_WAIT_MAX_MS, FAIL_WAIT_MS * 2 ** (mem.fails - FAIL_FREE));
  return true;
}

function request(mem, st, instructions, now) {
  mem.seenEventT = Math.max(mem.seenEventT, ...(st.events || []).map((e) => e.t));
  for (const e of st.events || []) if (e.kind === 'came_into_view') mem.seenViews.add(e.id);
  mem.lastSeenLast = st.last ? `${st.last.id}:${st.last.status}` : null;
  mem.lastAsk = now;
  mem.turns++;
  mem.fails = st.last?.status === 'failed' && !mem.doneSince ? mem.fails + 1 : 0;
  mem.doneSince = false;
  const system = manual() + '\n\nTHE PERSON\'S INSTRUCTIONS TO YOU (follow them):\n' + (String(instructions || '').trim() || '(none)');
  const recent = mem.history.slice(-HISTORY).map((h) => h.line).join('\n');
  const text = (recent ? 'YOUR RECENT MOVES (oldest first):\n' + recent + '\n\n' : '') + 'NOW:\n' + JSON.stringify(st);
  return { system, messages: [{ role: 'user', content: text }], max_tokens: MAX_TOKENS };
}

function parse(text) {
  const m = /\{[\s\S]*\}/.exec(String(text || ''));
  let p = null;
  try { p = m ? JSON.parse(m[0]) : null; } catch { p = null; }
  const plan = Array.isArray(p?.actions) ? p.actions : p?.action ? [p.action] : [];
  if (!plan.length || !plan.every((a) => a && typeof a === 'object' && !Array.isArray(a) && typeof a.type === 'string')) throw new Error('no actions in answer');
  return { actions: plan.slice(0, PLAN_MAX), thought: p.thought ? String(p.thought) : null, ...(typeof p.note === 'string' ? { note: p.note } : {}) };
}

function sent(mem, st, parsed, now) {
  mem.sentAt = now;
  mem.sentAfterCur = st.current?.id ?? st.last?.id ?? null;
  const h = mem.history[mem.history.length - 1];
  if (h && st.last && !h.res) { h.res = `last step ${st.last.type} ${st.last.status}${st.last.reason ? ' (' + st.last.reason + ')' : ''}`; h.line += ' -> ' + h.res; }
  mem.history.push({ line: `t=${st.t}s ${JSON.stringify(parsed.actions)} because: ${String(parsed.thought || '').slice(0, 80)}` });
  if (mem.history.length > 40) mem.history.shift();
}

module.exports = { memory, due, request, parse, sent, manual };
