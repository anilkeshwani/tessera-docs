---
title: Development process
description: Learn how the author directs AI coding agents and reviews Tessera changes with checks and tests.
order: 5
---


Tessera is written with AI coding agents, directed and reviewed by its author. Anthropic's Claude Code leads the work. OpenAI Codex handles much of the implementation and provides independent code review.

## Direction and review

The author sets the product direction and reviews the work. Agents implement scoped changes against shared interfaces. Review checks behavior, data handling and whether the change fits the app's boundaries.

The development process requires every change to pass type checks, tests, a bundle budget and review. These checks address different failure modes: types check interface contracts, tests exercise behavior, the bundle budget constrains startup code and review examines the implementation and its assumptions.

## Evidence and limits

The source defines module contracts for vault access, metadata, search, commands and the editor. Repository instructions require TypeScript checks and relevant tests. The automated workflow runs type checks, unit tests, a production build and browser tests. A second job checks that files written by Tessera's encryption decrypt with the reference `age` tool. A separate bundle-check script defines startup limits. The macOS, Android and iOS workflows build the app packages on version tags or on demand, not on every push; the macOS one signs ad hoc and publishes a checksum file.

The test and benchmark pages describe what the source measures. Test file counts are inventories, and benchmark results retain their build conditions. Neither count alone proves that every interaction works or that a particular vault meets a timing target.

[Development rules](https://github.com/anilkeshwani/tessera/blob/main/AGENTS.md) · [CI workflow](https://github.com/anilkeshwani/tessera/blob/main/.github/workflows/ci.yml) · [Startup budget document](https://github.com/anilkeshwani/tessera/blob/main/docs/STARTUP_BUDGET.md) · [Startup bundle budget](https://github.com/anilkeshwani/tessera/blob/main/scripts/check_bundle_budget.mjs)
