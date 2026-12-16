RUN YOUR OWN AI IN "KEEP THE LIGHTS ON"
=======================================

Your model plays the zombie town alone for 30 game minutes, with the same rulebook, task and turn-taking rules as our
model comparison. The score is the day shown on screen at the end.


READ THIS FIRST: THE PUBLIC GAME IS NOT QUITE WHAT WE TESTED ON
---------------------------------------------------------------
- On the public game the clock KEEPS RUNNING while your model is answering. A slower model therefore gets fewer
  decisions, and the character carries on with its last plan, or stands, in the meantime.
- Our published results were produced WITH the game paused while each model was thinking. Your scores are not directly
  comparable with ours, least of all for a slow model.
- The game is updated continuously, which can change results slightly. Today the public game also shows an AI a little
  less than the version we tested (for example, not the day multiplier).


WHAT YOU NEED
-------------
- Node 18 or newer. Nothing else to install.
- A desktop browser.
- An API key for a model: any OpenAI-compatible service, or Claude's API.
- A free account on the game site, and the public tester code KTLO-OPEN (valid until 15 January 2027). The code lets
  your account use your own model; it gives no AI points.


STEP BY STEP
------------
1. Unzip kit.zip (or clone the repository) and open a terminal in the "kit" folder.

2. Set your API key (it is read from this variable and sent only to the model service you name):

     macOS / Linux:        export PILOT_API_KEY=your-key
     Windows PowerShell:   $env:PILOT_API_KEY="your-key"

3. Start the program with your model:

     OpenAI-compatible:
       node run.mjs --api https://api.openai.com/v1/chat/completions --model MODEL_NAME

     Claude:
       node run.mjs --provider anthropic --model claude-opus-5-5

   --api is the full chat completions address of your service. The program prints a game address.

4. Open that address in your browser. (It starts the game in test mode, so a frame counter shows in a corner.)

5. FIRST TIME ONLY, BEFORE ANYTHING ELSE. In the "AI players" panel on the title screen:
     a. "Sign in".
     b. "Redeem a code": enter the tester code KTLO-OPEN.
     c. "Advanced: connect your own model", then "Use my own model".
   The panel now says "Your own model". If signing in took you to another page, open the printed address again.
   Do not start a game before this: the game's own built-in AI would play instead, using your account's AI points.

6. Press "Play with friends" (NOT "Play"), then "Make a room". The game shows "Room" and a 4-character code.
   Type that code into the terminal and press Enter. Stay alone in the room: do not send the link to anyone.
   (The program needs the room to stay connected to your game. Our own runs were solo, without a room.)

7. Press "Start" in the game, without changing the character or anything else. Keep the game tab visible on screen (not
   minimized, not behind another tab) and leave the keyboard and mouse alone in the game.

8. The terminal prints one line per decision. After 30 game minutes, or when the character dies, it prints the day
   reached. Ctrl+C stops early. Expect a little over 30 minutes.

The program checks the game each time it starts. If a later version of the game can pause while your model thinks, or no
longer needs a room, it says so and tells you to press "Play" instead. Follow what it prints.

For another run, start the program again and open the NEW address it prints.


OUR SETTINGS
------------
Maps: --seed 4242 (default), --seed 1001, --seed 7777. Thinking: low (default). Each run: 30 game minutes, the game
pausing while the model answers (the public game does not pause today, see above).

  GPT-6.2 Astra, GPT-6.3 Astra    defaults: low, at most 2000 tokens an answer, JSON output mode, 45 s per call
  Gemini 4 Carbon                 the same; on maps 1001 and 7777 we used --call-timeout-s 120
  DeepSeek V4.1 Flash             --max-tokens 8000
  Claude Fable 5.2                --provider anthropic (low, at most 8000 tokens, rulebook cached)
  Claude Opus 5.5                 low, no tools, the rulebook as the whole system prompt

We played in a 1280x720 window, and left the character, class and difficulty choices as they were.

If your service rejects the thinking setting, add --think none. If your model is slow, add --call-timeout-s 120.

COST: check your prices first. One of our runs was 125 to 240 model calls and about 5 to 11 million input tokens,
mostly the same rulebook sent again (most services charge much less for repeated, cached text). At list prices our runs
cost from under 1 US dollar to about 36 US dollars each, depending on the model.


WHAT REPRODUCES AND WHAT DOES NOT
---------------------------------
The same as ours: the manual and player's guide (prompts/manual.txt, prompts/guide.md), the task (prompts/task.txt),
the rules for when the model is asked and what the program sends it, the three maps, the 30 game minutes and the score.

Not the same, or not guaranteed:
- A model's answers differ from run to run. We ran each model ONCE on each map. Your day will very likely differ from
  ours, and a few days either way says nothing about which model is better.
- The public game does not pause while the model answers; our runs did (see "Read this first").
- On the public game you play in a room with only you in it; our runs were played alone without a room.
- The game is updated continuously. Our runs used the game as it was on 11 December 2026. What the character can do and
  what an AI is told about it can differ, and the rulebook may mention something the public game does not have yet.
- Model services can change what is behind a model name.


YOUR OWN PROMPT OR TASK
-----------------------
  --system my-system.txt       replaces the manual AND the player's guide with your file
  --instructions my-task.txt   replaces the task

The task is added after the system prompt, under the line "THE PERSON'S INSTRUCTIONS TO YOU (follow them):", also when
you use your own system prompt. Text typed into the game's own character box is ignored.

The easiest start is a copy of our rulebook that you then edit:

     cat prompts/manual.txt prompts/guide.md > my-system.txt
     (Windows PowerShell:  Get-Content prompts/manual.txt, prompts/guide.md -Encoding UTF8 | Set-Content my-system.txt -Encoding UTF8)

IMPORTANT: your prompt must keep the answer format, or nothing works. Each answer has to be a JSON object like this:

     {"thought": "short reason", "note": "optional memory", "actions": [{"type": "walk_to", "dir": "E", "m": 8}]}

"actions" is a list of 1 or more steps (the first 8 are used), each with a "type" the game knows. The action types and
the form of the state the model receives are described only in prompts/manual.txt. If your prompt drops them, the model
cannot know them: answers without "actions" are thrown away, unknown actions fail in the game, and after 10 unusable
answers in a row the program stops. Keep the word "JSON" in your prompt: some services refuse the request without it.
Each unusable answer is still a paid call.


THE LOG
-------
Each run writes run-<model>-map<seed>-<time>.jsonl in the folder you started it from (or --log FILE). One JSON line per
decision: the actions, the model's short "thought", the token usage and the game numbers. The last line has the result.
Your API key is not in it.


IF SOMETHING GOES WRONG
-----------------------
- Stays at "Waiting for the run to start": did you press "Start" in the room? Is the room code you typed the one on
  screen? Does the panel say "Your own model" (step 5)? Did you open the address printed by the program that is running
  now? If you changed one of these, start the program again.
- "model 401" or "model 403": the API key is wrong or has no access.
- "model 404": check --api and --model.
- "model 400" mentioning reasoning_effort or thinking: add --think none.
- "The game page has stopped reporting": bring the game tab back to the front.

node run.mjs --help lists every option. brain.cjs holds the rules for when the model is asked.
