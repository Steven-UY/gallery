let img;
let size;
// sparse → dense (for black background)
// dense → sparse (for light background)
let asciiChar = "麗藍橋黃金菲花石月王了一。 ";
let gammaVal = 1.0;
let charContrast = 0.4;

const paths = [
        "images/image_0.jpg",
        "images/image_1.jpg",
        "images/image_2.jpg",
        "images/image_3.jpg",
        "images/image_4.jpg",
        "images/image_5.jpg",
        "images/image_6.jpg",
        "images/image_7.jpeg",
];

let imgs = [];
let lastIndex = -1;
const interval = 3000; // ms per image

function preload() {
     for (let p of paths){
        imgs.push(loadImage(p));
     }   
}

function setup() {
  // center-crop every image to the same aspect ratio, then shrink to the grid
  const COLS = 80, ROWS = 45;
  const target = COLS / ROWS;
  imgs = imgs.map((im) => {
    let sw = im.width, sh = im.height;
    if (sw / sh > target) sw = round(sh * target); // too wide: trim sides
    else sh = round(sw / target);                  // too tall: trim top/bottom
    let cropped = im.get(floor((im.width - sw) / 2), floor((im.height - sh) / 2), sw, sh);
    cropped.resize(COLS, ROWS);
    return cropped;
  });
  createCanvas(2400, ROWS * 30);
  size = width / COLS;
  textSize(size);
  textAlign(LEFT, TOP);
  noStroke();
}

function draw() {
  let index = floor(millis() / interval) % imgs.length;
  if (index === lastIndex) return;
  lastIndex = index;

  let img = imgs[index];
  background(0);

  for (let i = 0; i < img.width; i++) {
    for (let j = 0; j < img.height; j++) {
      let pixelVal = img.get(i, j);
      let x = i * size;
      let y = j * size;

      // character from brightness
      let c = brightness(pixelVal);
      let n = pow(c / 100, gammaVal);
      let tIndex = floor(map(n, 0, 1, 0, asciiChar.length - 1));
      tIndex = constrain(tIndex, 0, asciiChar.length - 1);
      
      // 1. tile: fill the whole cell with the pixel's color
      let tileCol = color(red(pixelVal), green(pixelVal), blue(pixelVal));
      fill(tileCol);
      rect(x, y, size, size);

      // 2. character: darker on bright tiles, lighter on the darker tiles
      let target = c > 50 ? color(0) : color(255);
      fill(lerpColor(tileCol, target, charContrast));

      text(asciiChar.charAt(tIndex), x, y);
    }
  }
}





