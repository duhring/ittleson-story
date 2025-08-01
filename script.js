// Simple carousel logic to move between slides by translating the track.
(() => {
  const container = document.querySelector('.carousel-container');
  const track = document.querySelector('.carousel-track');
  const prevBtn = document.querySelector('.nav-button.prev');
  const nextBtn = document.querySelector('.nav-button.next');
  const slides = Array.from(track.children);
  let currentIndex = 0;

  /**
   * Show the slide at the given index and hide others.  Also update
   * navigation button states.
   */
  function showSlide(index) {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    currentIndex = index;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;
  }

  // Event listeners for navigation
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      showSlide(currentIndex - 1);
    }
  });
  nextBtn.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) {
      showSlide(currentIndex + 1);
    }
  });

  // Initialize state once the page has fully loaded.  Waiting for
  // the load event ensures that images and styles have been applied.
  window.addEventListener('load', () => {
    showSlide(0);
  });
})();