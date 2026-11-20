const photos = [
  ["media/treble-01.png","01 — THE DUO"],["media/treble-02.png","02 — PHONE BUSINESS"],
  ["media/treble-03.png","03 — CANDID STUDY"],["media/treble-04.png","04 — HANDS ON"],
  ["media/treble-05.png","05 — ON THE RECORD"],["media/treble-06.png","06 — A RARE SMILE"],
  ["media/treble-07.png","07 — INTERMISSION"],["media/treble-08.png","08 — COMPETITIVE ERA"],
  ["media/treble-09.png","09 — ON THE MOVE"],["media/treble-10.png","10 — OUTDOORS, APPARENTLY"]
];

const viewer = document.querySelector("#viewer");
const viewerImage = document.querySelector("#viewer-image");
const viewerCaption = document.querySelector("#viewer-caption");
const viewerCount = document.querySelector("#viewer-count");
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  viewerImage.src = photos[currentPhoto][0];
  viewerCaption.textContent = photos[currentPhoto][1];
  viewerCount.textContent = `${String(currentPhoto + 1).padStart(2, "0")} / ${photos.length}`;
}
document.querySelectorAll(".shot").forEach(button => {
  button.addEventListener("click", () => {
    showPhoto(Number(button.dataset.index));
    viewer.showModal();
  });
});
document.querySelector(".viewer-close").addEventListener("click", () => viewer.close());
document.querySelector(".viewer-prev").addEventListener("click", () => showPhoto(currentPhoto - 1));
document.querySelector(".viewer-next").addEventListener("click", () => showPhoto(currentPhoto + 1));
viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });
document.addEventListener("keydown", event => {
  if (!viewer.open) return;
  if (event.key === "ArrowLeft") showPhoto(currentPhoto - 1);
  if (event.key === "ArrowRight") showPhoto(currentPhoto + 1);
});

document.querySelector("#shuffle-quote").addEventListener("click", () => {
  const stack = document.querySelector("#quote-stack");
  const cards = [...stack.children];
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  cards.forEach(card => stack.appendChild(card));
});

const progressBar = document.querySelector("#progress-bar");
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const value = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressBar.style.width = `${value}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();
