// Doors: click opens one door, shows its content beside it and disables the others
const ROOMS = {            // projects to show if a door has no "details" in config.js
  "Frontend": ["Sehat Sarthi"],
  "Backend":  ["Sehat Sarthi", "VedAmrit"],
  "App Development": ["VedAmrit"],
  "UI / UX":  ["Sehat Sarthi"]
};

const panel = add($("doors"), "div", "", "panel");
panel.hidden = true;
let current = null;                     // the door that is open now

const doors = CONFIG.doors.map(d => {
  const door = add($("doors"), "button", "", "door");
  door.setAttribute("aria-label", d.name);
  const leaf = add(door, "div", "", "leaf");
  leaf.style.setProperty("--c", d.color);
  add(leaf, "b", d.name);
  door.onclick = () => current === door ? closeDoor() : openDoor(door, d);
  return door;
});

function openDoor(door, d) {
  current = door;
  doors.forEach(x => {
    x.disabled = x !== door;            // other doors become inactive
    x.classList.toggle("off", x !== door);
    x.classList.toggle("open", x === door);
    x.setAttribute("aria-expanded", x === door);
  });
  $("room").hidden = true;

  panel.textContent = "";
  panel.style.setProperty("--c", d.color);
  add(panel, "button", "✕ Close", "btn").onclick = closeDoor;
  add(panel, "h3", d.name);
  add(panel, "p", d.skills, "dim");
  const items = d.details ||
    CONFIG.projects.filter(p => ROOMS[d.name]?.some(n => p.name.startsWith(n)));
  items.forEach(p => {
    const item = add(panel, "article");
    add(item, "h4", p.name);
    if (p.tech) add(item, "small", p.tech, "dim");
    if (p.info) add(item, "p", p.info);
    if (p.link) add(item, "a", "View on GitHub").href = p.link;
  });
  panel.hidden = false;
  panel.scrollTop = 0;
  place();
  panel.animate([{ opacity: 0, translate: "0 20px" }, { opacity: 1, translate: "0 0" }],
    { duration: calm ? 1 : 500, delay: calm ? 0 : 300, fill: "backwards" });
  if (innerWidth <= 800) panel.scrollIntoView({ block: "nearest" });
}

// put the panel on whichever side of the door has more space
function place() {
  if (!current) return;
  panel.style.left = panel.style.right = "";
  if (innerWidth <= 800) return;        // on phones CSS puts it below the doors
  const total = $("doors").clientWidth, gap = 30;
  const left = current.offsetLeft, right = left + current.offsetWidth;
  if (total - right >= left) { panel.style.left = right + gap + "px"; panel.style.right = "0px"; }
  else { panel.style.right = total - left + gap + "px"; panel.style.left = "0px"; }
}
addEventListener("resize", place);

function closeDoor() {
  const door = current;
  current = null;
  panel.hidden = true;
  $("room").hidden = false;
  doors.forEach(x => {
    x.disabled = false;
    x.classList.remove("off", "open");
    x.setAttribute("aria-expanded", false);
  });
  door.focus({ preventScroll: true });
}
addEventListener("keydown", e => { if (e.key === "Escape" && current) closeDoor(); });