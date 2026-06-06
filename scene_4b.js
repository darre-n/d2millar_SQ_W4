function drawScene4B() {
  drawBg(bgBase);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Fall",
    "Hesitation costs everything. You tumble all the way back to the beginning."
  );
  drawButton(400, BTN_Y, BTN_W, BTN_H, "Start Over", isMouseOver(400, BTN_Y, BTN_W, BTN_H));
}

function mouseScene4B() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
