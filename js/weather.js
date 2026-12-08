// Live weather from the Open-Meteo API (third-party API, no key needed).
// 1. A small weather chip in the header of every page (icon + temperature, links to the Winter weather box).
// 2. The weather box on the Summer and Winter pages (only filled in when the page has one).
// One request per page view; if it fails, the chip stays hidden and the box shows a clear message.
import { THIRD_PARTY, getJSON } from "./api.js";
import { t, locale } from "./i18n.js";

// WMO weather codes (used by Open-Meteo) → icon + short description.
const SKY = [
  [[0], "sun", "Clear sky"],
  [[1, 2], "partly", "Partly cloudy"],
  [[3], "cloud", "Cloudy"],
  [[45, 48], "fog", "Fog"],
  [[51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82], "rain", "Rain"],
  [[71, 73, 75, 77, 85, 86], "snow", "Snow"],
  [[95, 96, 99], "storm", "Thunderstorm"],
];
const ICONS = {
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  partly: '<circle cx="9" cy="8" r="3.5"/><path d="M9 1.5v1.5M2.5 8H4M4.4 3.4l1 1M13.6 3.4l-1 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M7 20a4 4 0 0 1-.4-8 5.5 5.5 0 0 1 10.6-.5A4.3 4.3 0 0 1 17.5 20z"/>',
  cloud: '<path d="M6.5 19a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6-.6A4.8 4.8 0 0 1 17.5 19z"/>',
  fog: '<path d="M6.5 13a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6-.6A4.8 4.8 0 0 1 17.5 13z"/><path d="M3 17h18M5 21h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  rain: '<path d="M6.5 14a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6-.6A4.8 4.8 0 0 1 17.5 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  snow: '<path d="M6.5 13a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6-.6A4.8 4.8 0 0 1 17.5 13z"/><circle cx="8" cy="17.5" r="1.3"/><circle cx="12" cy="20.5" r="1.3"/><circle cx="16" cy="17.5" r="1.3"/>',
  storm: '<path d="M6.5 13a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.6-.6A4.8 4.8 0 0 1 17.5 13z"/><path d="M12.5 14l-3 5h3l-1.5 4 4.5-6h-3l1.5-3z"/>',
};
const sky = (code) => SKY.find(([codes]) => codes.includes(code)) || [[], "cloud", "Cloudy"];
const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

const chip = document.querySelector("[data-weather-chip]");
const box = document.querySelector("[data-weather]");
const out = (name) => box?.querySelector(`[data-w="${name}"]`);
const set = (name, text) => { const el = out(name); if (el) el.textContent = text; };

if (box) {
  set("updated", t("Loading live weather…"));
  box.setAttribute("aria-busy", "true");
}

try {
  const { current, current_units: u } = await getJSON(THIRD_PARTY.weather);
  const [, iconName, label] = sky(current.weather_code);
  const temp = `${Math.round(current.temperature_2m)} ${u.temperature_2m}`;

  if (chip) {
    chip.querySelector("[data-wx-icon]").innerHTML = svg(iconName);
    chip.querySelector("[data-wx-temp]").textContent = temp;
    chip.querySelector("[data-wx-sky]").textContent = `, ${t(label)}`;
    chip.hidden = false;
  }
  if (box) {
    const skyEl = out("sky");
    if (skyEl) skyEl.innerHTML = `${svg(iconName)}<span>${t(label)}</span>`;
    set("temperature", `${current.temperature_2m} ${u.temperature_2m}`);
    set("snow", current.snow_depth == null ? t("not available") : `${Math.round(current.snow_depth * 100)} cm`);
    set("snowfall", `${current.snowfall} ${u.snowfall}`);
    set("wind", `${current.wind_speed_10m} ${u.wind_speed_10m}`);
    const time = new Date(current.time);
    set("updated", t("Updated: {time} (local time in Livigno)", { time: time.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" }) }));
  }
} catch (error) {
  console.error(error);
  // The header chip simply stays hidden; the weather box explains what happened.
  if (box) {
    for (const n of ["sky", "temperature", "snow", "snowfall", "wind"]) set(n, t("not available"));
    set("updated", t("Live data is not available right now. Please check the official webcams."));
  }
} finally {
  box?.removeAttribute("aria-busy");
}
