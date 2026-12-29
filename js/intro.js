// Opening animation (name -> PORTFOLIO)
const $ = id => document.getElementById(id);
const wait = ms => new Promise(r => setTimeout(r, ms));

function finish() {
  if (document.body.classList.contains("ready")) return;
  $("intro").classList.add("done");
  document.body.classList.remove("loading");
  document.body.classList.add("ready");
}
$("skip").onclick = finish;

async function intro() {
  // 1. dot falls and bounces
  await $("dot").animate(
    [{ transform: "translateY(-45vh)" }, { transform: "translateY(20px)", offset: .6 },
     { transform: "translateY(-30px)", offset: .8 }, { transform: "none" }],
    { duration: 1000, easing: "ease-in" }).finished;

  // 2. bar appears to make "!"
  $("bar").animate([{ opacity: 0, transform: "translateY(-40px)" }, { opacity: 1, transform: "none" }],
    { duration: 300, fill: "forwards" });
  await wait(450);
  $("bang").animate({ opacity: 0 }, { duration: 500, fill: "forwards" });

  // 3. your name flies in
  const word = $("word");
  const make = c => { const s = document.createElement("span"); s.textContent = c; word.append(s); return s; };
  [...CONFIG.firstName].forEach((c, i) => make(c).animate(
    [{ transform: `translate(${(Math.random() - .5) * 200}px,${(Math.random() - .5) * 200}px) rotate(${(Math.random() - .5) * 360}deg)`, opacity: 0 },
     { transform: "none", opacity: 1 }],
    { duration: 600, delay: i * 90, easing: "cubic-bezier(.2,1.4,.4,1)", fill: "backwards" }));
  await wait(1700);

  // 4. name changes into PORTFOLIO letter by letter
  const target = "PORTFOLIO";
  const length = Math.max(target.length, word.children.length);
  for (let i = 0; i < length; i++) {
    const span = word.children[i] || make("");
    span.textContent = target[i] || "";
    span.animate([{ transform: "translateY(-15px)" }, { transform: "none" }], 200);
    await wait(90);
  }
  await wait(700);
  finish();
}

if (matchMedia("(prefers-reduced-motion: reduce)").matches) finish();
else intro();
