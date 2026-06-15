const menuButton = document.querySelector(".menu-button");
const mobileMenu = document.querySelector(".mobile-menu");

menuButton?.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

mobileMenu?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    mobileMenu.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  }
});

const checklist = document.querySelector("[data-checklist]");
const storageKey = "redes-da-mare-routine";

if (checklist) {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  const inputs = [...checklist.querySelectorAll("input")];

  inputs.forEach((input, index) => {
    input.checked = Boolean(saved[index]);
    input.addEventListener("change", () => {
      localStorage.setItem(storageKey, JSON.stringify(inputs.map((item) => item.checked)));
    });
  });
}
