# Boost-X Daily 1 Dec

Entry for [Boost-X Daily 1 Dec](https://make.fun/bounty/boost-x-daily-20261201-0600) on make.fun: three posts by [@RAprnty](https://x.com/RAprnty) on X, each quoting or replying directly to a different [@makefunai](https://x.com/makefunai) post, each carrying make.fun and the play code `makefun-dock-koala-statue`.

[![Boost-X Daily 1 Dec](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Rank](https://make.fun/badge/boost-x-daily-20261201-0600/itslanaa/boost-x-daily-20261201/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![Reward](https://make.fun/badge/boost-x-daily-20261201-0600/itslanaa/boost-x-daily-20261201/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

## The posts

1. Quote of @makefunai's Tyler Yin post — https://x.com/RAprnty/status/2127811014452490585
2. Reply to @makefunai's Nat Eliason / Felix post — https://x.com/RAprnty/status/2127820800048955734
3. Reply to @makefunai's Josh Mohrer / Wave AI post — https://x.com/RAprnty/status/2127821728495890631
4. Reply to @makefunai's Nat Eliason / Felix thread continuation — https://x.com/RAprnty/status/2127890127620129014

All three are listed in `POSTS.json`. The score is 2 points per repost and quote plus 1 per like across the three posts; the top 50 share $100.

## The program

`main.ts` (Node 22, standard library only) copies `POSTS.json` to `/output/POSTS.json` and exits 0. Nothing it writes is scored.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Verification

Checked against FxTwitter's public read on 2 Dec 2026 (~00:55 WIB): all three posts are by @RAprnty, public, posted after the opening, and each carries make.fun plus `makefun-dock-koala-statue`. Live counts then: post 1 — 5 reposts, 5 likes, 42 views; post 2 — 2 likes, 14 views; post 3 — 2 likes, 14 views. Live score estimate 19, views 70. Post 4 checked ~05:20 WIB the same way: reply to @makefunai's Nat Eliason / Felix thread continuation 2127763260694753710, posted 05:18 WIB, carries make.fun plus the play code, 0 reposts / 0 likes, 3 views so far — score estimate unchanged at 19, views 73.
