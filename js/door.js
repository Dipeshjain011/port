// Doors: hover shows details, click opens the door and walks through it
const ROOMS = {            // which projects are behind each door
  "Frontend": ["Sehat Sarthi"],
  "Backend":  ["Sehat Sarthi", "VedAmrit"],
  "Mobile":   ["VedAmrit"],
  "UI / UX":  ["Sehat Sarthi"]
};

const page = add(document.body, "div", "", "room-page");
page.hidden = true;
let busy = false, zoom, fade, opened;

function info(d) {                       // text panel under the doors
  $("room").textContent = "";
  add($("room"), "h3", d.name);
  add($("room"), "p", d.skills);
}

async function enter(door, d) {
  if (busy) return;
  busy = true; opened = door;
  info(d);
  document.body.classList.add("locked");

  door.classList.add("open");                       // 1. door swings open
  await wait(calm ? 0 : 650);

  const r = door.getBoundingClientRect();           // 2. walk through it
  const box = $("doors").getBoundingClientRect();
  $("doors").style.transformOrigin =
    `${r.left + r.width / 2 - box.left}px ${r.top + r.height / 2 - box.top}px`;
  const move = `translate(${innerWidth / 2 - r.left - r.width / 2}px, ${innerHeight / 2 - r.top - r.height / 2}px)`;
  zoom = $("doors").animate(
    [{ transform: "none" }, { transform: `${move} scale(${Math.max(innerWidth / r.width, innerHeight / r.height) * 1.6})` }],
    { duration: calm ? 1 : 900, easing: "cubic-bezier(.6,0,.8,.4)", fill: "forwards" });
  fade = add(document.body, "div", "", "blackout");
  await fade.animate([{ opacity: 0 }, { opacity: 1 }],
    { duration: calm ? 1 : 500, delay: calm ? 0 : 400, fill: "both" }).finished;

  show(d);                                          // 3. show the room
  fade.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" })
    .finished.then(() => fade.remove());
  busy = false;
}

function show(d) {
  page.textContent = "";
  page.style.setProperty("--c", d.color);
  const back = add(page, "button", "← Back to the doors", "btn back");
  back.onclick = leave;
  add(page, "h2", d.name);
  add(page, "p", d.skills, "dim");
  CONFIG.projects
    .filter(p => (ROOMS[d.name] || []).some(n => p.name.startsWith(n)))
    .forEach((p, i) => {
      const card = add(page, "article", "", "room-card");
      card.style.animationDelay = i * 0.2 + "s";
      add(card, "h3", p.name);
      if (p.tech) add(card, "small", p.tech, "dim");
      if (p.info) add(card, "p", p.info);
      if (p.link) add(card, "a", "View on GitHub").href = p.link;
    });
  page.hidden = false;
  page.scrollTop = 0;
  back.focus({ preventScroll: true });
}

function leave() {
  page.hidden = true;
  zoom.cancel();                                    // zoom back out
  opened.classList.remove("open");                  // close the door
  document.body.classList.remove("locked");
  opened.focus({ preventScroll: true });
}
addEventListener("keydown", e => { if (e.key === "Escape" && !page.hidden) leave(); });

// build the doors
CONFIG.doors.forEach(d => {
  const door = add($("doors"), "button", "", "door");
  door.setAttribute("aria-label", "Open " + d.name);
  const leaf = add(door, "div", "", "leaf");
  leaf.style.setProperty("--c", d.color);
  add(leaf, "b", d.name);
  door.onpointerenter = door.onfocus = () => info(d);
  door.onclick = () => enter(door, d);
});