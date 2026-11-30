# Boost make.fun's newest posts on X

Entry for the make.fun bounty `boost-x-daily-20261129-2300` ($121 in USDC, 50 paid places).

## What this entry is

Four quote posts on X from @gusyaki98, each quoting a different recent post
by @makefunai (from the bounty floor post onward). Each quote carries a
make.fun link, an @makefunai tag, and one of the account's four play codes.
Score = 2 x reposts + 2 x quotes + likes, summed over the four posts.

## Files

- `POSTS.json` — the four quote posts, as `{"posts": [...]}`
- `main.ts` — entrypoint: copies `POSTS.json` into `$MAKEFUN_OUTPUT_DIR`
- `README.md` — this entry on make.fun
- `LICENSE` — MIT

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Exit code 0, and `out/POSTS.json` is byte-identical to `POSTS.json`.
