/** Scatter twinkling stars across the .stars layer. Idempotent. */
export function initStars() {
  const layer = document.querySelector(".stars");
  if (!layer || layer.childElementCount > 0) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < 80; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
    star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
    const roll = Math.random();
    const size = roll < 0.65 ? 1 : roll < 0.92 ? 2 : 3;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.setProperty("--star-dur", `${(2.5 + Math.random() * 4.5).toFixed(2)}s`);
    star.style.setProperty("--star-delay", `${(Math.random() * 6).toFixed(2)}s`);
    frag.appendChild(star);
  }
  layer.appendChild(frag);
}

// Runs when this module is loaded directly (subpages) or via initPage.
initStars();
