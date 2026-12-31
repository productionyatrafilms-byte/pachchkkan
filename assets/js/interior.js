/* interior.html?topic=1..4 - one page, four topics. Text lives in data.js (in-<topic>-<slide>). */
const TOPIC_SLIDES = { 1: 7, 2: 20, 3: 2, 4: 3 };
const LAST_TOPIC = 4;
// topic 1's last slide is Prahar: reached with its own button, and its video is Prahar.mp4
const PRAHAR = { topic: 1, slide: 7 };

const cardWrapper = document.querySelector(".it-cards .swiper-wrapper");
const textWrapper = document.querySelector(".it-texts .swiper-wrapper");
const title = document.querySelector(".it-title h1");
const prevArrow = document.querySelector(".it-prev");
const nextArrow = document.querySelector(".it-next");
const topicNext = document.querySelector(".it-topic-next:not(.it-prahar)");
const praharButton = document.querySelector(".it-prahar");
const pranam = document.querySelector(".it-pranam");

let topic = 1;
let cards = null;
let texts = null;

function currentLang() {
  return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
}

function line(tag, className, key) {
  if (SITE_DATA[key] === undefined) return "";
  return `<${tag} class="${className}" data-lang-key="${key}"></${tag}>`;
}

function buildSlides() {
  let cardHtml = "";
  let textHtml = "";

  for (let n = 1; n <= TOPIC_SLIDES[topic]; n++) {
    const key = `in-${topic}-${n}`;
    const long = (SITE_DATA[key] || "").length > 150 ? " is-long" : "";

    const file = topic === PRAHAR.topic && n === PRAHAR.slide ? "Prahar" : n;
    cardHtml += `<div class="swiper-slide"><video src="./assets/videos/${topic}/${file}.mp4" muted loop playsinline disablepictureinpicture preload="none"></video></div>`;
    // the Prahar slide shows its name in the page title, not in the text box
    const name = file === "Prahar" ? "" : line("h2", "it-name", `${key}-name`);
    textHtml += `<div class="swiper-slide${long}">${line("p", "it-lead", `${key}-lead`)}${name}${line("p", "it-body", key)}</div>`;
  }

  cardWrapper.innerHTML = cardHtml;
  textWrapper.innerHTML = textHtml;
}

// only the slide on screen loads and plays
function playSlideVideo() {
  cardWrapper.querySelectorAll("video").forEach((video, i) => {
    if (i === cards.activeIndex) {
      video.preload = "auto";
      video.play().catch(() => {});
    } else {
      video.pause();
      video.preload = "none";
    }
  });
}

function updateControls() {
  const isEnd = cards.isEnd;

  // the Prahar slide has its own background and title
  const onPrahar = topic === PRAHAR.topic && cards.activeIndex === PRAHAR.slide - 1;
  document.body.classList.toggle("is-prahar", onPrahar);
  title.dataset.langKey = onPrahar ? `in-${topic}-${PRAHAR.slide}-name` : `home-point-${topic}`;
  applyLanguage(currentLang());
  cards.update(); // the card changes size on the Prahar slide
  prevArrow.hidden = cards.isBeginning;
  const beforePrahar = topic === PRAHAR.topic && cards.activeIndex === PRAHAR.slide - 2;
  praharButton.hidden = !beforePrahar;
  nextArrow.hidden = isEnd || beforePrahar;
  topicNext.hidden = !(isEnd && topic < LAST_TOPIC);
  pranam.classList.toggle("is-visible", isEnd && topic === LAST_TOPIC);
}

function showTopic(number) {
  topic = number;

  if (cards) cards.destroy(true, true);
  if (texts) texts.destroy(true, true);

  for (let n = 1; n <= LAST_TOPIC; n++) {
    document.body.classList.toggle(`show-${n}`, n === topic);
  }
  document.querySelectorAll(".it-tab").forEach((tab) => {
    tab.classList.toggle("is-active", Number(tab.dataset.topic) === topic);
  });

  title.dataset.langKey = `home-point-${topic}`;
  if (topic < LAST_TOPIC) topicNext.dataset.langKey = `home-point-${topic + 1}`;

  buildSlides();
  applyLanguage(currentLang());

  const options = {
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: 500,
  };

  texts = new Swiper(".it-texts", { ...options, allowTouchMove: false });
  // pictures slide sideways; the text under them cross-fades
  cards = new Swiper(".it-cards", {
    speed: 600,
    keyboard: { enabled: true },
    on: {
      slideChange(swiper) {
        texts.slideTo(swiper.activeIndex);
        updateControls();
        playSlideVideo();
      },
    },
  });
  updateControls();
  playSlideVideo();

  history.replaceState(null, "", `?topic=${topic}`);
}

prevArrow.addEventListener("click", () => cards.slidePrev());

nextArrow.addEventListener("click", () => cards.slideNext());

praharButton.addEventListener("click", () => {
  playSwiperSound();
  cards.slideNext();
});

topicNext.addEventListener("click", () => {
  playSwiperSound();
  showTopic(topic + 1);
});

// side tabs and the points on the sun path both open a topic
document.querySelectorAll(".it-tab, .it-dot").forEach((tab) => {
  tab.addEventListener("click", () => {
    topicAudio.currentTime = 0;
    topicAudio.play().catch(() => {});
    showTopic(Number(tab.dataset.topic));
  });
});

const asked = Number(new URLSearchParams(window.location.search).get("topic"));
showTopic(TOPIC_SLIDES[asked] ? asked : 1);
