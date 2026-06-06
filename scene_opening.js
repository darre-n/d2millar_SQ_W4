function drawOpening() {
  drawBg(bgBase);
  drawOverlay();
  drawCharacter();
  drawSceneText("Getting Over It", "A choose your own adventure");
  drawButton(
    220,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Swing Hard",
    isMouseOver(220, BTN_Y, BTN_W, BTN_H),
  );
  drawButton(
    580,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Plan Your Route",
    isMouseOver(580, BTN_Y, BTN_W, BTN_H),
  );
}

function mouseOpening() {
  if (isMouseOver(220, BTN_Y, BTN_W, BTN_H)) goToScene("2a");
  if (isMouseOver(580, BTN_Y, BTN_W, BTN_H)) goToScene("2b");
}
