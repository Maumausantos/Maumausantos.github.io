function menuShow() {
  let menu = document.getElementById("menu");
  menu.classList.toggle("open");
}

const links = document.querySelectorAll(".menu-link");

links.forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("menu").classList.remove("open");
  });
});
