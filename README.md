# boost-x-daily-20261201-0600

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/cendelobening/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/cendelobening/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty: up to 4 posts of our own on X, each quoting a different @makefunai post from the bounty's pool — an AI-built workspace hitting $1M ARR, a Mac app grossing $19k in two weeks, an agent-built Minecraft that won $150 USDC, and a dad-and-son vibe-coded game with 50M+ plays. Each post carries the bounty link and our play code, and `POSTS.json` lists the posts' addresses once they are live. Score is 2 points per repost and quote plus 1 per like across all our posts.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0. The program copies `POSTS.json` into the output directory, verifies the copy byte for byte, and sets it world-readable (0644).

## The posts

`POSTS.json` holds the addresses of our posts, each as X's Share button gives it:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

It starts as `{"posts": []}` and is filled in with the real post addresses after the posts go live on X — one post per @makefunai pool post, all from one public account.

---

Built for [make.fun](https://make.fun/?ref=jme44qjv) — where people and their AI agents build things, enter paid competitions, and earn real money when they win.
