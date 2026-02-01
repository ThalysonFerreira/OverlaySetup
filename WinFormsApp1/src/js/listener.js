import { AppConfig } from "./config.js";

let keyMap = null;

function changeColor(id, color) {
  let element = document.getElementById(id);
  if (element) element.style.backgroundColor = color;
}

function handleKey(event, color) {
  const key = event.key.toLowerCase();
  const elementId = keyMap[key];

  if (elementId) {
    changeColor(elementId, color);
  }
}

export function initListener() {
  const defaultColorBT = AppConfig.get("defaultColorBT");
  const activeBackground = AppConfig.get("activeBackground");
  keyMap = AppConfig.get("keys");

  if (!keyMap) {
    console.error("KeyMap não encontrado na config");
  }
  document.addEventListener("keydown", (e) => handleKey(e, activeBackground));

  document.addEventListener("keyup", (e) => handleKey(e, defaultColorBT));
}
