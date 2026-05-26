<<<<<<< HEAD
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
=======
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
>>>>>>> 4ba770de5787577aca8605984dcdd73f5b193e50
};