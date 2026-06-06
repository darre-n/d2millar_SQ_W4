function drawScene3C() {
  drawBg(bgHigh);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "Orange Hell",
    "Oh uh, the shortcut cuts straight through Orange Hell. Was this the right move?",
  );
  drawButton(
    220,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Power Through",
    isMouseOver(220, BTN_Y, BTN_W, BTN_H),
  );
  drawButton(
    580,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Second-Guess",
    isMouseOver(580, BTN_Y, BTN_W, BTN_H),
  );
}

function mouseScene3C() {
  if (isMouseOver(220, BTN_Y, BTN_W, BTN_H)) goToScene("4e");
  if (isMouseOver(580, BTN_Y, BTN_W, BTN_H)) goToScene("4f");
}
