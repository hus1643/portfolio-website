const rootStyle = document.documentElement.style;

/**
 * Updates dynamic directional shadow offsets based on pointer position.
 */
function updateShadowFromCursor(clientX, clientY) {
  const width = Math.max(window.innerWidth || 1, 1);
  const height = Math.max(window.innerHeight || 1, 1);

  const nx = ((clientX / width) * 2) - 1;
  const ny = ((clientY / height) * 2) - 1;

  const dx = Math.max(-1, Math.min(1, nx));
  const dy = Math.max(-1, Math.min(1, ny));

  rootStyle.setProperty("--shadow-dx-sm", `${(dx * 1.5).toFixed(2)}px`);
  rootStyle.setProperty("--shadow-dy-sm", `${(dy * 1.5).toFixed(2)}px`);
  rootStyle.setProperty("--shadow-dx-md", `${(dx * 3.5).toFixed(2)}px`);
  rootStyle.setProperty("--shadow-dy-md", `${(dy * 3.5).toFixed(2)}px`);
  rootStyle.setProperty("--shadow-dx-lg", `${(dx * 6).toFixed(2)}px`);
  rootStyle.setProperty("--shadow-dy-lg", `${(dy * 6).toFixed(2)}px`);
}

window.addEventListener("mousemove", (event) => {
  updateShadowFromCursor(event.clientX, event.clientY);
});

window.addEventListener("touchstart", () => {
  updateShadowFromCursor(window.innerWidth / 2, window.innerHeight / 2);
});

updateShadowFromCursor(window.innerWidth / 2, window.innerHeight / 2);
