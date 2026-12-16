const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("active");

  const isOpen = mainNav.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

/* ========================================
   HERO SLIDER
======================================== */

const heroSlides = document.querySelectorAll(".hero-slide");
const heroNext = document.querySelector(".hero-next");
const heroPrev = document.querySelector(".hero-prev");

let currentHeroSlide = 0;
let heroInterval;

function showHeroSlide(index) {
  heroSlides[currentHeroSlide].classList.remove("active");

  currentHeroSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlides[currentHeroSlide].classList.add("active");
}

function nextHeroSlide() {
  showHeroSlide(currentHeroSlide + 1);
}

function prevHeroSlide() {
  showHeroSlide(currentHeroSlide - 1);
}

function startHeroAutoplay() {
  clearInterval(heroInterval);

  heroInterval = setInterval(() => {
    nextHeroSlide();
  }, 6000);
}

if (heroSlides.length > 1 && heroNext && heroPrev) {
  heroNext.addEventListener("click", () => {
    nextHeroSlide();
    startHeroAutoplay();
  });

  heroPrev.addEventListener("click", () => {
    prevHeroSlide();
    startHeroAutoplay();
  });

  startHeroAutoplay();
}
