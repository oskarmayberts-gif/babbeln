// Nur in der Handy-Version: Offline-Betrieb und Hinweis zum Installieren.
if ("serviceWorker" in navigator) {
  // Neue Version: beim Öffnen und Zurückkehren suchen, laden und auf der Startseite sofort zeigen (nie mitten in einer Runde)
  const sw = navigator.serviceWorker, had = !!sw.controller; let neu = false;
  const swap = () => { if (neu && document.querySelector(".home, .wahl")) { neu = false; location.reload(); } };
  sw.addEventListener("controllerchange", () => { neu = had; swap(); });
  sw.register((document.documentElement.dataset.huelle || "") + "sw.js").then(r => document.addEventListener("visibilitychange", () => { if (!document.hidden) { r.update().catch(() => {}); swap(); } })).catch(() => {});
  document.addEventListener("click", () => setTimeout(swap, 0));
}
navigator.storage?.persist?.().catch(() => {});
if (/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone) {
  const d = document.createElement("div"); d.className = "install"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "App installieren");
  d.innerHTML = `<div><img src="${document.querySelector("link[rel=apple-touch-icon]").getAttribute("href")}" alt="" width="104" height="104"><h1>Hol dir Babbeln aufs Handy</h1>
    <ol><li>Tippe in Safari auf „Teilen“, das Quadrat mit dem Pfeil. Siehst du es nicht, tippe erst auf die drei Punkte.</li><li>Wähle „Zum Home-Bildschirm“.</li><li>Tippe auf „Hinzufügen“ und öffne Babbeln über das neue Symbol.</li></ol>
    <button class="sec">Erst mal im Browser ausprobieren</button><p class="soft">Dein Fortschritt aus dem Browser wandert nicht automatisch in die App.</p></div>`;
  d.querySelector("button").onclick = () => d.remove();
  document.body.append(d);
}
