---
title: Architecture
description: Learn how Tessera 0.6.0 connects Electron processes, a Markdown vault, metadata workers and CodeMirror 6.
order: 1
---

Tessera keeps note files in the vault and builds indexes that help the interface navigate them. A shared TypeScript core connects storage, metadata, commands and the workspace. Solid renders the interface and CodeMirror 6 edits Markdown.

## Processes and storage

The Electron main process opens windows and handles native filesystem access. A sandboxed preload exposes a limited bridge to the renderer. The renderer has context isolation enabled and Node integration disabled, so it requests native operations through that bridge.

| Part | Responsibility |
| --- | --- |
| Electron main process | Vault registry, filesystem operations, folder watching and native Git |
| Preload bridge | Forward defined requests and events between the renderer and main process |
| Renderer | Solid interface, workspace, editor and feature coordination |
| Workers | Parse metadata, search note content and compute graph layout |
| Helper processes | Run read aloud voice engines outside the app, and a small Node server on a remote host for remote vaults |
| Vault folder | Markdown notes, attachments and Tessera configuration |

The storage interface separates vault operations from the platform. macOS uses the selected folder. The web build uses the browser's private filesystem; it does not open an arbitrary folder in place through the same native bridge.

A remote vault is a folder on another machine that the macOS app opens over SSH. The main process runs the reader's own `ssh` binary, which starts a small Node server on the host. The two sides exchange framed messages over the SSH session, and the server reads, writes and watches files and runs Git there. The editor, indexes and search stay on the local machine. Remote vaults are partial: they offer no built-in Sync and no Git worktree changes.

The main process also receives links from other apps (`obsidian://` and `tessera://`) and routes them to the matching vault.

## Metadata and search

The metadata index extracts structure such as links, tags, headings and properties. It persists parsed caches in IndexedDB and checks file modification times and sizes when reopening a vault. File changes update the index so views can follow edits.

Search uses a worker and a persisted inverted index. The graph takes its connections from metadata and computes its force layout in a worker. These indexes support the files; note text remains in Markdown.

## Features and the editor

Features register against an application object that provides vault access, commands, settings and workspace services. Each feature has a small manifest record that registers its commands, views and settings tab at startup. The feature's implementation sits behind a dynamic import and loads on first use. Databases, canvas, sync, Home, Tasks, the PDF reader, diagrams, read aloud and encryption follow this pattern. KaTeX and Mermaid also load on demand. [[how-its-built/performance|Performance]] gives the startup limits that this split keeps.

The editor offers Live preview, Source mode and Visual editing alongside Reading view. A shared document model coordinates edits to the same note in splits and embedded editors. An embedded editor writes through the source note's document, so the host note does not hold a separate editable copy.

## Newer features

The PDF reader is built on Mozilla PDF.js, which parses PDFs in a web worker. Annotations live in a Markdown note beside the PDF, so the PDF file is never rewritten.

The diagram editor draws with the open-source draw.io engine inside a sandboxed frame that the app drives over a message channel. Tessera supplies the toolbar, shape library and panels around it. The frame has no network access.

Read aloud runs voice engines either in the page or, for desktop engines, in a separate helper process. The main process starts the helper with a minimal environment and, on macOS, inside a sandbox that denies networking. The renderer sends only an engine id, text and a voice id.

Encrypted notes and locked folders use the open `age` format through the `age-encryption` library. Tessera implements no cryptographic primitive of its own. Encryption is experimental and works in local desktop and browser vaults.

Read [[how-its-built/performance|Performance]] for the budgets that constrain startup and interaction work.

[Electron process setup](https://github.com/anilkeshwani/tessera/blob/main/electron/main.ts) · [Storage contract](https://github.com/anilkeshwani/tessera/blob/main/src/core/fs/VaultFS.ts) · [Metadata index](https://github.com/anilkeshwani/tessera/blob/main/src/core/metadata/index.ts) · [Lazy feature registry](https://github.com/anilkeshwani/tessera/blob/main/src/features/lazyFeatures.ts) · [Remote vault transport](https://github.com/anilkeshwani/tessera/tree/main/electron/remote) · [Remote vault server](https://github.com/anilkeshwani/tessera/tree/main/server) · [Read aloud helper host](https://github.com/anilkeshwani/tessera/blob/main/electron/readAloud/helperHost.ts) · [Shared editor documents](https://github.com/anilkeshwani/tessera/blob/main/src/editor/doc/registry.ts)
