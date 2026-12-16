// ⏰ Ms. Ana's class timer — used by the games page AND every game.
// Change your class times HERE only (24-hour time: 1 PM = 13:00).
const CLASS_STARTS = ["12:15", "12:55", "18:58", "19:30"];
const CLASS_MINUTES = 38;       // the "Time is Over!" pop-up appears this many minutes after each class starts
const LAST_CLASS_MINUTES = 33;  // ...but this many minutes after the LAST class of the day starts
const MESSAGE_MINUTES = 2;     // the pop-up stays up this long at most (it also goes away when the next class starts)
const COUNTDOWN_MINUTES = 3;    // a small countdown clock shows this many minutes before the pop-up
const MESSAGE_TITLE = "Time is Over!";
const MESSAGE_BIG = "CLOSE ALL TABS";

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

// When does the last class of today start?
function lastClassStart() {
  let last = 0;
  CLASS_STARTS.forEach(time => {
    const [h, m] = time.split(":").map(Number);
    const s = new Date(); s.setHours(h, m, 0, 0);
    if (s.getTime() > last) last = s.getTime();
  });
  return last;
}

(function () {
  const home = new URL("index.html", document.currentScript.src).href;
  const loadedPeriod = periodStart();
  let box = null;
  let clock = null;

  function showCountdown(msLeft) {
    if (!document.body) return;
    if (msLeft === null) { if (clock) { clock.remove(); clock = null; } return; }
    if (!clock) {
      clock = document.createElement("div");
      clock.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483646;pointer-events:none;" +
        "width:160px;box-sizing:border-box;font-variant-numeric:tabular-nums;" +
        "background:#DCC8FF;color:#2B1B4F;border:4px solid #fff;border-radius:20px;padding:8px 0;" +
        "box-shadow:0 4px 0 rgba(0,0,0,.3);font-family:'Fredoka',Arial,sans-serif;font-weight:700;" +
        "font-size:30px;line-height:1.1;text-align:center;";
      document.body.appendChild(clock);
    }
    const secs = Math.ceil(msLeft / 1000);
    const time = Math.floor(secs / 60) + ":" + String(secs % 60).padStart(2, "0");
    clock.innerHTML = '<div style="font-size:15px;font-weight:500;">Time left</div>⏰ ' + time;
    // colors: light purple -> yellow in the last minute -> blinking neon orange in the last 15 seconds
    if (!document.getElementById("ct-clock-style")) {
      const cs = document.createElement("style");
      cs.id = "ct-clock-style";
      cs.textContent = "@keyframes ctBlink{50%{background:#FFE0A3}}";
      document.head.appendChild(cs);
    }
    const color = secs <= 15 ? "#FF9D00" : secs <= 60 ? "#FFEA56" : "#DCC8FF";
    clock.style.background = color;
    clock.style.color = "#2B1B4F";
    clock.style.animation = secs <= 15 ? "ctBlink .5s steps(2,start) infinite" : "none";
  }

  const STYLE =
    "@keyframes ctCur{0%{transform:translate(300px,170px)}14%,20%{transform:translate(378px,31px)}34%,40%{transform:translate(253px,31px)}54%,60%{transform:translate(128px,31px)}74%,100%{transform:translate(300px,170px)}}" +
    "@keyframes ctT3{0%,18%{opacity:1}20%,96%{opacity:0}100%{opacity:1}}" +
    "@keyframes ctT2{0%,38%{opacity:1}40%,96%{opacity:0}100%{opacity:1}}" +
    "@keyframes ctT1{0%,58%{opacity:1}60%,96%{opacity:0}100%{opacity:1}}" +
    "@keyframes ctOk{0%,62%{opacity:0}66%,94%{opacity:1}100%{opacity:0}}" +
    "@keyframes ctP3{0%,15%,21%,100%{opacity:0}16%,19%{opacity:1}}" +
    "@keyframes ctP2{0%,35%,41%,100%{opacity:0}36%,39%{opacity:1}}" +
    "@keyframes ctP1{0%,55%,61%,100%{opacity:0}56%,59%{opacity:1}}";

  const ANIMATION =
    '<svg viewBox="0 0 420 200" width="420" style="max-width:100%;display:block;margin:0 auto" role="img" aria-label="Click the X on every tab">' +
    '<g style="animation:ctT1 8s infinite">' +
      '<rect x="20" y="10" width="380" height="180" rx="12" fill="#DADCE0" stroke="#2B2D42" stroke-width="3"/>' +
      '<rect x="22" y="46" width="376" height="142" fill="#fff"/>' +
      '<rect x="40" y="66" width="200" height="14" rx="7" fill="#A9CBEF"/><rect x="40" y="92" width="300" height="14" rx="7" fill="#E6E6E6"/><rect x="40" y="118" width="250" height="14" rx="7" fill="#E6E6E6"/>' +
      '<rect x="28" y="16" width="118" height="30" rx="8" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="38" y="25" width="12" height="12" rx="3" fill="#2EC4B6"/><text x="56" y="36" font-family="Fredoka,Arial" font-size="14" fill="#2B2D42">Games</text><circle cx="128" cy="31" r="9" fill="#E63946"/><path d="M124 27l8 8M132 27l-8 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' +
    '</g>' +
    '<g style="animation:ctT2 8s infinite"><rect x="153" y="16" width="118" height="30" rx="8" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="163" y="25" width="12" height="12" rx="3" fill="#FF9F1C"/><text x="181" y="36" font-family="Fredoka,Arial" font-size="14" fill="#2B2D42">Game</text><circle cx="253" cy="31" r="9" fill="#E63946"/><path d="M249 27l8 8M257 27l-8 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>' +
    '<g style="animation:ctT3 8s infinite"><rect x="278" y="16" width="118" height="30" rx="8" fill="#fff" stroke="#2B2D42" stroke-width="2"/><rect x="288" y="25" width="12" height="12" rx="3" fill="#4D96FF"/><text x="306" y="36" font-family="Fredoka,Arial" font-size="14" fill="#2B2D42">Game</text><circle cx="378" cy="31" r="9" fill="#E63946"/><path d="M374 27l8 8M382 27l-8 8" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>' +
    '<circle style="animation:ctP3 8s infinite" cx="378" cy="31" r="15" fill="none" stroke="#2B2D42" stroke-width="3"/>' +
    '<circle style="animation:ctP2 8s infinite" cx="253" cy="31" r="15" fill="none" stroke="#2B2D42" stroke-width="3"/>' +
    '<circle style="animation:ctP1 8s infinite" cx="128" cy="31" r="15" fill="none" stroke="#2B2D42" stroke-width="3"/>' +
    '<g style="animation:ctOk 8s infinite"><circle cx="210" cy="100" r="44" fill="#3DB86A" stroke="#fff" stroke-width="5"/><path d="M190 101l14 14 26-28" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>' +
    '<g style="animation:ctCur 8s infinite"><path d="M0 0L0 26L7 20L12 31L17 29L12 18L21 18Z" fill="#fff" stroke="#2B2D42" stroke-width="2.5" stroke-linejoin="round"/></g>' +
    '</svg>';

  function showMessage(show) {
    if (!document.body) return;
    if (show && !box) {
      if (!document.getElementById("ct-style")) {
        const st = document.createElement("style");
        st.id = "ct-style";
        st.textContent = STYLE;
        document.head.appendChild(st);
        const font = document.createElement("link");
        font.rel = "stylesheet";
        font.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@500;700&display=swap";
        document.head.appendChild(font);
      }
      box = document.createElement("div");
      box.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:rgba(43,45,66,.92);" +
        "display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;";
      box.innerHTML =
        '<div style="background:#DCC8FF;color:#2B1B4F;border:5px solid #fff;border-radius:28px;' +
        'box-shadow:0 8px 0 rgba(0,0,0,.35);padding:22px 30px 18px;max-width:540px;text-align:center;' +
        "font-family:'Fredoka',Arial,sans-serif;\">" +
        '<div style="font-size:34px;font-weight:700;line-height:1.1;">' + MESSAGE_TITLE + '</div>' +
        '<div style="font-size:50px;font-weight:700;line-height:1.1;background:#2B2D42;color:#fff;border-radius:18px;' +
        'padding:10px 22px;margin:12px 0 14px;letter-spacing:1px;">' + MESSAGE_BIG + '</div>' +
        ANIMATION + '</div>';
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
    const classLength = start === lastClassStart() ? LAST_CLASS_MINUTES : CLASS_MINUTES;
    const inClass = start !== midnight.getTime();
    const minutes = (Date.now() - start) / 60000;
    showMessage(inClass && minutes >= classLength && minutes < classLength + MESSAGE_MINUTES);
    const msLeft = start + classLength * 60000 - Date.now();
    showCountdown(inClass && msLeft > 0 && msLeft <= COUNTDOWN_MINUTES * 60000 ? msLeft : null);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", check);
  else check();
  setInterval(check, 1000);
})();
