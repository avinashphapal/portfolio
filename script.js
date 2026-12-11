const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
function openImage(src, alt = "Enlarged project visual") {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}
function closeImage() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  lightboxImage.src = "";
}
document.querySelectorAll("[data-image]").forEach(item => {
  item.addEventListener("click", () => {
    const image = item.querySelector("img");
    openImage(item.dataset.image, image ? image.alt : "Project image");
  });
});
document.getElementById("closeLightbox").addEventListener("click", closeImage);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeImage();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeImage();
});
document.getElementById("year").textContent = new Date().getFullYear();
