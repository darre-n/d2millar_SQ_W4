function drawScene4F() {
  drawBg(bgBase);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Fall",
    "Doubt crept in and you hesitated for too long, sending you sliding back down to the start!",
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

function mouseScene4F() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
