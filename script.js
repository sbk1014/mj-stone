const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
    });
  });
}

const slides = [...document.querySelectorAll('.hero-slide')];
const dotsWrap = document.querySelector('.hero-dots');
const prevBtn = document.querySelector('.hero-prev');
const nextBtn = document.querySelector('.hero-next');
let currentIndex = 0;
let autoTimer;

const buildDots = () => {
  if (!dotsWrap) return;
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `${index + 1}번 슬라이드`);
    dot.addEventListener('click', () => setSlide(index));
    dotsWrap.appendChild(dot);
  });
};

const setSlide = (index) => {
  currentIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle('active', i === currentIndex));
  dotsWrap?.querySelectorAll('button').forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
};

const startAuto = () => {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => setSlide(currentIndex + 1), 5000);
};

if (slides.length > 1) {
  buildDots();
  setSlide(0);
  startAuto();

  prevBtn?.addEventListener('click', () => {
    setSlide(currentIndex - 1);
    startAuto();
  });

  nextBtn?.addEventListener('click', () => {
    setSlide(currentIndex + 1);
    startAuto();
  });
}

const form = document.querySelector('.inquiry');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  alert('문의가 접수되었습니다. 빠르게 연락드리겠습니다.');
  form.reset();
});
