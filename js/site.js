// Builds the page from config.js and adds the interactions
function add(parent, tag, text = "", cls = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = cls;
  parent.append(el);
  return el;
}
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// hero
$("brand").textContent = CONFIG.fullName;
$("name").textContent = CONFIG.firstName[0] + CONFIG.firstName.slice(1).toLowerCase();
$("aboutText").textContent = CONFIG.about;
$("face").src = CONFIG.photo;
$("face").alt = CONFIG.fullName;

// flip calendar
let role = 0;
$("roleText").textContent = CONFIG.roles[0];
if (!calm) setInterval(async () => {
  await $("roleText").animate([{ transform: "rotateX(0)" }, { transform: "rotateX(90deg)" }], 250).finished;
  $("roleText").textContent = CONFIG.roles[++role % CONFIG.roles.length];
  $("roleText").animate([{ transform: "rotateX(-90deg)" }, { transform: "rotateX(0)" }], 250);
}, 2500);

// pull cord: light / dark
$("cord").onclick = () => {
  $("cord").classList.add("pulled");
  setTimeout(() => $("cord").classList.remove("pulled"), 220);
  document.documentElement.classList.toggle("light");
};

add($("skills"), "p", "Also: " + CONFIG.skills["Languages"] + " · " + CONFIG.skills["Tools and Practices"], "dim").style.cssText = "text-align:center;margin-top:20px";

// time travel
CONFIG.journey.forEach(j => {
  const e = add($("events"), "article", "", "event");
  e.dataset.year = j.year;
  add(e, "small", j.year);
  add(e, "h3", j.title);
  add(e, "p", j.text);
});
const events = [...document.querySelectorAll(".event")];
let shown = 2026, timer;
function rollTo(year) {
  clearInterval(timer);
  timer = setInterval(() => {
    if (shown === year) return clearInterval(timer);
    shown += Math.sign(year - shown);
    $("year").textContent = shown;
  }, 90);
}

// projects
CONFIG.projects.forEach(p => {
  const row = add($("projectList"), "article", "", "project");
  const text = add(row, "div");
  add(text, "h3", p.name);
  if (p.info) add(text, "p", p.info);
  if (p.tech) add(text, "small", p.tech, "dim");
  if (p.link) { text.append(document.createElement("br")); add(text, "a", "View on GitHub").href = p.link; }
  const laptop = add(row, "div");
  const screen = add(laptop, "div", p.shot ? "" : p.name, "screen");
  if (p.shot) { const img = add(screen, "img"); img.src = p.shot; img.alt = p.name; }
  add(laptop, "div", "", "base");
});
const seen = new IntersectionObserver(list => list.forEach(e => {
  if (e.isIntersecting) e.target.classList.add("visible");
}), { threshold: 0.15 });
document.querySelectorAll(".project").forEach(p => seen.observe(p));

// trophies and certificates
CONFIG.trophies.forEach(t => {
  const b = add($("shelf"), "button", "", "trophy");
  add(b, "span", "🏆");
  add(b, "b", t.rank);
  add(b, "div", t.name);
  b.onclick = () => {
    document.querySelectorAll(".trophy").forEach(x => x.classList.toggle("on", x === b));
    $("story").textContent = `${t.name}: ${t.story}`;
  };
});
CONFIG.certifications.forEach(c => add($("certList"), "li", c));

// contact
$("location").textContent = CONFIG.location;
[["Email me", "mailto:" + CONFIG.email, "solid"], ["Download resume", CONFIG.resume], ["LinkedIn", CONFIG.linkedin], ["GitHub", CONFIG.github]]
  .forEach(([label, url, cls = ""]) => {
    const a = add($("links"), "a", label, "btn " + cls);
    a.href = url;
    if (url === CONFIG.resume) a.download = "";
  });
const copy = add($("links"), "button", "Copy email", "btn");
copy.onclick = async () => {
  try { await navigator.clipboard.writeText(CONFIG.email); copy.textContent = "Copied ✓"; }
  catch { copy.textContent = CONFIG.email; }
};

// scroll: progress bar, active menu link, current year
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = scrollY / max * 100 + "%";
  let current = "home";
  document.querySelectorAll("section").forEach(s => {
    if (s.getBoundingClientRect().top < innerHeight / 2) current = s.id;
  });
  if (scrollY >= max - 5) current = "contact";
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  let active = events[0];
  events.forEach(e => { if (e.getBoundingClientRect().top < innerHeight * 0.6) active = e; });
  events.forEach(e => e.classList.toggle("on", e === active));
  rollTo(Number(active.dataset.year));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
