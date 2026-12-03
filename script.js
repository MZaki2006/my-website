// ---------- Loader ----------
const loaderLines = [
  "$ npm run portfolio",
  "> compiling mohamed.zaki ...",
  "> loading skills ........ <b>ok</b>",
  "> loading projects ...... <b>ok</b>",
  "> applying b/w filter ... <b>ok</b>",
  "> ready.",
];
const loaderText = document.getElementById("loaderText");
document.body.classList.add("loading");
let li = 0;
const loaderTick = setInterval(() => {
  if (li < loaderLines.length) {
    loaderText.innerHTML += loaderLines[li++] + "\n";
  }
}, 250);

window.addEventListener("load", () => {
  setTimeout(() => {
    clearInterval(loaderTick);
    document.getElementById("loader").classList.add("done");
    document.body.classList.remove("loading");
    document.body.classList.add("loaded");
    startTyping();
  }, 1700);
});

// ---------- Year + clock ----------
const y = new Date().getFullYear();
document.getElementById("year").textContent = y;
document.getElementById("year2").textContent = y;
const clock = document.getElementById("clock");
const tick = () => {
  clock.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit" });
};
tick(); setInterval(tick, 30000);

// ---------- Typing role ----------
const roles = ["Software Engineer", "Full-Stack Developer", "Problem Solver", "Lifelong Learner"];
function startTyping() {
  const el = document.getElementById("typed");
  let r = 0, c = 0, deleting = false;
  (function loop() {
    const word = roles[r];
    el.textContent = word.slice(0, c);
    if (!deleting && c < word.length) c++;
    else if (deleting && c > 0) c--;
    else if (!deleting) { deleting = true; return setTimeout(loop, 1600); }
    else { deleting = false; r = (r + 1) % roles.length; }
    setTimeout(loop, deleting ? 40 : 85);
  })();
}

// ---------- Custom cursor ----------
const cursor = document.getElementById("cursor");
let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; });
(function raf() {
  cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
  cursor.style.left = cx + "px"; cursor.style.top = cy + "px";
  requestAnimationFrame(raf);
})();
document.querySelectorAll("a, .skill-card, .hero__portrait").forEach((el) => {
  el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
  el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
});

// ---------- Magnetic buttons ----------
document.querySelectorAll(".magnetic").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
  });
  el.addEventListener("mouseleave", () => (el.style.transform = ""));
});

// ---------- Reveal on scroll + counters ----------
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    const num = en.target.querySelector("[data-count]");
    if (num) countUp(num);
    io.unobserve(en.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 0.08 + "s";
  io.observe(el);
});
function countUp(el) {
  const target = +el.dataset.count, dur = 1600, start = performance.now();
  (function step(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  })(start);
}

// ---------- Project hover preview ----------
const preview = document.getElementById("preview");
const previewText = document.getElementById("previewText");
document.querySelectorAll(".project").forEach((p) => {
  p.addEventListener("mouseenter", () => {
    previewText.innerHTML = `PROJECT_${p.dataset.img}<br/>preview coming soon`;
    preview.classList.add("show");
  });
  p.addEventListener("mouseleave", () => preview.classList.remove("show"));
  p.addEventListener("mousemove", (e) => {
    // keep the card beside the cursor (not over the text), flip near the right edge
    const half = 150, gap = 40;
    let x = e.clientX + gap + half;
    if (x + half > innerWidth - 16) x = e.clientX - gap - half;
    preview.style.left = x + "px";
    preview.style.top = (e.clientY - 120) + "px";
  });
  p.addEventListener("click", (e) => { if (p.getAttribute("href") === "#") e.preventDefault(); });
});
