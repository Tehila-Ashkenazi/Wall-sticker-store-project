//תמונות מתחלפות
let currentSlide = 0;
let slides = document.querySelectorAll(".slide");
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}
// כל 3 שניות
setInterval(nextSlide, 3000);
// מציג את טופס ההרשמה וההתחברות
 document.getElementById("user").classList.remove("user");
    