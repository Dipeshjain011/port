// Turns your photo into dots that fly together
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let dots = [], started = false;

function samplePhoto(img) {
  const W = canvas.width = canvas.offsetWidth;
  const H = canvas.height = canvas.offsetHeight;
  const off = document.createElement("canvas");
  off.width = W; off.height = H;
  const o = off.getContext("2d", { willReadFrequently: true });
  const s = Math.min(W / img.width, H * 0.88 / img.height);
  o.drawImage(img, (W - img.width * s) / 2, H - img.height * s, img.width * s, img.height * s);
  const data = o.getImageData(0, 0, W, H).data;
  const gap = 3;
  dots = [];
  for (let y = 0; y < H; y += gap)
    for (let x = 0; x < W; x += gap) {
      const i = (y * W + x) * 4;
      const light = (data[i] + data[i + 1] + data[i + 2]) / 3;
      if (data[i + 3] > 128 && true)
        dots.push({ x: Math.random() * W, y: Math.random() * H, tx: x, ty: y, a: Math.min(1, 0.18 + Math.pow(light / 170, 2.2)) });
    }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const d of dots) {
    d.x += (d.tx - d.x) * 0.035;
    d.y += (d.ty - d.y) * 0.035;
    ctx.fillStyle = `rgba(215,228,255,${d.a})`;
    ctx.fillRect(d.x, d.y, 2.3, 2.3);
  }
  requestAnimationFrame(draw);
}

function startParticles() {
  const img = new Image();
  const run = () => {
    samplePhoto(img);
    if (!started) { started = true; draw(); }
  };
  img.onload = () => { run(); addEventListener("resize", run); };
  img.onerror = () => console.warn("Add your photo at " + CONFIG.photo);
  img.src = CONFIG.photo;
}
