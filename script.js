const images = document.querySelectorAll(".clickable");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.getElementById("close");

images.forEach(img => {
  img.addEventListener("click", () => {
    modal.classList.add("active");
    modalImg.src = img.dataset.full;
  });
});

closeBtn.onclick = () => {
  modal.classList.remove("active");
};

modal.onclick = (e) => {
  if (e.target !== modalImg) {
    modal.classList.remove("active");
  }
};