function drawScene4D() {
  drawBg(bgBase);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Fall",
    "You rested too long and lost your grip! You slide all the way back to the bottom.",
  );
  drawButton(
    400,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Start Over",
    isMouseOver(400, BTN_Y, BTN_W, BTN_H),
  );
}

function mouseScene4D() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
