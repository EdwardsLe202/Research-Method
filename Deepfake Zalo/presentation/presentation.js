"use strict";

const slides = [...document.querySelectorAll(".slide")];
const stage = document.querySelector(".stage");
const deck = document.querySelector(".deck");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const counter = document.querySelector("#slide-counter");
const progress = document.querySelector(".progress span");
const contentsDialog = document.querySelector("#contents-dialog");
const notesDialog = document.querySelector("#notes-dialog");
const notesHeading = document.querySelector("#notes-heading");
const notesContent = document.querySelector("#notes-content");
const fullScreen = document.querySelector("#fullscreen-button");
const slideList = document.querySelector("#slide-list");
let current = 0;

function indexFromHash() {
  const requested = Number(/^#slide-(\d+)$/.exec(location.hash)?.[1]);
  return requested >= 1 && requested <= slides.length ? requested - 1 : 0;
}

const slideLinks = slides.map((slide, index) => {
  const row = document.createElement("li");
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = slide.dataset.title;
  button.addEventListener("click", () => {
    contentsDialog.close();
    showSlide(index);
  });
  row.append(button);
  slideList.append(row);
  return button;
});

function showSlide(index, updateUrl = true) {
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((slide, position) => { slide.hidden = position !== current; });
  slideLinks.forEach((link, position) => {
    if (current === position) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
  previous.disabled = current === 0;
  next.disabled = current === slides.length - 1;
  counter.textContent = `${current + 1} / ${slides.length}`;
  progress.style.width = `${100 * (current + 1) / slides.length}%`;
  stage.scrollTop = 0;
  if (updateUrl) location.replace(`#slide-${current + 1}`);
}

function resize() {
  const scale = Math.min((stage.clientWidth - 18) / 1280, (stage.clientHeight - 12) / 720);
  deck.style.setProperty("--scale", Math.max(0.02, scale));
}

function openNotes() {
  const slide = slides[current];
  notesHeading.textContent = `Notes / Slide ${current + 1}`;
  notesContent.replaceChildren(slide.querySelector("template").content.cloneNode(true));
  notesDialog.showModal();
  notesDialog.scrollTop = 0;
}

function toggleFullScreen() {
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  else document.documentElement.requestFullscreen().catch(() => {});
}

document.querySelector("#contents-button").addEventListener("click", () => contentsDialog.showModal());
document.querySelector("#notes-button").addEventListener("click", openNotes);
fullScreen.hidden = !document.fullscreenEnabled;

previous.addEventListener("click", () => showSlide(current - 1));
next.addEventListener("click", () => showSlide(current + 1));
fullScreen.addEventListener("click", toggleFullScreen);
document.addEventListener("fullscreenchange", () => {
  const enabled = Boolean(document.fullscreenElement);
  fullScreen.textContent = enabled ? "Exit full screen" : "Full screen";
  fullScreen.setAttribute("aria-pressed", String(enabled));
});

const shortcuts = {
  ArrowLeft: () => showSlide(current - 1),
  PageUp: () => showSlide(current - 1),
  ArrowRight: () => showSlide(current + 1),
  PageDown: () => showSlide(current + 1),
  " ": () => showSlide(current + 1),
  Home: () => showSlide(0),
  End: () => showSlide(slides.length - 1),
  f: toggleFullScreen,
  n: openNotes,
};

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey || contentsDialog.open || notesDialog.open) return;
  if (event.key === " " && event.target.closest?.("button, a")) return;
  const action = shortcuts[event.key] ?? shortcuts[event.key.toLowerCase()];
  if (!action) return;
  event.preventDefault();
  action();
});

window.addEventListener("hashchange", () => showSlide(indexFromHash(), false));
document.documentElement.classList.add("presentation-ready");
showSlide(indexFromHash(), false);
new ResizeObserver(resize).observe(stage);
resize();
