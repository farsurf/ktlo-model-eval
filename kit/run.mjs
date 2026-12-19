#!/usr/bin/env node
// Run your own AI model in "Keep the Lights On". Node 18 or newer, no packages to install. See README.txt.
//
// The program never touches your browser. The game page sends what the character sees to the game server; this program
// reads it from there, asks your model what to do, and sends the answer back. The code and key in the game address are
// what connect the two. When to ask, what to send and how to read the answer are in brain.cjs.
//
// What the site's game can do is read from the site at the start, because games differ by version:
//   pause   the game waits while the model is asked (how our runs were played); without it the game keeps running
//   room    a run played alone cannot be connected reliably, so it is played in a room with only you in it
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { randomInt } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const brain = createRequire(import.meta.url)('./brain.cjs');

const HELP = `Usage:
  node run.mjs --api <chat completions URL> --model <name>      (any OpenAI-compatible service)
  node run.mjs --provider anthropic --model <name>              (Claude's API)
The API key is read from the environment variable PILOT_API_KEY.

  --seed N              map: 4242 (default), 1001 or 7777 are the ones we ran
  --think LEVEL         low (default, what we used), medium, high, off, or none (send no thinking setting)
  --max-tokens N        longest answer allowed (default 2000; 8000 with --provider anthropic)
  --system FILE         your own system prompt, in place of prompts/manual.txt + prompts/guide.md
  --instructions FILE   your own task, in place of prompts/task.txt
  --minutes N           game minutes to play (default 30)
  --log FILE            where to write the log (default: run-<model>-map<seed>-<time>.jsonl in the current folder)
  --call-timeout-s N    give up on one model call after N seconds and ask again (default 45)
  --site URL            game address (default https://ktlo.farsurf.com/pin8d01, the frozen copy of the game)
  --code C --key K      reuse the code and key of an earlier game address`;

const KNOWN = ['--api', '--model', '--provider', '--seed', '--think', '--max-tokens', '--system', '--instructions', '--minutes', '--log', '--call-timeout-s', '--site', '--code', '--key'];
const args = process.argv.slice(2);
if (!args.length || args.includes('--help') || args.includes('-h')) { console.log(HELP); process.exit(0); }
const die = m => { console.error(m); process.exit(2); };
const opts = {};
for (let i = 0; i < args.length; i += 2) {
  if (!KNOWN.includes(args[i])) die(`Unknown option ${args[i]} (node run.mjs --help lists them)`);
  if (args[i + 1] === undefined) die(`${args[i]} needs a value`);
  opts[args[i]] = args[i + 1];
}
const opt = (n, d) => opts[n] ?? d;
const num = (n, d) => { const v = Number(opt(n, d)); if (!Number.isFinite(v) || v < 0) die(`${n} must be a number`); return v; };
const readText = f => { try { return fs.readFileSync(f, 'utf8').trim(); } catch (e) { return die(`Cannot read ${f}: ${e.message}`); } };

const PROVIDER = opt('--provider', 'openai');
if (!['openai', 'anthropic'].includes(PROVIDER)) die('--provider is openai or anthropic');
const MODEL = opt('--model');
if (!MODEL) die('--model is required');
const API = opt('--api', PROVIDER === 'anthropic' ? 'https://api.anthropic.com/v1/messages' : undefined);
if (!API) die('--api is required: the full chat completions URL, e.g. https://api.openai.com/v1/chat/completions');
const THINK = opt('--think', 'low');
if (!['low', 'medium', 'high', 'off', 'none'].includes(THINK)) die('--think is low, medium, high, off or none');
const MAX_TOKENS = num('--max-tokens', PROVIDER === 'anthropic' ? 8000 : 2000);
const SITE = opt('--site', 'https://ktlo.farsurf.com/pin8d01').replace(/\/$/, '');
// the game server's address is the site's root, also when the game page is in a folder under it
const SERVER = new URL(SITE).origin;
const SEED = num('--seed', 4242);
const MINUTES = num('--minutes', 30);
const CALL_TIMEOUT_MS = num('--call-timeout-s', 45) * 1000;
const API_KEY = process.env.PILOT_API_KEY || '';
if (!API_KEY && PROVIDER === 'anthropic') die('Set PILOT_API_KEY to your API key first');
if (!API_KEY) console.log('Note: PILOT_API_KEY is empty. That only works with a service that needs no key.');
const SYSTEM = opts['--system'] ? readText(opts['--system']) : null;
const TASK = readText(opts['--instructions'] ?? path.join(HERE, 'prompts', 'task.txt'));

const gameCode = await fetch(`${SITE}/pilot/index.js`, { signal: AbortSignal.timeout(20000) }).then(r => (r.ok ? r.text() : ''), () => '');
if (!gameCode) die(`Cannot read the game at ${SITE}. Check the address and your connection.`);
const CAN_PAUSE = gameCode.includes('aiwait');
const NEEDS_ROOM = !gameCode.includes('`pilot:${code}`');

const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';
const randId = n => Array.from({ length: n }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
const CODE = opt('--code', randId(6)), KEY = opt('--key', randId(20));
// which of the game server's copies holds this run: the program's calls must name the same one the game page names
let SHARD = `shard=${encodeURIComponent('pilot:' + CODE)}`;
const stateUrl = () => `${SERVER}/api/pilot/state?code=${CODE}&key=${KEY}&${SHARD}`;
const PAGE = `${SITE}/?v3&debug&adapt${CAN_PAUSE ? '&aiwait' : ''}&seed=${SEED}&pilot=standin&pilotcode=${CODE}&pilotkey=${KEY}`;
const LOG = opt('--log', `run-${MODEL.replace(/[^\w.-]+/g, '_')}-map${SEED}-${new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19)}.jsonl`);

const log = l => fs.appendFileSync(LOG, JSON.stringify(l) + '\n');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clock = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

let tokensIn = 0, tokensOut = 0, cacheHit = 0, outageMs = 0, turns = 0, bad = 0, badInARow = 0;
let tokenField = 'max_tokens';

// one request, retried with backoff while the service is busy or unreachable (429, 5xx, no answer)
async function post(headers, body) {
  let r, d;
  for (let i = 0; ; i++) {
    const callAt = Date.now();
    r = await fetch(API, { method: 'POST', signal: AbortSignal.timeout(CALL_TIMEOUT_MS), headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) })
      .catch(e => ({ ok: false, status: 'net ' + e.message }));
    if (!r.ok && typeof r.status !== 'number') outageMs += Date.now() - callAt;
    d = r.json ? await r.json().catch(() => null) : null;
    const busy = !r.ok ? (typeof r.status !== 'number' || r.status === 429 || r.status >= 500) : !d;
    if (!busy || i >= 4) break;
    const w = 1000 * 2 ** i; outageMs += w; await sleep(w);
  }
  return { r, d };
}
const failed = (r, d) => new Error(`model ${r.status} ${JSON.stringify(d ?? null).slice(0, 300)}`);

async function askOpenAI(system, userText) {
  const messages = [{ role: 'system', content: system }, { role: 'user', content: userText }];
  const make = () => {
    const body = { model: MODEL, messages, [tokenField]: MAX_TOKENS, response_format: { type: 'json_object' } };
    if (THINK === 'off') body.thinking = { type: 'disabled' }; else if (THINK !== 'none') body.reasoning_effort = THINK;
    return body;
  };
  const headers = { authorization: `Bearer ${API_KEY}` };
  const s = Date.now();
  let { r, d } = await post(headers, make());
  // some services name the answer length limit differently
  if (r.status === 400 && tokenField === 'max_tokens' && JSON.stringify(d).includes('max_completion_tokens')) {
    tokenField = 'max_completion_tokens';
    ({ r, d } = await post(headers, make()));
  }
  if (!r.ok) throw failed(r, d);
  if (!d) throw new Error('model answered with no body');
  const u = d.usage || {};
  const hit = u.prompt_cache_hit_tokens ?? u.prompt_tokens_details?.cached_tokens ?? 0;
  tokensIn += u.prompt_tokens || 0; tokensOut += u.completion_tokens || 0; cacheHit += hit;
  return { text: d.choices?.[0]?.message?.content || '', ms: Date.now() - s, usage: u };
}

async function askClaude(system, userText) {
  // the system prompt is the same every turn, so it is cached
  const body = { model: MODEL, max_tokens: MAX_TOKENS, system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }], messages: [{ role: 'user', content: userText }] };
  if (THINK !== 'none') body.output_config = { effort: THINK === 'off' ? 'low' : THINK };
  const s = Date.now();
  const { r, d } = await post({ 'x-api-key': API_KEY, 'anthropic-version': '2026-10-21' }, body);
  if (!r.ok) throw failed(r, d);
  if (!d) throw new Error('model answered with no body');
  const u = d.usage || {};
  tokensIn += (u.input_tokens || 0) + (u.cache_creation_input_tokens || 0) + (u.cache_read_input_tokens || 0); tokensOut += u.output_tokens || 0; cacheHit += u.cache_read_input_tokens || 0;
  if (d.stop_reason === 'refusal') throw new Error('model refused: ' + JSON.stringify(d.stop_details || null));
  return { text: (d.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), ms: Date.now() - s, usage: { ...u, stop: d.stop_reason } };
}
const ask = PROVIDER === 'anthropic' ? askClaude : askOpenAI;

async function getState(extra = '') {
  const r = await fetch(stateUrl() + extra, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error('state ' + r.status);
  return r.json();
}
async function send(actions, thought, note) {
  const r = await fetch(`${SERVER}/api/pilot/act?${SHARD}`, { method: 'POST', signal: AbortSignal.timeout(15000), headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ code: CODE, key: KEY, actions, thought, ...(typeof note === 'string' ? { note } : {}) }) });
  if (!r.ok) throw new Error('act ' + r.status);
}
// tell a waiting game to go on when there is no answer for it
const release = () => getState('&asking=0').catch(() => {});

const mem = brain.memory();
let t0 = Date.now(), started = false, lastErr = '', warnedNoPause = false, quietSince = null, finishing = false;
// what is on the screen: day is the counting day shown to the player, realDay the number of days lived
const seenDay = { day: null, mult: null, realDay: null, t: 0 };
const note = st => {
  if (Number.isFinite(st.t)) seenDay.t = st.t;
  if (st.time?.day != null) seenDay.realDay = st.time.day;
  if (st.screen?.day != null) seenDay.day = st.screen.day;
  if (st.screen?.mult != null) seenDay.mult = st.screen.mult;
};

function finish(why) {
  if (finishing) return;
  finishing = true;
  log({ t: Date.now() - t0, done: true, why, day_reached: seenDay.day, mult: seenDay.mult, days_lived: seenDay.realDay, game_t: seenDay.t, turns, bad, outageMs, tokensIn, tokensOut, cacheHit });
  console.log(`\nStopped: ${why}`);
  if (seenDay.day != null) console.log(`Day reached (as shown on screen): ${String(seenDay.day).replace(/^Day\s*/i, '')}${seenDay.mult ? `, multiplier ${seenDay.mult}` : ''}, after ${clock(seenDay.t)} of game time`);
  else console.log('The run never started, so there is no day to report.');
  if (!CAN_PAUSE) console.log('The game kept running while the model answered (our published results used the pause).');
  console.log(`Model calls: ${turns} (${bad} without a usable answer). Tokens: ${tokensIn} in (${cacheHit} from cache), ${tokensOut} out.`);
  console.log(`Log: ${path.resolve(LOG)}`);
}
for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, async () => { await release(); finish('interrupted by you'); process.exit(130); });

log({ config: { site: SITE, pause_while_thinking: CAN_PAUSE, played_in_a_room: NEEDS_ROOM, seed: SEED, provider: PROVIDER, model: MODEL, think: THINK, max_tokens: MAX_TOKENS, minutes: MINUTES, system: opts['--system'] ? path.basename(opts['--system']) : 'default', instructions: TASK } });
console.log(CAN_PAUSE
  ? '\nThis game pauses while your model is answering, as in our runs.'
  : '\nThis game does NOT pause while your model is answering: it keeps running, so a slower model gets fewer decisions.\nOur published results were played with the pause.');
if (!NEEDS_ROOM) {
  console.log(`\nOpen this address in your browser, then press Play (read README.txt first if this is your first run):\n\n  ${PAGE}\n`);
} else {
  console.log(`\nOpen this address in your browser (read README.txt first if this is your first run):\n\n  ${PAGE}\n`);
  console.log('Then press "Play with friends", then "Make a room". Do not press Play, and do not press Start yet.');
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  rl.on('SIGINT', () => process.exit(130));
  let room = '';
  rl.on('close', () => { if (!room) die('\nNo room code entered.'); });
  while (!/^[A-Z0-9]{4}$/.test(room)) room = await new Promise(r => rl.question('Type the 4-character room code shown in the game, then press Enter: ', a => r(a.trim().toUpperCase())));
  rl.close();
  SHARD = `shard=${encodeURIComponent('kl:' + room)}`;
  log({ room });
  console.log('Now press Start in the game.');
}
console.log('Waiting for the run to start ...');

while (true) {
  let v;
  try { v = await getState(); lastErr = ''; }
  catch (e) {
    const m = String(e.message);
    // 404 before the start is expected: the server hears from the page once a run is on
    if (m !== lastErr && !(m === 'state 404' && !started)) { log({ t: Date.now() - t0, err: m }); console.log(`Game server: ${m}`); }
    lastErr = m; await sleep(1000); continue;
  }
  const st = v.state;
  if (!st || v.age_ms > 5000) {
    if (started) {
      quietSince ??= Date.now();
      if (Date.now() - quietSince > 15000) { console.log('The game page has stopped reporting. Keep the game tab visible on screen.'); quietSince = Date.now() + 45000; }
    }
    await sleep(500); continue;
  }
  quietSince = null;
  note(st);
  if (st.run === 'ended') { log({ t: Date.now() - t0, end: true, state: st }); finish('the run ended (the character died or the run was closed)'); break; }
  if (st.run !== 'playing') { await sleep(500); continue; }
  if (!started) { started = true; t0 = Date.now(); console.log('Run started.'); }
  if (MINUTES && Number(st.t) >= MINUTES * 60) { finish(`${MINUTES} game minutes played`); break; }
  if (!brain.due(mem, st, Date.now())) { await sleep(250); continue; }

  const req = brain.request(mem, st, TASK, Date.now());
  const system = SYSTEM === null ? req.system : SYSTEM + req.system.slice(brain.manual().length);
  if (CAN_PAUSE) await getState('&asking=1').catch(() => {});
  let out, parsed = null, err = null;
  try {
    out = await ask(system, req.messages[0].content);
    // on a game that pauses, the game clock must not have moved during a long answer. Read it before the answer is sent,
    // while the game still waits: once sent, the game plays it and its clock goes on.
    if (CAN_PAUSE && !warnedNoPause && out.ms > 4000) {
      const now = await getState().catch(() => null);
      if (now?.state && now.state.t - st.t >= 4) { warnedNoPause = true; console.log('WARNING: the game kept running while your model was answering. This run is not comparable with ours.'); log({ t: Date.now() - t0, warning: 'game did not pause' }); }
    }
    parsed = brain.parse(out.text);
    await send(parsed.actions, parsed.thought || null, parsed.note);
    brain.sent(mem, st, parsed, Date.now());
    badInARow = 0;
  } catch (e) { err = String(e.message || e); bad++; badInARow++; await release(); }
  turns++;
  log({ t: Date.now() - t0, turn: turns, ms: out?.ms ?? null, usage: out?.usage ?? null, actions: parsed?.actions ?? null, note: parsed?.note ?? undefined, thought: parsed?.thought ?? null, err,
    raw: err ? out?.text?.slice(0, 300) : undefined,
    game: { t: st.t, day: st.time?.day, hud_day: st.screen?.day, mult: st.screen?.mult, phase: st.time?.phase, hp: st.screen?.hp_pct, hunger: st.screen?.hunger_pct,
      gen: st.generator && [st.generator.level, st.generator.fuel, st.generator.capacity, st.generator.progress], cur: st.current?.type ?? null, last: st.last && [st.last.type, st.last.status, st.last.reason] },
    seen: turns % 10 === 1 ? (st.things || []).map(x => [x.id, x.kind, x.name ?? null, x.prompt ?? null, x.dist]) : undefined,
    panel: st.screen?.panel ? st.screen.panel.title : undefined });
  console.log(`#${turns}  game ${clock(st.t || 0)}  ${seenDay.day ?? ''}  ${out ? (out.ms / 1000).toFixed(1) + 's' : '-'}  ${err ? 'NO USABLE ANSWER: ' + err : parsed.actions.map(a => a.type).join(', ')}`);
  if (err && out) console.log(`   the model said: ${JSON.stringify(out.text.slice(0, 200))}`);
  if (badInARow >= 10) { finish(`10 answers in a row could not be used (last: ${err}). See "Your own system prompt" and "If something goes wrong" in README.txt`); break; }
}
