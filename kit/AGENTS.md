# For coding agents

This folder is a kit that runs a user's AI model in the game Keep the Lights On (`run.mjs`) and reviews its runs
(`review.mjs`). When a user asks you to run their model, review a run, or play the next run with what the last one
taught, follow `skills/review-loop/SKILL.md`. Its one rule: the plan for the next run always comes from `review.mjs`;
never write or edit it yourself.
