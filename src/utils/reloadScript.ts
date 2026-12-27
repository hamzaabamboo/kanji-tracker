const KEY = "reloadedAt";
const PAUSE_MS = 60_000;

export const RELOAD_ON_MISSING_FILE = `addEventListener("error", function (event) {
  if (event.target.tagName !== "SCRIPT" || !navigator.onLine) return;
  if (Date.now() - Number(sessionStorage.getItem("${KEY}")) < ${PAUSE_MS}) return;
  sessionStorage.setItem("${KEY}", Date.now());
  location.reload();
}, true);`;
