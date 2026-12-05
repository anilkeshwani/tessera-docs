---
title: Architecture
description: Learn how Tessera 0.2.0 connects Electron processes, a Markdown vault, metadata workers and CodeMirror 6.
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
| Vault folder | Markdown notes, attachments and Tessera configuration |

The storage interface separates vault operations from the platform. macOS uses the selected folder. The web build uses the browser's private filesystem; it does not open an arbitrary folder in place through the same native bridge.

## Metadata and search

The metadata index extracts structure such as links, tags, headings and properties. It persists parsed caches in IndexedDB and checks file modification times and sizes when reopening a vault. File changes update the index so views can follow edits.

Search uses a worker and a persisted inverted index. The graph takes its connections from metadata and computes its force layout in a worker. These indexes support the files; note text remains in Markdown.

## Features and the editor

Features register against an application object that provides vault access, commands, settings and workspace services. The feature list uses lazy entry points for databases, canvas, sync and many panes. Their implementation loads on first use. KaTeX and Mermaid also load on demand.

The editor offers Live preview, Source mode and Visual editing alongside Reading view. A shared document model coordinates edits to the same note in splits and embedded editors. An embedded editor writes through the source note's document, so the host note does not hold a separate editable copy.

Read [[performance|Performance]] for the budgets that constrain startup and interaction work.

[Electron process setup](https://github.com/anilkeshwani/tessera/blob/main/electron/main.ts) · [Storage contract](https://github.com/anilkeshwani/tessera/blob/main/src/core/fs/VaultFS.ts) · [Metadata index](https://github.com/anilkeshwani/tessera/blob/main/src/core/metadata/index.ts) · [Lazy feature registry](https://github.com/anilkeshwani/tessera/blob/main/src/features/lazyFeatures.ts) · [Shared editor documents](https://github.com/anilkeshwani/tessera/blob/main/src/editor/doc/registry.ts)
