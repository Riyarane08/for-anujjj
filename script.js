const openButton = document.getElementById("openLetter");
const letterSection = document.getElementById("letterSection");
const memories = document.getElementById("memories");
const ending = document.getElementById("ending");

openButton.addEventListener("click", () => {
  [letterSection, memories, ending].forEach(section => section.classList.add("reveal"));
  openButton.textContent = "Your letter is open ♡";
  openButton.disabled = true;
  setTimeout(() => letterSection.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
});

document.getElementById("backTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Tiny twinkling stars in the background.
const stars = document.querySelector(".stars");
for (let i = 0; i < 38; i++) {
  const star = document.createElement("span");
  star.className = "star";
  star.textContent = Math.random() > 0.5 ? "✦" : "·";
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;
  star.style.fontSize = `${8 + Math.random() * 10}px`;
  star.style.animationDelay = `${Math.random() * 4}s`;
  stars.appendChild(star);
}

// A few soft floating hearts, not too many.
const heartsLayer = document.querySelector(".hearts-layer");
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "✧";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${13 + Math.random() * 15}px`;
  const duration = 9 + Math.random() * 7;
  heart.style.animationDuration = `${duration}s`;
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}
setInterval(makeHeart, 1800);
