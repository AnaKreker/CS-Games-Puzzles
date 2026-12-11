// ⏰ Ms. Ana's class timer — used by the games page AND every game.
// Change your class times HERE only (24-hour time: 1 PM = 13:00).
const CLASS_STARTS = ["11:55", "12:15", "12:55", "13:35"];
const CLASS_MINUTES = 37;    // the "Class time is over" message appears this many minutes after each class starts
const MESSAGE_MINUTES = 15;  // the message stays up this long at most (it also goes away when the next class starts)
const CLASS_OVER_MESSAGE = "Class time is over.<br>Please close all TABS and leave laptops at the desk.<br>HAVE A GREAT DAY!";

// When did the current class start? (midnight if no class has started yet today)
function periodStart() {
  const now = new Date();
  let start = new Date(now); start.setHours(0, 0, 0, 0);
  CLASS_STARTS.forEach(time => {
    const [h, m] = time.split(":").map(Number);
    const s = new Date(now); s.setHours(h, m, 0, 0);
    if (s <= now && s > start) start = s;
  });
  return start.getTime();
}

(function () {
  const home = new URL("index.html", document.currentScript.src).href;
  const loadedPeriod = periodStart();
  let box = null;

  function showMessage(show) {
    if (!document.body) return;
    if (show && !box) {
      box = document.createElement("div");
      box.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(43,45,66,.92);" +
        "display:flex;align-items:center;justify-content:center;padding:24px;";
      box.innerHTML =
        '<div style="background:#FFEA56;color:#2B2D42;border:5px solid #fff;border-radius:28px;' +
        'box-shadow:0 8px 0 rgba(0,0,0,.35);padding:36px 44px;max-width:760px;text-align:center;' +
        "font-family:'Fredoka',Arial,sans-serif;font-size:2.2rem;font-weight:700;line-height:1.35;\">" +
        '<div style="font-size:4rem;margin-bottom:10px;">⏰</div>' + CLASS_OVER_MESSAGE + "</div>";
      document.body.appendChild(box);
    } else if (!show && box) {
      box.remove();
      box = null;
    }
  }

  function check() {
    const start = periodStart();
    // A new class started: go back to the games page so the next student starts fresh
    if (start !== loadedPeriod) { location.replace(home); return; }
    const midnight = new Date(); midnight.setHours(0, 0, 0, 0);
    const minutes = (Date.now() - start) / 60000;
    showMessage(start !== midnight.getTime() &&
                minutes >= CLASS_MINUTES && minutes < CLASS_MINUTES + MESSAGE_MINUTES);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check);
  else check();
  setInterval(check, 10000);
})();
