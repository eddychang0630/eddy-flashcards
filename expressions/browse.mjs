import { entries, groups, meaningFor, selectGroup } from "./catalog.mjs";
import { audioPaths } from "./audio-paths.mjs";
import { createPlayback } from "./playback.mjs";
import { installOpenRefresh } from "../app-updates.js";

const modeLinks = document.querySelectorAll("[data-mode]");
const topicLinks = document.getElementById("topics");
const topicLabel = document.getElementById("topic-label");
const topicSelect = document.getElementById("topic-select");
const title = document.getElementById("group-title");
const tip = document.getElementById("group-tip");
const list = document.getElementById("expressions");
const template = document.getElementById("expression-card");
const exampleTemplate = document.getElementById("expression-example");
const audioStatus = document.getElementById("expression-audio-status");
const playback = createPlayback({
  Audio, navigator,
  reportError(message) { audioStatus.textContent = message; },
});
let visibleMode;
let focusResults = false;

function topicHash(mode, group) {
  return "#" + mode + "/" + group.id;
}

function renderTopics(mode) {
  const label = mode === "purpose" ? "說話目的" : "中文意思";
  topicLabel.textContent = label;
  topicLinks.setAttribute("aria-label", label);
  for (const link of modeLinks) {
    link.setAttribute("aria-current", link.dataset.mode === mode ? "true" : "false");
  }
  topicLinks.replaceChildren(...groups[mode].map(group => {
    const link = document.createElement("a");
    link.href = topicHash(mode, group);
    link.dataset.topic = group.id;
    link.textContent = group.title;
    return link;
  }));
  topicSelect.replaceChildren(...groups[mode].map(group => new Option(group.title, group.id)));
}

function bindAudio(button, path, label) {
  button.setAttribute("aria-label", label);
  button.hidden = !path;
  if (path) button.dataset.source = "../" + path;
}

function renderCard(id, mode) {
  const entry = entries[id];
  const paths = audioPaths[id];
  const card = template.content.cloneNode(true);
  for (const field of card.querySelectorAll("[data-field]")) {
    field.textContent = entry[field.dataset.field];
  }
  bindAudio(card.querySelector("[data-audio]"), paths?.phrase, "播放片語 " + entry.phrase);
  const examples = card.querySelector("[data-examples]");
  entry.examples.forEach((value, index) => {
    const row = exampleTemplate.content.cloneNode(true);
    row.querySelector("[data-example-en]").textContent = value.en;
    row.querySelector("[data-example-zh]").textContent = value.zh;
    bindAudio(
      row.querySelector("[data-audio]"),
      paths?.examples?.[index],
      "播放第 " + (index + 1) + " 句 " + entry.phrase,
    );
    examples.append(row);
  });
  if (mode === "purpose") {
    const related = meaningFor(id);
    const compare = card.querySelector("[data-compare]");
    compare.textContent = "比較「" + related.title + "」的說法 →";
    compare.href = topicHash("meaning", related);
    compare.hidden = false;
  }
  return card;
}

function render() {
  playback.stop();
  const { mode, group } = selectGroup(location.hash);
  if (mode !== visibleMode) {
    renderTopics(mode);
    visibleMode = mode;
  }
  topicSelect.value = group.id;
  for (const link of topicLinks.children) {
    link.setAttribute("aria-current", link.dataset.topic === group.id ? "true" : "false");
  }
  title.textContent = group.title;
  tip.textContent = group.tip;
  list.replaceChildren(...group.ids.map(id => renderCard(id, mode)));
  if (focusResults) {
    title.focus();
    focusResults = false;
  }
}

topicSelect.addEventListener("change", () => {
  location.hash = visibleMode + "/" + topicSelect.value;
});

list.addEventListener("click", event => {
  const audioButton = event.target.closest("[data-audio]");
  if (audioButton) {
    playback.toggle(audioButton, audioButton.dataset.source);
    return;
  }
  if (event.target.closest("[data-compare]") &&
      !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    focusResults = true;
  }
});

window.addEventListener("hashchange", render);
window.addEventListener("pagehide", playback.stop);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) playback.stop();
});
render();
installOpenRefresh({
  manifestUrl: "../app-version.json",
  storageKey: "eddy-vocabulary-version",
});
