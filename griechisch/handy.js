// Nur in der Handy-Version: Offline-Betrieb und Hinweis zum Installieren.
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
navigator.storage?.persist?.().catch(() => {});
if (/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone) {
  const d = document.createElement("div"); d.className = "install"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "App installieren");
  d.innerHTML = `<div><img src="icon-180.png" alt="" width="104" height="104"><h1>Hol dir Babbeln aufs Handy</h1>
    <ol><li>Tippe in Safari auf „Teilen“, das Quadrat mit dem Pfeil. Siehst du es nicht, tippe erst auf die drei Punkte.</li><li>Wähle „Zum Home-Bildschirm“.</li><li>Tippe auf „Hinzufügen“ und öffne Babbeln über das neue Symbol.</li></ol>
    <button class="sec">Erst mal im Browser ausprobieren</button><p class="soft">Dein Fortschritt aus dem Browser wandert nicht automatisch in die App.</p></div>`;
  d.querySelector("button").onclick = () => d.remove();
  document.body.append(d);
}
