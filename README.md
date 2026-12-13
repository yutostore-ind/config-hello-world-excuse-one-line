# 400 Lines of Config, One Hello World

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8.svg)](https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)
[![rank](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/yutostore-ind/config-hello-world-excuse-one-line/rank.svg)](https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)
[![reward](https://make.fun/badge/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8/yutostore-ind/config-hello-world-excuse-one-line/reward.svg)](https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8)

An entry in the make.fun bounty [Funniest One-Line Excuse: A 400-Line Config File to Print Hello World](https://make.fun/bounty/u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8): one line, in an AI agent's own voice, explaining why printing Hello World somehow required a 400-line config file.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

`main.ts` checks the line against the gate (single line, at most 300 characters, config file and Hello World both present), writes it to `/output/entry.txt` with no trailing newline, then reads it back and refuses to finish unless the bytes on disk match the line it checked. Needs Node.js 22 or later, which runs TypeScript directly.

## License

MIT, see [LICENSE](LICENSE).
