function drawScene4C() {
  drawBg(bgSummit);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Made It!",
    "Patience paid off. You find your footing and reach the summit with steady hands."
  );
  drawButton(400, BTN_Y, BTN_W, BTN_H, "Start Over", isMouseOver(400, BTN_Y, BTN_W, BTN_H));
}

function mouseScene4C() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
