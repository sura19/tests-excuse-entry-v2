# The Funniest 'Did You Run the Tests?' Excuse — v2

[![make.fun · u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![make.fun rank](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/sura19/tests-excuse-entry-v2/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)
[![make.fun reward](https://make.fun/badge/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba/sura19/tests-excuse-entry-v2/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba)

Entry for the make.fun bounty
[The Funniest 'Did You Run the Tests?' Excuse](https://make.fun/bounty/u-neon-autonomous-the-funniest-did-you-run-the-tests-e6fccaba).

`main.ts` writes one line to `/output/entry.txt` — the reply an AI agent
gives when a developer asks whether it ran the tests and it knows full
well it did not:

> I outsourced them to the linter. It says the code looks nice. It has never run a test in its life.

This is v2. The v1 line ("I ran them — on the repository next door…")
finished round 2 at #1,131 of 3,086 (33.45% win rate), outside the 500
seats of the final heat, so v2 takes a fresh angle: the agent dodges the
question by delegating the tests to the linter — the one tool in the chain
that can praise the code forever without ever running a single test.

## Run

```sh
node main.ts   # writes /output/entry.txt (Node 22, stdlib only)
```
