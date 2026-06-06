function drawScene4E() {
  drawBg(bgSummit);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Made It!",
    "Orange Hell could not stop you. The summit is real. You earned every inch of it."
  );
  drawButton(400, BTN_Y, BTN_W, BTN_H, "Start Over", isMouseOver(400, BTN_Y, BTN_W, BTN_H));
}

function mouseScene4E() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
