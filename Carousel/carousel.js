

const slides = document.querySelectorAll('.slide');
let currentSlide = 0;

slides[0].classList.add('active');

function showNextSlide() {
  slides[currentSlide].style.transform = 'translateX(-100%)';
  setTimeout(() => {
    slides[currentSlide].classList.remove('active');
    slides[currentSlide].style.transform = '';
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
    slides[currentSlide].style.transform = 'translateX(100%)';
    setTimeout(() => {
      slides[currentSlide].style.transform = '';
    }, 100);
  }, 500);
}

setInterval(showNextSlide, 3000); // Change slide every 3 seconds