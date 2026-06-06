// ============================================================
// sketch.js
// ============================================================

let bgBase, bgMid, bgHigh, bgSummit, charImg;

const BTN_Y = 390;
const BTN_W = 200;
const BTN_H = 50;

function preload() {
  bgBase   = loadImage("assets/images/bg_base.png");
  bgMid    = loadImage("assets/images/bg_mid.png");
  bgHigh   = loadImage("assets/images/bg_high.png");
  bgSummit = loadImage("assets/images/bg_summit.png");
  charImg  = loadImage("assets/images/character.png");
}

function setup() {
  createCanvas(800, 450);
  textFont("monospace");
}

function draw() {
  if      (currentScene === "opening") drawOpening();
  else if (currentScene === "2a")      drawScene2A();
  else if (currentScene === "2b")      drawScene2B();
  else if (currentScene === "3a")      drawScene3A();
  else if (currentScene === "3b")      drawScene3B();
  else if (currentScene === "3c")      drawScene3C();
  else if (currentScene === "3d")      drawScene3D();
  else if (currentScene === "4a")      drawScene4A();
  else if (currentScene === "4b")      drawScene4B();
  else if (currentScene === "4c")      drawScene4C();
  else if (currentScene === "4d")      drawScene4D();
  else if (currentScene === "4e")      drawScene4E();
  else if (currentScene === "4f")      drawScene4F();
  else if (currentScene === "4g")      drawScene4G();
  else if (currentScene === "4h")      drawScene4H();
}

function mousePressed() {
  if      (currentScene === "opening") mouseOpening();
  else if (currentScene === "2a")      mouseScene2A();
  else if (currentScene === "2b")      mouseScene2B();
  else if (currentScene === "3a")      mouseScene3A();
  else if (currentScene === "3b")      mouseScene3B();
  else if (currentScene === "3c")      mouseScene3C();
  else if (currentScene === "3d")      mouseScene3D();
  else if (currentScene === "4a")      mouseScene4A();
  else if (currentScene === "4b")      mouseScene4B();
  else if (currentScene === "4c")      mouseScene4C();
  else if (currentScene === "4d")      mouseScene4D();
  else if (currentScene === "4e")      mouseScene4E();
  else if (currentScene === "4f")      mouseScene4F();
  else if (currentScene === "4g")      mouseScene4G();
  else if (currentScene === "4h")      mouseScene4H();
}
