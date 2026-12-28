/* Optional enhancements only. Every page, image and link works without JS. */

// Local time follows daylight saving time in the Dallas–Fort Worth Metroplex automatically.
const clock = document.querySelector("[data-clock]");
if (clock) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Chicago",
    hour: "numeric", minute: "2-digit", second: "2-digit",
    timeZoneName: "short"
  });
  function updateClock() {
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = formatter.format(now);
  }
  updateClock();
  window.setInterval(updateClock, 1000);
}

// The print stylesheet isolates the on-page résumé. No PDF to keep in sync.
const printButton = document.querySelector("[data-print]");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}
