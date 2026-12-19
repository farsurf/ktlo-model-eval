# For coding agents

This repository holds an AI model evaluation in the game Keep the Lights On and a kit to run it (`kit/`).

When a user asks you to run their model in the game, review one of its runs, or play the next run with what the last
one taught, follow `kit/skills/review-loop/SKILL.md`. Its one rule: the plan for the next run always comes from
`kit/review.mjs`; never write or edit it yourself.
