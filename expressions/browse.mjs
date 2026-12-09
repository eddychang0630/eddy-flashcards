import { entries, groups, meaningFor, selectGroup } from "./catalog.mjs";
import { installOpenRefresh } from "../app-updates.js";

const modeLinks = document.querySelectorAll("[data-mode]");
const topicLinks = document.getElementById("topics");
const topicLabel = document.getElementById("topic-label");
const topicSelect = document.getElementById("topic-select");
const title = document.getElementById("group-title");
const tip = document.getElementById("group-tip");
const list = document.getElementById("expressions");
const template = document.getElementById("expression-card");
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

function renderCard(id, mode) {
  const entry = entries[id];
  const card = template.content.cloneNode(true);
  for (const field of card.querySelectorAll("[data-field]")) {
    field.textContent = entry[field.dataset.field];
  }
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
  if (event.target.closest("[data-compare]") &&
      !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    focusResults = true;
  }
});

window.addEventListener("hashchange", render);
render();
installOpenRefresh({
  manifestUrl: "../app-version.json",
  storageKey: "eddy-vocabulary-version",
});
