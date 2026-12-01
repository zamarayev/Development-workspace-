const statusEl = document.querySelector("#net-status");
const btnEl = document.querySelector("#ping-btn");
const outEl = document.querySelector("#output");

function updateNetStatus() {
  const online = navigator.onLine;
  statusEl.textContent = online ? "Online" : "Offline";
}

btnEl.addEventListener("click", () => {
  outEl.textContent = `OK — ${new Date().toLocaleTimeString("ru-RU")}`;
});

window.addEventListener("online", updateNetStatus);
window.addEventListener("offline", updateNetStatus);
updateNetStatus();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.error("SW registration failed:", err);
    });
  });
}
