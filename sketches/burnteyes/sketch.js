let img;
let container;
let S = 1; // scale factor for the whole sketch (set to fit the window/iframe)
const W = 500; // base drawing width (all coordinates are in this space)

// Pick the largest scale that fits the whole sketch inside the window
function fitScale(){
  let H = W * (img.height / img.width);
  S = min(windowWidth / W, windowHeight / H);
}

function windowResized(){
  fitScale();
  resizeCanvas(W * S, W * (img.height / img.width) * S);
}

function preload(){
  img = loadImage("images/img1.jpg");
}

function mousePressed(){
  console.log(mouseX / S, mouseY / S); // logged in base coordinates
}

function setup() {
  fitScale();
  createCanvas(W * S, W * (img.height / img.width) * S);
  rectMode(CENTER);
  angleMode(DEGREES);
  container_1 = new Container(225, 95, 5, 2, "walls");
  container_2 = new Container(280, 162, 5, 2, "in");
  container_3 = new Container(150, 105, 5, 2, "like");
  container_4 = new Container(79, 85, 5, 2, "eyes");
  container_5 = new Container(98, 169, 5, 2, "metal");
  container_6 = new Container(348, 168, 5, 2, "bone");
}

function draw() {
  background(250);
  scale(S);
  let w = W;
  let h = w * (img.height / img.width);
  image(img, 0, 0, w, h);
  container_1.display(15);
  container_2.display(15);
  container_3.display(15);
  container_4.display(15);
  container_5.display(15);
  container_6.display(15);
}
