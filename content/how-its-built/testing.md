---
title: Testing
description: See what the Tessera 0.2.0 unit, browser and Electron test suites cover and which platforms they exercise.
order: 3
---

Tessera tests core behavior separately from browser interactions and native macOS integration. The source separates tests by the environment they exercise. The table describes coverage in the source; it does not report a test run.

| Suite | Coverage examples |
| --- | --- |
| Unit, `tests/unit/**/*.test.ts` | Markdown parsing, shared documents, metadata, databases, Git commands and sync merging |
| Browser, `tests/e2e/**/*.spec.ts` | Editor interactions, embeds, databases, graph controls, keyboard shortcuts and layouts |
| Electron, `tests/e2e-electron/**/*.spec.ts` | Native app workflows, Source control, Git history, packaged app and performance scenarios |

## Unit and browser checks

Vitest runs the unit suite in a Node environment. Test fixtures exercise Markdown and file operations without requiring a real notes vault. The Vitest configuration also includes matching tests under `src/`; the table names the dedicated test folders.

Playwright runs browser tests with desktop Chromium and a phone-sized Chromium project. The test setup serves the built application through request interception. Browser interactions cover the rendered interface, including keyboard behavior. Performance-tagged scenarios run separately from the default browser command.

## Native integration

The Electron suite launches the application in a graphical session. Native tests exercise the bridge and filesystem behavior that a browser-only run cannot cover. The packaged-app scenario checks the built application; the Electron performance scenario is opt-in.

A browser pass does not verify every native shell. The 0.2.0 feature list marks the mobile shells as partial, so the presence of shared tests does not establish an iOS release or an Android download.

Read [[development-process|Development process]] for how checks fit into author review.

[Unit tests](https://github.com/anilkeshwani/tessera/tree/main/tests/unit) · [Browser tests](https://github.com/anilkeshwani/tessera/tree/main/tests/e2e) · [Electron tests](https://github.com/anilkeshwani/tessera/tree/main/tests/e2e-electron) · [Vitest configuration](https://github.com/anilkeshwani/tessera/blob/main/vitest.config.ts) · [Playwright configuration](https://github.com/anilkeshwani/tessera/blob/main/playwright.config.ts)
