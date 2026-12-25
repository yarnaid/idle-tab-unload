"use strict";

const form = document.getElementById("settings");
const idleMinutes = document.getElementById("idleMinutes");
const keepPinned = document.getElementById("keepPinned");
const keepAudible = document.getElementById("keepAudible");
const statusLine = document.getElementById("status");

async function show() {
  const settings = await loadSettings();
  idleMinutes.value = settings.idleMinutes;
  keepPinned.checked = settings.keepPinned;
  keepAudible.checked = settings.keepAudible;
}

// Settings are saved as soon as a valid value is entered, there is no save button.
async function save() {
  if (!form.checkValidity()) {
    statusLine.textContent = `Enter a whole number from ${MIN_IDLE_MINUTES} to ${MAX_IDLE_MINUTES}.`;
    return;
  }
  await browser.storage.local.set({
    idleMinutes: Number(idleMinutes.value),
    keepPinned: keepPinned.checked,
    keepAudible: keepAudible.checked,
  });
  statusLine.textContent = "Saved.";
}

form.addEventListener("change", () => save().catch(console.error));
form.addEventListener("submit", (event) => event.preventDefault());
show().catch(console.error);
