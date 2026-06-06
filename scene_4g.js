function drawScene4G() {
  drawBg(bgSummit);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "You Made It!",
    "One last final swing sent you flying upward to the top",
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

function mouseScene4G() {
  if (isMouseOver(400, BTN_Y, BTN_W, BTN_H)) goToScene("opening");
}
