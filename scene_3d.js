function drawScene3D() {
  drawBg(bgHigh);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "The Final Stretch",
    "Your careful, methodical approach is paying off. The summit is so close now!",
  );
  drawButton(
    220,
    BTN_Y,
    BTN_W,
    BTN_H,
    "One Final Swing",
    isMouseOver(220, BTN_Y, BTN_W, BTN_H),
  );
  drawButton(
    580,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Admire the View",
    isMouseOver(580, BTN_Y, BTN_W, BTN_H),
  );
}

function mouseScene3D() {
  if (isMouseOver(220, BTN_Y, BTN_W, BTN_H)) goToScene("4g");
  if (isMouseOver(580, BTN_Y, BTN_W, BTN_H)) goToScene("4h");
}
