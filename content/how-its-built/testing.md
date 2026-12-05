---
title: Testing
description: See what the Tessera 0.1.0 unit, browser and Electron test suites cover and how their file counts are defined.
order: 3
---


Tessera tests core behavior separately from browser interactions and native macOS integration. The 0.1.0 source contains the following test files. These counts describe files, not test cases or passing results from a run of the app suites.

| Suite | Files in the release source | Coverage examples |
| --- | --- | --- |
| Unit, `tests/unit/**/*.test.ts` | 115 | Markdown parsing, shared documents, metadata, databases, Git commands and sync merging |
| Browser, `tests/e2e/**/*.spec.ts` | 59 | Editor interactions, embeds, databases, graph controls, keyboard shortcuts and layouts |
| Electron, `tests/e2e-electron/**/*.spec.ts` | 7 | Native app workflows, Source control, Git history, packaged app and performance scenarios |

## Unit and browser checks

Vitest runs the unit suite in a Node environment. Test fixtures exercise Markdown and file operations without requiring a real notes vault. The Vitest configuration also includes matching tests under `src/`; the table counts only the named test folder.

Playwright runs browser tests with desktop Chromium and a phone-sized Chromium project. The test setup serves the built application through request interception. Browser interactions cover the rendered interface, including keyboard behavior. Performance-tagged scenarios run separately from the default browser command.

## Native integration

The Electron suite launches the application in a graphical session. Native tests exercise the bridge and filesystem behavior that a browser-only run cannot cover. The packaged-app scenario checks the built application; the Electron performance scenario is opt-in.

A browser pass does not verify every native shell. The 0.1.0 feature list marks the mobile shells as partial, so the presence of shared tests does not establish an iOS release or an Android download.

Read [[development-process|Development process]] for how checks fit into author review.

[Unit tests](https://github.com/anilkeshwani/tessera/tree/v0.1.0/tests/unit) · [Browser tests](https://github.com/anilkeshwani/tessera/tree/v0.1.0/tests/e2e) · [Electron tests](https://github.com/anilkeshwani/tessera/tree/v0.1.0/tests/e2e-electron) · [Vitest configuration](https://github.com/anilkeshwani/tessera/blob/v0.1.0/vitest.config.ts) · [Playwright configuration](https://github.com/anilkeshwani/tessera/blob/v0.1.0/playwright.config.ts)
