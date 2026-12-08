// ALL API addresses of the website live in this one file.
// Today: JSON mock data in /data and a mock contact endpoint answered by server.mjs.
// Next semester: change API_BASE (and the contact address) to the real back end – no component has to change.
import { lang } from "./i18n.js";

export const API_BASE = "data/";
const suffix = lang === "en" ? "" : `-${lang}`; // data/trails-it.json, data/events-de.json …

export const ENDPOINTS = {
  trails: `${API_BASE}trails${suffix}.json`, // GET  – list of trails
  events: `${API_BASE}events${suffix}.json`, // GET  – list of events
  // POST – contact form (JSON); mock endpoint in server.mjs.
  // The GitHub Pages demo has no server, so there the form only shows a demo message.
  contact: location.hostname.endsWith("github.io") ? null : "api/contact",
};

// Third-party APIs used by the site.
export const THIRD_PARTY = {
  // Open-Meteo: free weather API, no key needed. Livigno ≈ 46.538 N, 10.135 E.
  weather:
    "https://api.open-meteo.com/v1/forecast?latitude=46.538&longitude=10.135" +
    "&current=temperature_2m,weather_code,snowfall,snow_depth,wind_speed_10m&timezone=Europe%2FRome",
};
