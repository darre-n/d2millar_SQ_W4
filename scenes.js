// ============================================================
// scenes.js: Drawing Functions
// ============================================================

function drawBg(img) {
  image(img, 0, 0, width, height);
}

function drawCharacter() {
  image(charImg, 630, 240, 120, 175);
}

function drawOverlay() {
  fill(0, 0, 0, 130);
  noStroke();
  rect(0, 0, width, height);
}

function drawButton(x, y, w, h, label, isHovered) {
  push();
  rectMode(CENTER);
  fill(isHovered ? color(80, 80, 100) : color(40, 40, 60));
  stroke(isHovered ? color(180, 180, 220) : color(80, 80, 100));
  strokeWeight(2);
  rect(x, y, w, h, 8);
  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(16);
  text(label, x, y);
  pop();
}

function isMouseOver(x, y, w, h) {
  return (
    mouseX > x - w / 2 &&
    mouseX < x + w / 2 &&
    mouseY > y - h / 2 &&
    mouseY < y + h / 2
  );
}

function drawSceneText(title, body) {
  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(32);
  text(title, width / 2, 65);
  textSize(15);
  text(body, width / 2 - 280, 195, 560, 140);
}
