const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  mainNav.classList.toggle("active");

  const isOpen = mainNav.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});