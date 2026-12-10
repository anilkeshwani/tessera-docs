---
title: Testing
description: See what the Tessera 0.6.0 unit, browser and Electron test suites cover and which platforms they exercise.
order: 3
---

Tessera tests core behavior separately from browser interactions and native macOS integration. The source separates tests by the environment they exercise. The table describes coverage in the source; it does not report a test run.

| Suite | Coverage examples |
| --- | --- |
| Unit, `tests/unit/**/*.test.ts` | Markdown parsing, shared documents, metadata, databases, Git commands, sync merging, tasks, encryption and read aloud |
| Browser, `tests/e2e/**/*.spec.ts` | Editor interactions, embeds, databases, graph controls, Home, the PDF reader, diagrams, keyboard shortcuts and layouts |
| Electron, `tests/e2e-electron/**/*.spec.ts` | Native app workflows, Source control, Git history, links from other apps, read aloud helpers, packaged app and performance scenarios |
| Real SSH, `tests/real-ssh/` | The remote vault client against a real host; run on request, not by the default command |

## Unit and browser checks

Vitest runs the unit suite in a Node environment. Test fixtures exercise Markdown and file operations without requiring a real notes vault. Remote vault unit tests replace `ssh` with a local shell. The unit suite also compares each lazy feature's startup record with the real feature. The Vitest configuration also includes matching tests under `src/`; the table names the dedicated test folders.

Playwright runs browser tests with desktop Chromium and a phone-sized Chromium project. The test setup serves the built application through request interception. Browser interactions cover the rendered interface, including keyboard behavior. Performance-tagged scenarios run separately from the default browser command.

## Native integration

The Electron suite launches the real application, so it runs inside a macOS virtual machine made with Tart. `scripts/electron_tests_in_vm.sh` starts the machine, copies the checkout into it, builds the Electron bundle, checks the startup budget and runs the suite there, which keeps the windows off the developer's desktop. The browser suite uses headless Chromium and needs no virtual machine.

Native tests exercise the bridge and filesystem behavior that a browser-only run cannot cover. The packaged-app scenarios build the app inside the machine and check it, including the registration of the `obsidian://` link handler, which works only from an app bundle. The Electron performance scenario is opt-in.

A browser pass does not verify every native shell. The 0.6.0 feature list marks the mobile shells as partial, so the presence of shared tests does not establish an iOS release or an Android download.

## Continuous integration

The `CI` workflow runs on pushes to `main` and on pull requests. It installs dependencies, runs the type check and the unit suite, builds the app with test hooks and runs the browser suite in headless Chromium, leaving out the tests tagged as performance runs. It keeps the Playwright report when a run fails. A second job, the encryption interoperability gate, writes a locked vault with Tessera and decrypts it with the reference `age` binary, including with the recovery key and the password-protected key file. The Electron suite does not run in CI.

Read [[how-its-built/development-process|Development process]] for how checks fit into author review.

[Unit tests](https://github.com/anilkeshwani/tessera/tree/main/tests/unit) · [Browser tests](https://github.com/anilkeshwani/tessera/tree/main/tests/e2e) · [Electron tests](https://github.com/anilkeshwani/tessera/tree/main/tests/e2e-electron) · [Running Electron tests in a VM](https://github.com/anilkeshwani/tessera/blob/main/docs/TESTING_IN_A_VM.md) · [CI workflow](https://github.com/anilkeshwani/tessera/blob/main/.github/workflows/ci.yml) · [Vitest configuration](https://github.com/anilkeshwani/tessera/blob/main/vitest.config.ts) · [Playwright configuration](https://github.com/anilkeshwani/tessera/blob/main/playwright.config.ts)
