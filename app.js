/* =========================
   NAVBAR TOGGLE
========================= */
const setupNavToggle = () => {
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav__link');

  // Toggle menu visibility
  const toggleMenu = (show) => navMenu.classList.toggle('show', show);

  // Add event listeners safely
  if (navToggle) {
    navToggle.addEventListener('click', () => toggleMenu(true));
  }

  if (navClose) {
    navClose.addEventListener('click', () => toggleMenu(false));
  }

  // Close menu on link click (for mobile)
  navLinks.forEach(link => 
    link.addEventListener('click', () => toggleMenu(false))
  );
};

/* =========================
   BMI CALCULATOR
========================= */
const calculateBMI = () => {
  const weightInput = document.getElementById('weight');
  const heightInput = document.getElementById('height');
  const resultElement = document.getElementById('bmi-result');

  const weight = parseFloat(weightInput.value);
  const height = parseFloat(heightInput.value) / 100; // Convert cm to meters

  // Validate inputs
  if (!weight || !height || weight <= 0 || height <= 0) {
    resultElement.innerText = 'Please enter valid weight and height.';
    resultElement.classList.add('error');
    setTimeout(() => resultElement.classList.remove('error'), 3000);
    return;
  }

  // Calculate BMI
  const bmi = weight / (height ** 2);
  let category;

  switch (true) {
    case bmi < 18.5:
      category = 'Underweight';
      break;
    case bmi < 25:
      category = 'Normal weight';
      break;
    case bmi < 30:
      category = 'Overweight';
      break;
    default:
      category = 'Obese';
  }

  // Display result
  resultElement.innerText = `Your BMI: ${bmi.toFixed(2)} (${category})`;
  resultElement.classList.remove('error');
};

/* =========================
   SCROLL-UP BUTTON
========================= */
const setupScrollUp = () => {
  const scrollUp = document.getElementById('scroll-up');

  if (scrollUp) {
    window.addEventListener('scroll', () => {
      scrollUp.classList.toggle('show-scroll', window.scrollY >= 500);
    });
  }
};

/* =========================
   SCROLLREVEAL ANIMATIONS
========================= */
const setupScrollReveal = () => {
  if (typeof ScrollReveal === 'undefined') return; // Exit if ScrollReveal is not loaded

  const sr = ScrollReveal({
    distance: '60px',
    duration: 1000, // Reduced from 1500ms for faster animations
    delay: 150, // Slightly reduced from 200ms for snappier feel
    reset: true
  });

  // Define animation configurations
  const animations = [
    { selector: '.home__data, .home__img', origin: 'top' },
    { selector: '.logos__container img', origin: 'bottom' },
    { selector: '.program__card', origin: 'bottom' },
    { selector: '.choose__content', origin: 'left' },
    { selector: '.pricing__card', origin: 'bottom' },
    { selector: '.calculate__container', origin: 'top' },
    { selector: '.testimonial__card', origin: 'bottom' },
    { selector: '.faq__item', origin: 'left' },
    { selector: '.gallery__container img', origin: 'bottom' }
  ];

  // Apply animations
  animations.forEach(({ selector, origin }) => {
    sr.reveal(selector, { origin, interval: 150 }); // Reduced interval from 200ms
  });
};

/* =========================
   INITIALIZE
========================= */
document.addEventListener('DOMContentLoaded', () => {
  setupNavToggle();
  setupScrollUp();
  setupScrollReveal();
});
