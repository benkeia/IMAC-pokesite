const burgerBtn = document.querySelector(".burger-btn");
const nav = document.querySelector("header nav");

burgerBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  burgerBtn.setAttribute("aria-expanded", isOpen);
  burgerBtn.textContent = isOpen ? "✕" : "☰";
});
