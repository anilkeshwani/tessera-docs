---
title: "Read aloud"
description: "Listen to a note, a section, a selection or the text from the cursor with a voice that runs on your device, and follow the spoken sentence in the note."
order: 30
---

Read aloud speaks a note with a voice installed on your device and highlights the sentence being spoken. The note's text stays on the device. Read aloud is a feature that is on by default and can be switched off in Settings, Feature toggles.

## What it reads

Read aloud works on Markdown notes. You choose how much to read when you start.

| Reads | Start it with |
| --- | --- |
| The whole note, from the top | Read aloud: read note from the top, or Read aloud in the note's menu in the file explorer |
| From the cursor to the end | Read aloud: read from cursor |
| The current section | Read aloud: read current section |
| The selection | Read aloud: read selection |
| From a point you click | Right-click the note text in the desktop app and choose Read Aloud from Here or Read Section Aloud |

The commands run from the command palette ([[navigating/command-palette|Command palette]]). Read aloud: read from cursor and Read aloud: read current section need an open editor. Read aloud: read selection appears only while text is selected. A selection inside one sentence reads only the selected words. A selection that spans sentences reads every sentence it touches. With text selected, the right-click menu in the desktop app offers Read Selection Aloud.

Press <kbd>Cmd+K A</kbd> (Windows and Linux: <kbd>Ctrl+K A</kbd>) to play or pause. When nothing is being read, the key starts reading from the cursor, or from the top when the note has no cursor. The command is Read aloud: play or pause.

## Where it is available

Read aloud uses the speech voices the platform already has. The macOS app, the web app and the iOS and Android apps read through the speech synthesis of the app's web view or browser, which hands over the voices installed on the device. The iOS and Android apps add no voices of their own, so whether reading works there depends on the voices the device exposes. Voices that the system marks as network voices are left out of the list.

When the device has no on-device voice, nothing is read. A browser that offers speech synthesis but no installed voice leaves the player paused with "Press play to try again. Could not start System voices: No on-device voices are installed." A browser without speech synthesis shows the notice "No speech engine is available here. This browser has no on-device voices."

## The player

A small player appears at the bottom of the window while something is read and disappears when reading stops. It stays in place when you switch tabs or notes, so reading continues while you work elsewhere.

| Control | What it does |
| --- | --- |
| Note title | Takes you back to the note being read. When the note is already open, it scrolls to the sentence being read. |
| Previous sentence, Next sentence | Moves one sentence back or forward |
| Pause, Resume | Pauses and resumes |
| Progress | Shows the sentence count and the time left |
| Speed | Opens a list of speeds from 0.75x to 3x. The voice keeps its pitch. |
| Voice | Opens the voices of the chosen engine |
| Back to reading position | Appears after you scroll away from the sentence being read. It scrolls back and follows again. |
| Shrink to the status bar | Reduces the player to an item in the status bar. The item shows the time left, and clicking it brings the player back. |
| Stop reading | Ends reading and removes the player |

Every control has a command for the keyboard: Read aloud: stop, next sentence, previous sentence, speed up, slow down and go to the note being read. Keyboard focus moves between the player's buttons with <kbd>Left</kbd> and <kbd>Right</kbd>, <kbd>Space</kbd> toggles play, <kbd>-</kbd> and <kbd>=</kbd> change speed and <kbd>Escape</kbd> returns focus to the note.

Changing the voice while reading restarts the current sentence with the new voice. A paused reading stays paused.

If you edit the note while it is read, the reading follows the change. Sentences you did not touch keep their place, and the sentence being spoken finishes as it was before reading continues after it.

## The highlight and jumping

The sentence being spoken is highlighted in Live preview, Source mode and Reading view, and the note scrolls to keep it in sight. Scrolling by hand stops the scrolling until you choose Back to reading position. In Settings, Read aloud, Highlight the sentence and Follow the reading position turn each behavior off.

Click a sentence in Reading view to continue from it. In the editor, hold <kbd>Option</kbd> (Windows and Linux: <kbd>Alt</kbd>) and click the sentence.

## What is skipped or rewritten

Tessera prepares the text before a voice speaks it, so the voice hears sentences and not Markdown.

| In the note | Spoken as |
| --- | --- |
| Properties block | Skipped. The `title` property is read first when you turn that setting on. |
| Heading | Its text, then a pause |
| List item | Its text. Numbered items start with First, Second and so on up to Tenth, then Number 11. |
| Callout | The type and title ("Warning: Title."), then the body |
| Link or wikilink | The link text or alias, never the address. A bare web address speaks its domain. |
| Embed or image | "Embedded note: Name." or "Image: alt text." |
| Tag | The words, so `#coffee/roasting` speaks "coffee roasting" |
| Emphasis, bold, highlight, strikethrough | The text without marks |
| Code block | "Code block, Python, 12 lines." The code itself is read only when you turn that on. |
| Math | "equation", or the formula source when you turn that on |
| Table | Read row by row as "Header: cell; Header: cell" for up to 8 rows and 5 columns. Larger tables are announced and skipped. |
| Comments (`%%...%%`), block IDs, emoji | Skipped |
| Footnote markers | Never read. Footnote text is read when you turn that on. |
| Share buttons, navigation lists and photo credits left by web clipping | Skipped |

Numbers and abbreviations are expanded for English: `$4.2M` is spoken as "four point two million dollars" and `Q3` as "Q three". A voice that handles this itself can have the expansion turned off in settings. NeuTTS Mini 1 reads numbers, dates and symbols itself in each of its languages, so the expansion is off for it. Sentence splitting does not break after common abbreviations, inside decimals or after initials.

## Choose a voice

Run Read aloud: choose voice to pick a voice from the command palette, or open the voice list in the player. Voices come from the system and show a quality note such as Enhanced or Premium when the system gives one. English voices are listed first. Settings, Read aloud also has a Voice list and a default Speed and Volume.

## Settings

Settings, Read aloud has these options. Preferences are stored per vault.

| Setting | Effect | Default |
| --- | --- | --- |
| Voice | The voice for the chosen engine | System voice |
| Speed | The starting speed, 0.75x to 3x | 1x |
| Volume | Relative to the system volume | Full |
| Expand numbers and abbreviations | Rewrites numbers, currencies and abbreviations as words | On |
| Highlight the sentence | Marks the sentence being read | On |
| Follow the reading position | Scrolls the note along | On |
| Tables | Automatic, Read row by row or Skip | Automatic |
| Read code blocks | Reads code instead of announcing the block | Off |
| Read math | Reads formulas instead of saying "equation" | Off |
| Read footnotes | Reads footnote text where it is written | Off |
| Say "Section" before headings | Adds the cue before each heading | Off |
| Say "done" or "to do" before tasks | Adds the cue before each task | Off |
| Read the title property first | Reads the `title` property before the body | Off |
| Skip web clipping leftovers | Drops share buttons and similar clutter | On |

## Privacy

Everything runs on the device. Tessera sends no note text to the network, and the audio exists only in memory while reading. Tessera bundles no speech model. Read aloud uses the voices that your system already provides unless you download a neural voice, and the only network requests are for that download, which starts when you ask for it.

## Neural voices on macOS

Neural voices are a trial, and their quality has not been rated. The system voices stay the default.

Since 0.6.1 the macOS app can download the Phonon voice. Open Settings, Read aloud, Neural voices and choose Phonon. A dialog names the source on Hugging Face, the size (72 MB) and the license before anything is downloaded. Each file is checked against its SHA-256 checksum, and the voice then runs inside the app. Remove deletes the files again.

Since 0.9.0 the app can also download NeuTTS Mini 1 (Neuphonic) on Apple silicon Macs. It has 13 voices in English, German, Spanish, French, Italian and Portuguese, and each voice speaks its own language. Intel Macs list it as "Not for this Mac".

The model is gated, so set up your Hugging Face login before the download:

1. Accept the terms on the [model page](https://huggingface.co/neuphonic/neutts-mini-1).
2. Run `hf auth login` in a terminal.
3. Open Settings, Read aloud, Neural voices and choose NeuTTS Mini 1.

A dialog names both sources before the 89 MB download: the model on Hugging Face and the maker's `neutts` package on PyPI. Tessera reads the saved login or `HF_TOKEN`, sends it to huggingface.co only and does not store it. The voice needs no voice lab folder and no Python, and it runs in a sandboxed helper process that has no network access. The model and its library are under the NeuTTS Open License 1.1, which allows commercial use only by organizations with less than 1 million US dollars of annual revenue.

The other engines in the list need a voice lab folder that you set up yourself and add in Settings, Read aloud. Each of them runs in a sandboxed helper process that has no network access.

## Limits

- Read aloud works on Markdown notes. It does not read PDFs, canvases or databases.
- Number and abbreviation expansion is for English only.
- The highlight marks a whole sentence. Word-by-word highlighting does not exist.
- The system voices speak at their own rate, so a change of speed or a pause restarts the current sentence.
- There is no sleep timer.

## Related

- [[navigating/command-palette|Command palette]]
- [[editing/editor-modes|Editor modes]]
- [[reference/keyboard-shortcuts|Keyboard shortcuts]]
- [[reference/privacy-and-network|Privacy and network]]
