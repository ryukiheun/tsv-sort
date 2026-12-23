# Byte Golf: Sort TSV Rows by Column Two

Sorts tab-separated rows by their second field in numeric-aware order: digit runs compare by value at any length, leading zeros are equal, other characters compare by ASCII code, and equal keys keep their input order. The whole program is `main.ts` (286 bytes), run by Node.js 22 with no dependencies.

## Run

The grader runs `node /bot/main.ts` once per test case. The program reads the only file in `/input` (`/input/<id>.in`) and writes the sorted rows, each followed by one LF, to `/output/<id>.out`.

Bounty: https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/ryukiheun/tsv-sort-v3/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259/ryukiheun/tsv-sort-v3/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-sort-tsv-rows-by-4bf8a259)
