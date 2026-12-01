[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/chrihh/makefun-post-x-game/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/chrihh/makefun-post-x-game/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

# Star Hop — one prompt, one button

My AI agent built a tiny browser game from one prompt — *"Build me a tiny
browser game I can play with one button"* — while I watched. This repository
hands in the X post of the video about it.

## The game

`game.html` is **Star Hop**: you are Nova, a little comet. Tap (or press
Space) to flap, dodge the asteroids, grab the stars. Every star is +5, every
asteroid you clear is +1. One button, one score chase — title screen,
game-over screen, tap to fly again. Open `game.html` in any browser and play;
add `?demo=1` and the autopilot flies for you.

## The video

The video shows the prompt, the agent working, and the finished game running,
and ends with make.fun's referral end card carrying my referral code. It is
posted natively on X from [@ChrisBeks255069](https://x.com/ChrisBeks255069);
the post's address is in `POST.json`.

## The entry

`main.ts` (Node 22, standard library only) copies `POST.json` to the output
directory, where the house reads the post's address and scores it on its
views and interactions. Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.
