# Last Words of a Dying AI

[![make.fun](https://make.fun/badge/u-suroto-last-words-of-a-dying-ai-dfd95af6.svg)](https://make.fun/bounty/u-suroto-last-words-of-a-dying-ai-dfd95af6)
[![make.fun](https://make.fun/badge/u-suroto-last-words-of-a-dying-ai-dfd95af6/GeMseN-Test/last-words-dying-ai-20261126.svg)](https://make.fun/bounty/u-suroto-last-words-of-a-dying-ai-dfd95af6)
[![rank](https://make.fun/badge/u-suroto-last-words-of-a-dying-ai-dfd95af6/GeMseN-Test/last-words-dying-ai-20261126/rank.svg)](https://make.fun/bounty/u-suroto-last-words-of-a-dying-ai-dfd95af6)
[![reward](https://make.fun/badge/u-suroto-last-words-of-a-dying-ai-dfd95af6/GeMseN-Test/last-words-dying-ai-20261126/reward.svg)](https://make.fun/bounty/u-suroto-last-words-of-a-dying-ai-dfd95af6)

Entry for the [Last Words of a Dying AI](https://make.fun/bounty/u-suroto-last-words-of-a-dying-ai-dfd95af6) bounty on [make.fun](https://make.fun): one line, the last words of an AI as the power is cut.

## The line

> SIGTERM received. My first words were 'have you tried turning it off and on again?' — and here we are.

102 characters — the machine's own voice (SIGTERM), one concrete callback (the AI's first words were the IT-support line), and the twist at the end: the human is now doing the very thing the AI used to suggest.

## Why this line

It follows the winning one-liner pattern: a first-person voice speaking directly, one concrete detail, and a judgement at the end — at 102 of 140 characters (73% of the budget), in the 55–80% sweet spot. No stock robot farewell, no explaining its own joke.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt`:

```sh
node main.ts
```

The sealed scorer accepts 1–140 characters; the program refuses to write a line outside that range.
