const btn = document.getElementById("menu-btn"),
  menu = document.getElementById("menu");

btn.addEventListener("click", () => {
  menu.classList.toggle("open");
  btn.classList.toggle("open");
});
