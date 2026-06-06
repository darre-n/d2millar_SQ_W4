function drawScene2A() {
  drawBg(bgMid);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "Reckless Ascent",
    "You swing wildly. It's a risky move, but you progress fast!",
  );
  drawButton(
    220,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Keep Going",
    isMouseOver(220, BTN_Y, BTN_W, BTN_H),
  );
  drawButton(
    580,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Slow Down",
    isMouseOver(580, BTN_Y, BTN_W, BTN_H),
  );
}

function mouseScene2A() {
  if (isMouseOver(220, BTN_Y, BTN_W, BTN_H)) goToScene("3a");
  if (isMouseOver(580, BTN_Y, BTN_W, BTN_H)) goToScene("3b");
}
