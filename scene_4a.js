function drawScene4A() {
  drawBg(bgSummit);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Made It!",
    "The speedy approach paid off and you stand atop the world",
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

function mouseScene4A() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
