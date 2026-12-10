---
title: Performance
description: Read startup and typing budgets from 0.6.0 alongside measurements of the benchmark build and their limits.
order: 2
---

Tessera limits startup JavaScript and loads every feature on demand. Performance tests use synthetic vaults to catch slow interaction paths. A test budget is a target; a measured result belongs to its stated build and conditions.

## Startup bundle budgets

The source's `scripts/check_bundle_budget.mjs` defines startup as the entry chunk plus every chunk it imports statically. Code loaded through `import()` falls outside this set. The script measures minified JavaScript and exits with an error when a budget is exceeded.

| Budget | Limit |
| --- | --- |
| Entry chunk, minified | 345,000 bytes |
| Entry chunk, gzip | 115,000 bytes |
| Entry plus static imports, minified | 365,000 bytes |

The startup set also rejects chunks matching heavy features or libraries, including graph views, canvas views, Git, Mermaid, KaTeX, layout libraries, the search and indexer workers and settings. The bundle check constrains code loaded at startup; it does not measure how much code a session eventually loads.

`docs/STARTUP_BUDGET.md` adds two checks. A browser test limits the web build's entry chunk to 113,500 bytes gzip, and a service-worker test requires the web build to precache fewer than 250 files. The document states that a limit is not raised; a feature makes room instead.

## Lazy features

Code belongs in the entry chunk only when the first frame or first keystroke needs it: the shell, the file explorer, tabs, vault loading, the metadata cache, layout restore and the keymap engine. Each feature adds one manifest record with its command ids, hotkeys, views and settings tab, and its implementation loads on first use. Text that the first frame does not show, such as palette names and settings tab titles, loads right after it. The web service worker caches the shell, the editor and every built-in feature for offline use, and keeps chunks made only of third-party packages in a lazy folder that is cached on first use.

On 2026-12-10 the same document records an entry chunk of 103,170 bytes gzip on the web and 104,018 in Electron, and 218 precached files.

## Browser interaction budgets

The large-vault browser test defines these budgets for its synthetic 10,000-note vault. Its typing check dispatches 40 edits into a structured 10,000-line note and forces layout for each edit. It measures synchronous dispatch plus layout, not end-to-end keyboard presentation latency.

| Check in `tests/e2e/perf_large_vault.spec.ts` | Base budget |
| --- | --- |
| Shell first paint after scripts | 300 ms |
| Explorer interactive | 1,000 ms |
| Warm metadata index ready | 1,500 ms |
| Longest startup task | 100 ms |
| Quick-switcher keystroke, maximum | 16 ms |
| Search for a common word | 200 ms |
| Search for a rare word | 200 ms |
| Open note | 100 ms |
| Typing dispatch plus layout, p95 | 8 ms |

The timing-budget helper multiplies these base values by five on CI runners. Budgets and observed timings use different methods and should be read separately.

## Measured startup and typing

The source's `docs/PERFORMANCE_FINDINGS.md` records measurements on an Apple M5 with 10 cores and 24 GB, macOS 26.6 and Electron 45.6. The benchmark uses a build of the source from 2026-12-03 at 23:33 CET. These observations predate the features added in later releases and are not measurements of the 0.6.0 binary.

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

[Bundle budget](https://github.com/anilkeshwani/tessera/blob/main/scripts/check_bundle_budget.mjs) · [Large-vault browser test](https://github.com/anilkeshwani/tessera/blob/main/tests/e2e/perf_large_vault.spec.ts) · [Timing multiplier](https://github.com/anilkeshwani/tessera/blob/main/tests/timingBudget.ts) · [Benchmark report](https://github.com/anilkeshwani/tessera/blob/main/docs/PERFORMANCE_FINDINGS.md) · [Synthetic vault generator](https://github.com/anilkeshwani/tessera/blob/main/scripts/synthetic_vault_lib.mjs)
