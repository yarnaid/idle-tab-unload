"use strict";

// Background tabs that were not visited for this long get unloaded (discarded).
const IDLE_MINUTES = 5;
// How often the tab list is checked.
const CHECK_PERIOD_MINUTES = 1;
const ALARM_NAME = "idle-tab-sweep";

// A tab that shares camera, microphone or screen is in a call and must stay loaded.
function isSharing(tab) {
  const sharing = tab.sharingState;
  return Boolean(sharing && (sharing.camera || sharing.microphone || sharing.screen));
}

async function sweep() {
  const cutoff = Date.now() - IDLE_MINUTES * 60 * 1000;
  // Without the "tabs" permission this returns tab state only: no URLs, no titles.
  const tabs = await browser.tabs.query({ active: false, pinned: false, audible: false, discarded: false });
  const stale = tabs
    .filter((tab) => tab.lastAccessed < cutoff && tab.autoDiscardable !== false && !isSharing(tab))
    .map((tab) => tab.id);
  if (stale.length > 0) {
    await browser.tabs.discard(stale);
  }
}

async function ensureAlarm() {
  if (!(await browser.alarms.get(ALARM_NAME))) {
    browser.alarms.create(ALARM_NAME, { periodInMinutes: CHECK_PERIOD_MINUTES });
  }
}

browser.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    sweep().catch(console.error);
  }
});

// Alarms do not survive a browser restart, and these listeners make the browser start this script again.
browser.runtime.onStartup.addListener(ensureAlarm);
browser.runtime.onInstalled.addListener(ensureAlarm);
ensureAlarm();
