function drawScene2B() {
  drawBg(bgMid);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "Careful Climb",
    "You study each ledge before moving. Slow and steady up the mountain of junk."
  );
  drawButton(220, BTN_Y, BTN_W, BTN_H, "Take Shortcut", isMouseOver(220, BTN_Y, BTN_W, BTN_H));
  drawButton(580, BTN_Y, BTN_W, BTN_H, "Stay Safe",     isMouseOver(580, BTN_Y, BTN_W, BTN_H));
}

function mouseScene2B() {
  if (isMouseOver(220, BTN_Y, BTN_W, BTN_H)) goToScene("3c");
  if (isMouseOver(580, BTN_Y, BTN_W, BTN_H)) goToScene("3d");
}
