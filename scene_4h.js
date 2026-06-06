function drawScene4H() {
  drawBg(bgBase);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Fall",
    "The view was beautiful, but unfortunately the fall was not. A little wind sent you tumbling down!",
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

function mouseScene4H() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
