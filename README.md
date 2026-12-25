# Idle Tab Unload

A tiny add-on for Firefox and Zen Browser that unloads background tabs you have not visited for 5 minutes.
Unloaded tabs stay in the tab bar and load again when you open them.

## What it does

Once a minute the add-on unloads (discards) every tab that

- is not the active tab of its window,
- is not pinned,
- is not playing audio,
- is not sharing the camera, the microphone or the screen,
- was last visited more than 5 minutes ago.

To keep a tab loaded, pin it.

## Privacy

The only permission is `alarms`. The add-on does not request the `tabs` permission, so it cannot read
the addresses or titles of your tabs. It makes no network requests and stores nothing.

## Install

- Temporary, until the browser restarts: open `about:debugging#/runtime/this-firefox`, choose
  "Load Temporary Add-on" and select `manifest.json`.
- Permanent: the add-on is not published on addons.mozilla.org yet.

## Configuration

There is no settings page. To use another timeout, change `IDLE_MINUTES` in `background.js`.

## Known limitations

- In Zen split view a visible but inactive tab can be unloaded.
- A background tab that keeps working without sound, for example a chat that is still generating an answer,
  is unloaded like any other tab. Pin it to protect it.
- Requires Firefox 142 or newer, or a Zen Browser build based on it.
