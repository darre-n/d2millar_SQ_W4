function drawScene3A() {
  drawBg(bgHigh);
  drawOverlay();
  drawCharacter();
  drawSceneText(
    "Devil's Chimney",
    "You're almost at the summit! But first, the chimney looms above. What's the move?",
  );
  drawButton(
    220,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Go For It",
    isMouseOver(220, BTN_Y, BTN_W, BTN_H),
  );
  drawButton(
    580,
    BTN_Y,
    BTN_W,
    BTN_H,
    "Hesitate",
    isMouseOver(580, BTN_Y, BTN_W, BTN_H),
  );
}

function mouseScene3A() {
  if (isMouseOver(220, BTN_Y, BTN_W, BTN_H)) goToScene("4a");
  if (isMouseOver(580, BTN_Y, BTN_W, BTN_H)) goToScene("4b");
}
