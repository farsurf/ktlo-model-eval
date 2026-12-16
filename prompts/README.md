# The system prompt, word for word

Every model in the test was given the same text before every decision. These are the files the runs used, unchanged
(the kit reads the same files from `kit/prompts/`).

| File | What it is |
|---|---|
| `manual.txt` | The operating manual: what the model sees (the JSON game state), the actions it can take, and the answer format. 289 lines. |
| `guide.md` | The player's guide: the game's rules. 1,032 lines. |
| `task.txt` | The task, the same for every model. |

Together, `manual.txt` and `guide.md` are the rulebook: 1,321 lines, about 21,000 words (20,811 by `wc -w`).

## How the system prompt is put together

On every decision the system prompt is:

```
<manual.txt, trimmed>

<guide.md, trimmed>

THE PERSON'S INSTRUCTIONS TO YOU (follow them):
<task.txt, trimmed>
```

The user message holds the model's last 10 moves (`YOUR RECENT MOVES (oldest first):`) followed by `NOW:` and the
current game state as JSON. The code that builds both is `request()` in [`kit/brain.cjs`](../kit/brain.cjs).

Claude Opus 5.5 ran through Anthropic's Claude Code in non-interactive mode, with no tools and this text as its entire
system prompt. Opus and Claude Fable 5.2 (run through Anthropic's API) received prompts of the same size within 27 tokens:
48,810 and 48,783 tokens on map 1001.
