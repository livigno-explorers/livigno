// One place for all data requests (AJAX with fetch).
// The addresses are in js/config.js. Every component calls getJSON / postJSON from here,
// so switching to a real back end next semester only means changing js/config.js.

export { API_BASE, ENDPOINTS, THIRD_PARTY } from "./config.js";

export async function getJSON(url, { timeout = 8000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function postJSON(url, data, { timeout = 8000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  const response = await fetch(url, {
    signal: controller.signal,
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  }).finally(() => clearTimeout(timer));
  const answer = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(`Request failed: ${response.status}`), { status: response.status, answer });
  return answer;
}
