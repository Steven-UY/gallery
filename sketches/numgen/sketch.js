let img;
let sim; //the compiled main.c (sim.js + sim.wasm), ready once createSim() resolves

const STEPS_PER_SECOND = 10; //main.c takes ~75 steps to fill the grid
const HOLD_FRAMES = 60;      //pause on the full grid (~1s) before starting over

let lastStep = 0;
let holdUntil = -1;

function preload() {
  img = loadImage("images/background.jpg");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("monospace");
  textAlign(CENTER, CENTER);

  createSim().then((m) => {
    sim = m;
    sim._sim_seed(Date.now() % 4294967296);
    sim._init();
  });
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  drawCover(img);
  if (!sim) return; //wasm still loading

  if (holdUntil >= 0) {
    if (frameCount >= holdUntil) {
      sim._init(); //back to a single cell in the middle
      holdUntil = -1;
    }
  } else if (millis() - lastStep > 1000 / STEPS_PER_SECOND) {
    lastStep = millis();
    if (sim._sim_step()) holdUntil = frameCount + HOLD_FRAMES;
  }

  drawGrid();
}

//draws main.c's grid stretched over the canvas, one digit per occupied cell
function drawGrid() {
  const W = sim._sim_width();
  const H = sim._sim_height();
  const cw = width / W;
  const ch = height / H;

  noStroke();
  fill(238, 234, 226, 200);
  textSize(min(cw, ch) * 0.8);

  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const v = sim._sim_get(j, i);
      if (v) text(v, (i + 0.5) * cw, (j + 0.5) * ch);
    }
  }
}

//draw an image so it fills the canvas without stretching (like CSS background-size: cover)
function drawCover(pic) {
  const scale = max(width / pic.width, height / pic.height);
  const w = pic.width * scale;
  const h = pic.height * scale;
  image(pic, (width - w) / 2, (height - h) / 2, w, h);
}
