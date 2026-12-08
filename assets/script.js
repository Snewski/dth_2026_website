// here we state global variables

const articles = Array.from(document.getElementsByClassName("carouselArt"));
const btnLeft = document.getElementById("carouselBtnLeft");
const btnRight = document.getElementById("carouselBtnRight");

// Change banner for each page
const page = new URLSearchParams(window.location.search).get("page");
const hero = document.getElementById("pageHero");
// page === null is basically the front page, which is equivalent to page one
if (page === null || page === "page_one") {
  hero.classList.add("hero-page-one");
} else if (page === "page_two") {
  hero.classList.add("hero-page-two");
} else if (page === "page_three") {
  hero.classList.add("hero-page-three");
} else if (page === "page_four") {
  hero.classList.add("hero-page-four");
}


let artInFocus;

articles.forEach((art) => {
  if (!art.classList.contains("outOfFocusArt")) {
    return (artInFocus = art.dataset.artid);
  }
});

const featureArt = (i) => {
  articles.forEach((art) => {
    if (art.dataset.artid == i) {
      art.classList.remove("outOfFocusArt");
      art.classList.add("inFocusArt")
    } else {
      art.classList.add("outOfFocusArt");
      art.classList.remove("inFocusArt")
    }
  });
};

const moveCarousel = (e, direction) => {
  let current = parseInt(artInFocus);

  if (direction === "next" && current < 4) {
    current++;
  } else if (direction === "prev" && current > 1) {
    current--;
  }

  artInFocus = current.toString();
  featureArt(artInFocus);

  btnLeft.disabled = current === 1;
  btnLeft.classList.toggle("btnDisabled", current === 1);

  btnRight.disabled = current === 4;
  btnRight.classList.toggle("btnDisabled", current === 4);
};

// only pages that have a carousel get the buttons wired up
if (btnLeft && btnRight) {
  btnLeft.addEventListener("click", (e) => moveCarousel(e, "prev"));
  btnRight.addEventListener("click", (e) => moveCarousel(e, "next"));
}

// Allows for Sound to be played on the 2nd page
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const page = params.get("page");

  const music = document.getElementById("bgMusic");

  if (page === "page_two") {
    music.play().catch(() => {
      console.log("Autoplay was blocked by the browser.");
    });
  } else {
    music.pause();
    music.currentTime = 0;
  }
});


