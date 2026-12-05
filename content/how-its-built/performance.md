---
title: Performance
description: Read startup and typing budgets from 0.1.0 alongside measurements of the benchmark build and their limits.
order: 2
---

Tessera limits startup JavaScript and loads expensive features on demand. Performance tests use synthetic vaults to catch slow interaction paths. A test budget is a target; a measured result belongs to its stated build and conditions.

## Startup bundle budgets

The 0.1.0 source's `scripts/check_bundle_budget.mjs` defines startup as the entry chunk plus every chunk it imports statically. Code loaded through `import()` falls outside this set. The script measures minified JavaScript and exits with an error when a budget is exceeded.

| Budget | Limit |
| --- | --- |
| Entry chunk, minified | 345,000 bytes |
| Entry chunk, gzip | 115,000 bytes |
| Entry plus static imports, minified | 365,000 bytes |

The startup set also rejects chunks matching heavy features or libraries, including graph views, canvas views, Mermaid, KaTeX and settings. The bundle check constrains code loaded at startup; it does not measure how much code a session eventually loads.

## Browser interaction budgets

The 0.1.0 large-vault browser test defines these budgets for its synthetic 10,000-note vault. Its typing check dispatches 40 edits into a structured 10,000-line note and forces layout for each edit. It measures synchronous dispatch plus layout, not end-to-end keyboard presentation latency.

| Check in `tests/e2e/perf_large_vault.spec.ts` | Base budget |
| --- | --- |
| Shell first paint after scripts | 300 ms |
| Explorer interactive | 1,000 ms |
| Warm metadata index ready | 1,500 ms |
| Longest startup task | 100 ms |
| Quick-switcher keystroke, maximum | 16 ms |
| Open note | 100 ms |
| Typing dispatch plus layout, p95 | 8 ms |

The timing-budget helper multiplies these base values by five on CI runners. Budgets and observed timings use different methods and should be read separately.

## Measured startup and typing

The 0.1.0 source's `docs/PERFORMANCE_FINDINGS.md` records measurements on an Apple M5 with 10 cores and 24 GB, macOS 26.6 and Electron 45.6. The benchmark uses a build of the source from 2026-12-03 at 23:33 CET. Later source changes described in the report do not turn these observations into measurements of the final release binary.

The synthetic vault has 10,000 generated notes totaling 30.9 MiB, plus benchmark fixtures. The generator uses seed 1. Cold profiles have empty IndexedDB and no V8 code cache, but the operating system's file cache was probably warm. Other builds and tests ran on the machine during measurement.

| Observation | Result | Conditions |
| --- | --- | --- |
| First note rendered | 378 ms median | From process spawn; four cold runs with a visible window |
| Cold metadata index ready | 1,329 ms median | Same four visible-window cold runs |
| Warm metadata index ready | 912 ms median | Five launches using an existing profile |
| Typical note typing | 8.8 ms median; 12.5 ms p95 | 2.8 KB, 50 lines; 60 keys per run, five runs |
| Structured 10,000-line note typing | 10.3 ms median; 16.0 ms p95 | 328 KB; 60 keys per run, five runs |
| Single 10,000-line paragraph typing | 100.9 ms median; 103.1 ms p95 | 959 KB; 60 keys per run, five runs |

Typing measurements start at keydown and end at a message-channel task after the next animation frame. Display latency comes on top. The report calculates the median from run medians and p95 across all runs.

## Limits the measurements expose

The long paragraph costs more because the Markdown parser reprocesses a large block. The report also records a median 39,217 ms to index with a hidden window at launch across three cold runs. Visible-window results do not describe that condition.

These findings guide work on scheduling, parsing and index memory. They do not establish a timing guarantee for a particular reader's vault or Mac.

[Bundle budget](https://github.com/anilkeshwani/tessera/blob/v0.1.0/scripts/check_bundle_budget.mjs) · [Large-vault browser test](https://github.com/anilkeshwani/tessera/blob/v0.1.0/tests/e2e/perf_large_vault.spec.ts) · [Timing multiplier](https://github.com/anilkeshwani/tessera/blob/v0.1.0/tests/timingBudget.ts) · [Benchmark report](https://github.com/anilkeshwani/tessera/blob/v0.1.0/docs/PERFORMANCE_FINDINGS.md) · [Synthetic vault generator](https://github.com/anilkeshwani/tessera/blob/v0.1.0/scripts/synthetic_vault_lib.mjs)
