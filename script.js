const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");

document.querySelectorAll(".memory-card").forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.full;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox || event.target.classList.contains("close-lightbox")) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

document.getElementById("wishBtn").addEventListener("click", () => {
  const message = document.getElementById("wishMessage");
  message.classList.add("show");
  document.getElementById("wishBtn").textContent = "A wish just for you 💗";
  // A small burst of celebratory sparkles.
  for (let i = 0; i < 24; i++) {
    const sparkle = document.createElement("span");
    sparkle.textContent = ["✦", "✧", "♥", "•"][i % 4];
    sparkle.className = "confetti";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    sparkle.style.animationDelay = `${Math.random() * 0.5}s`;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 2200);
  }
});
