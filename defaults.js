"use strict";

// Shared by the background script and the settings page.
const DEFAULT_SETTINGS = Object.freeze({
  // Background tabs that were not visited for this long get unloaded (discarded).
  idleMinutes: 5,
  keepPinned: true,
  keepAudible: true,
});
const MIN_IDLE_MINUTES = 1;
const MAX_IDLE_MINUTES = 1440;

async function loadSettings() {
  const stored = await browser.storage.local.get(DEFAULT_SETTINGS);
  const idleMinutes = Math.round(Number(stored.idleMinutes));
  const valid = Number.isFinite(idleMinutes) && idleMinutes >= MIN_IDLE_MINUTES && idleMinutes <= MAX_IDLE_MINUTES;
  return {
    idleMinutes: valid ? idleMinutes : DEFAULT_SETTINGS.idleMinutes,
    keepPinned: stored.keepPinned !== false,
    keepAudible: stored.keepAudible !== false,
  };
}
