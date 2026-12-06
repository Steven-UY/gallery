// Masonry for .gallery-set: each piece takes as many 1px rows as it is tall
// (plus a gap), so a short piece no longer leaves empty space under it.
const ZOOM = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--zoom")) || 1; // from style.css
const GAP = Math.round(12 * ZOOM); // keep in step with column-gap in style.css

const layoutGallery = () => {
  document.querySelectorAll(".gallery-set .piece").forEach((piece) => {
    piece.style.gridRowEnd = "auto"; // reset so we measure its natural height
    const h = piece.getBoundingClientRect().height;
    piece.style.gridRowEnd = `span ${Math.ceil(h) + GAP}`;
  });
};

// Pieces marked data-fit render their sketch as if it had the whole window
// (same as opening it on its own), then scale it down to fit the piece, so the
// proportions and text sizes match the standalone page.
const fitFrames = () => {
  document.querySelectorAll(".gallery-set .piece[data-fit]").forEach((piece) => {
    const frame = piece.querySelector("iframe");
    const designW = window.innerWidth / ZOOM; // the window size at the reference zoom
    const scale = piece.clientWidth / designW;
    frame.style.width = `${designW}px`;
    frame.style.height = `${piece.clientHeight / scale}px`;
    frame.style.transform = `scale(${scale})`;
  });
};

const layout = () => {
  layoutGallery();
  fitFrames();
};

layout();
window.addEventListener("resize", layout);
document.fonts.ready.then(layout); // captions change height once the web fonts arrive
