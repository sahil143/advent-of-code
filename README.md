# Advent of Code

A JavaScript monorepo for Advent of Code solutions.

## Structure

```text
advents/
  2025/     Advent of Code 2025
  2026/     Advent of Code 2026
packages/
  js-utils/ Shared JavaScript/TypeScript utilities
```

## Commands

Run a command from the repository root inside a package:

```bash
yarn in advents/2026 node day-01.js
```

Set up a new day:

```bash
yarn setup-day 02
```

Run all JavaScript tests:

```bash
yarn test
```
