---
title: "Audio recording"
description: "Record microphone audio and save it as a vault attachment."
order: 18
---

Audio recorder saves microphone audio as a vault attachment. Enable Audio recorder in Settings, Feature toggles and reopen the vault to use it.

1. Open `Meetings/Tasting review.md` in an editing mode.
2. Run Audio recorder: Start recording.
3. Grant microphone permission when the platform asks.
4. Record the fictional tasting agenda.
5. Run Audio recorder: Stop recording, or select the recording status control.

## Find the recording

The recorder saves a timestamp-named file through your attachment-location settings. If the original note still has the active editor, Tessera inserts an embed there. Otherwise it reports the saved attachment path.

The recording format depends on the platform's MediaRecorder support: WebM, M4A or Ogg. Deleting the embed leaves the audio file in the vault.

## Resolve permission errors

If access is blocked, allow the microphone in the system or browser settings and try again. The feature reports when no microphone or supported recording format is available. Recording requires microphone support in the running shell.

## Related

- [[0.1/editing/attachments|Attachments]]
- [[0.1/reference/privacy-and-network|Privacy and network]]
