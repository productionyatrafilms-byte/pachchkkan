/* index.html: title screen -> Click -> four subpoints around the two intro slides */
const enterAudio = new Audio("./assets/audio/transition/5.mp3");

document.querySelector(".click").addEventListener("click", () => {
  enterAudio.currentTime = 0;
  enterAudio.play().catch(() => {});
  document.body.classList.add("intro-started");
});

new Swiper(".home-intro", {
  effect: "fade",
  fadeEffect: { crossFade: true },
  speed: 500,
  keyboard: { enabled: true },
  navigation: { prevEl: ".home-prev", nextEl: ".home-next" },
});
