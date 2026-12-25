"use strict";

const config = window.velinoxeSite;
const ageKey = "velinoxe-age-session";
const reset = document.querySelector("#reset-age");

for (const field of document.querySelectorAll("[data-field]")) {
  const value = config[field.dataset.field]?.trim();
  if (value) field.textContent = value;
}

const supportLink = document.querySelector("#support-link");
if (supportLink && config.supportUrl.trim()) {
  try {
    const url = new URL(config.supportUrl);
    if (url.protocol === "https:") {
      supportLink.href = url.href;
      supportLink.hidden = false;
      document.querySelector("#support-status").hidden = true;
    }
  } catch {
    // Keep the unavailable state when the URL is incomplete.
  }
}

function readChoice() {
  try { return sessionStorage.getItem(ageKey); } catch { return null; }
}

function writeChoice(choice) {
  try {
    if (choice) sessionStorage.setItem(ageKey, choice);
    else sessionStorage.removeItem(ageKey);
  } catch {
    // The current page still works when browser storage is disabled.
  }
}

const choice = readChoice();
const dialog = document.querySelector("#age-dialog");
reset.hidden = !choice;

if (dialog) {
  const presentation = document.querySelector("#presentation");
  const access = document.querySelector("#access");
  const accessStatus = document.querySelector("#access-status");
  const openGate = document.querySelector("#open-gate");

  function renderChoice(value) {
    const accepted = value === "accepted";
    presentation.hidden = !accepted;
    access.hidden = accepted;
    reset.hidden = !value;
    openGate.hidden = false;
    accessStatus.textContent = value === "declined" ? "La présentation est fermée." : "";
  }

  openGate.addEventListener("click", () => dialog.showModal());
  document.querySelector("#accept-age").addEventListener("click", () => {
    writeChoice("accepted");
    renderChoice("accepted");
    dialog.close();
    const heading = presentation.querySelector("h1");
    heading.tabIndex = -1;
    heading.focus();
  });
  document.querySelector("#decline-age").addEventListener("click", () => {
    writeChoice("declined");
    renderChoice("declined");
    dialog.close();
    openGate.focus();
  });
  reset.addEventListener("click", () => {
    writeChoice(null);
    renderChoice(null);
    openGate.focus();
    dialog.showModal();
  });
  // Restore the gate after a history navigation to a previously opened page.
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    const restoredChoice = readChoice();
    renderChoice(restoredChoice);
    if (!restoredChoice && !dialog.open) dialog.showModal();
    if (restoredChoice && dialog.open) dialog.close();
  });
  renderChoice(choice);
  if (!choice) dialog.showModal();
} else {
  reset.addEventListener("click", () => {
    writeChoice(null);
    location.assign("index.html");
  });
  window.addEventListener("pageshow", () => {
    reset.hidden = !readChoice();
  });
}
