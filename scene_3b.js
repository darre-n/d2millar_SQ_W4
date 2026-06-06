function drawScene3B() {
  drawBg(bgMid);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "Stable Rock",
    "You take a breather on a wide flat rock. The summit is visible above, so it's time to make a move.",
  );
  drawButton(
    220,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Keep Pushing",
    isMouseOver(220, BTN_Y, BTN_W, BTN_H),
  );
  drawButton(
    580,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Rest a Little Longer",
    isMouseOver(580, BTN_Y, BTN_W, BTN_H),
  );
}

function mouseScene3B() {
  if (isMouseOver(220, BTN_Y, BTN_W, BTN_H)) goToScene("4c");
  if (isMouseOver(580, BTN_Y, BTN_W, BTN_H)) goToScene("4d");
}
