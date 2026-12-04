---
title: "Plugins and API"
description: "Install reviewed plugins and use Tessera plugin API version 1."
order: 7
---

Tessera exposes its own plugin API, version 1. Plugins run JavaScript with access to vault files, the page and the network. Plugins are off by default.

## Enable a plugin

1. Open Settings, Plugins.
2. Use Install from files and select `manifest.json` and `main.js` together, or install a sample plugin.
3. Turn on Enable plugins and read the confirmation.
4. Turn on the installed plugin and approve its files on this device.

A Northlight plugin could add a command that opens the tasting checklist. Use a dedicated demo vault while developing it.

Approval records hashes of `main.js` and `manifest.json` on the device. Synced vault settings cannot grant approval. Changed files show Changed, needs review and require Approve and enable. If device trust storage is unavailable, plugins stay off.

> [!warning]
> Plugins are not sandboxed. Approving a plugin lets its code read, change or delete vault files and use the network. Review the code before enabling it.

## Package a plugin

A plugin lives in `.tessera/plugins/<id>/`. Its manifest requires `id`, `name`, `version`, `minAppVersion`, `description` and `author`. Optional `isDesktopOnly` is informational. The folder name must match the ID, which uses lowercase letters, digits, hyphens and `_` characters and starts with a letter or digit.

```json
{
  "id": "northlight-checklist",
  "name": "Northlight checklist",
  "version": "1.0.0",
  "minAppVersion": "0.1.0",
  "description": "Opens the roasting checklist.",
  "author": "Northlight"
}
```

`main.js` can default-export an object, class or factory with `onload(api)` and optional `onunload()`. CommonJS-style scripts using `module.exports` are accepted too.

```js
module.exports = {
  onload(api) {
    api.addCommand({
      id: 'open',
      name: 'Open roasting checklist',
      run: () => api.workspace.openFile('Recipes/Roasting checklist.md'),
    });
  },
};
```

The command becomes `northlight-checklist:open`, displayed as Northlight checklist: Open roasting checklist.

## API identity and lifecycle

| Member | Contract |
| --- | --- |
| `apiVersion`, `appVersion` | API number and app version string |
| `manifest`, `dir`, `isMobile` | Plugin manifest, vault-relative folder and phone-layout state |
| `app` | Full unversioned app object; its interfaces can change |
| `addCommand({id, name, icon?, hotkeys?, run?, check?})` | Prefixes the command ID and name with the plugin identity |
| `addCleanup(fn)` | Runs after `onunload`, in reverse registration order |
| `registerInterval(fn, ms)` | Interval removed on unload |
| `registerDomEvent(target, type, fn, opts?)` | DOM listener removed on unload |
| `notice(message, {timeout?, kind?})` | Notice with kind `info` or `error` |

A command's `check(true)` reports availability; `check(false)` runs its conditional action. Use `run` for an unconditional action. API registrations are removed on unload even if teardown throws. A load that exceeds 10 seconds fails.

## Data and settings

| Member | Contract |
| --- | --- |
| `loadData()` | Read parsed `data.json`, or null when missing or invalid |
| `saveData(data)` | Replace `data.json` with JSON |
| `addSettingTab(fields, {title?})` | Add one schema-based settings tab |
| `settings.get(key)` | Stored value, field default or undefined |
| `settings.set(key, value)` | Store a value in the plugin's `settings.json` |
| `settings.onChange(fn)` | Subscribe to setting changes |

Each field requires `key`, `name`, `type` and `default`, with optional `description`. Types are `toggle`, `text`, `number` and `select`. Text accepts `placeholder`; number accepts `min`, `max` and `step`; select requires an `options` array of value/label pairs.

## Vault and metadata

| Member | Contract |
| --- | --- |
| `vault.read(path)` | Read text asynchronously |
| `vault.write(path, text)` | Create or overwrite; create parent folders |
| `vault.create(path, text?)` | Create; reject an existing file |
| `vault.exists(path)` | Synchronous index check |
| `vault.delete(path)` | Use trash and confirmation settings; resolve to deletion success |
| `vault.rename(path, newPath)` | Rename or move with link updates |
| `vault.markdownFiles()`, `vault.files()` | Arrays of paths |
| `vault.createNote({name?, folder?, content?})` | Create using note-location preferences; resolve to path |
| `metadata.getCache(path)` | Parsed headings, links, embeds, tasks, properties and counts, or undefined |
| `metadata.tags(path)` | Tags with leading `#` |
| `metadata.resolve(linkText, sourcePath)` | Resolved vault path or null |
| `metadata.backlinks(path)` | Source-note paths |
| `metadata.tagCounts()` | Map of tag to note count |
| `metadata.ready` | Promise for the first index pass |

Paths are vault-relative with `/` separators. Dot folders are outside the vault index. Wait for `metadata.ready` before relying on initial caches.

## Workspace and rendering

| Member | Contract |
| --- | --- |
| `workspace.activeFile()` | Focused path or null |
| `workspace.activeEditor()` | Editing Markdown handle or null |
| `workspace.openFile(path, {target?})` | Target: `current`, `tab`, `split-right` or `split-down` |
| `workspace.openView(type)` | Open a full registered plugin view type |
| `workspace.registerView(def)` | Register `plugin:<id>:<type>` |
| `workspace.registerPane(def)` | Register `plugin:<id>:<id>` in the left or right sidebar |
| `workspace.revealPane(id)` | Reveal a plugin pane by its local ID |
| `workspace.addRibbonAction(action)` | Add an action with ID, title, icon and click handler |
| `workspace.addStatusBarItem({order?})` | Item with `el`, `setText`, `setTitle` and `remove` |
| `registerCodeBlockProcessor(lang, fn)` | Render a case-insensitive fenced language, overriding its built-in handler |
| `registerPostProcessor(fn)` | Process a rendered section |

View definitions require `type`, `title`, `icon` and `mount`, with optional `extensions`. Pane definitions require `id`, `title`, `icon`, `side` and `mount`, with optional `order`. A mount receives the container and context, and can return cleanup. View context supplies `file`, `state` and `addCleanup`.

Processors receive a source string for code blocks, a container and context. Post-processors receive the container and context. Render context supplies `sourcePath`, `addCleanup(fn)` and `getSectionInfo(el)`. Status items are hidden in the phone layout.

## Events and limits

| Event | Arguments |
| --- | --- |
| `vault:create`, `vault:modify`, `vault:delete` | `path` |
| `vault:rename` | `path`, `oldPath` |
| `metadata:changed` | `path` |
| `metadata:resolved` | None |
| `workspace:active-file` | Path or null |

`api.on(name, fn)` returns an unsubscribe function; subscriptions also end on unload. Vault events exclude dot folders.

The API has no remote installer or updater and no compatibility with Obsidian plugins. It has no dedicated custom explorer-menu or editor-extension registration API. Plugins can reach the active editor's CodeMirror instance, and `api.app` exposes unversioned internals.

## Related

- [[0.1/reference/privacy-and-network|Privacy and network]]
- [[0.1/reference/settings|Settings]]
- [[0.1/appearance/css-snippets|CSS snippets]]
