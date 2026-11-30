const filters = document.querySelector('.filters');
const cards = document.querySelectorAll('.card[data-topic]');
filters.hidden = false;
filters.addEventListener('click', event => {
  const selected = event.target.closest('button[data-show]');
  if (!selected) return;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  for (const card of cards) {
    card.hidden = selected.dataset.show !== 'all' && card.dataset.topic !== selected.dataset.show;
  }
});

const form = document.querySelector('#contacto form');
form.addEventListener('formdata', ({ formData }) => {
  const name = formData.get('name').trim();
  const email = formData.get('email').trim();
  const message = formData.get('body').trim();
  const english = document.documentElement.lang === 'en';
  const subject = (english ? 'Portfolio enquiry from ' : 'Consulta desde el portafolio de ') + name;
  formData.set('su', subject);
  formData.set('body', `${message}\n\n${name}\n${email}`);
  formData.delete('name');
  formData.delete('email');
});

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const welcome = document.querySelector('.welcome');
const typed = welcome.querySelector('.typing');
const phrases = document.documentElement.lang === 'en'
  ? ['I automate networks and secure cloud infrastructure.', 'I explore Big Data and AI.', 'I enjoy open source software and Linux.']
  : ['Automatizo redes y protejo infraestructuras cloud.', 'Exploro el Big Data y la inteligencia artificial.', 'Disfruto del software libre y de Linux.'];
let timer;
function stopTyping() {
  clearTimeout(timer);
  welcome.classList.remove('typing-running');
}
function animateIntro() {
  if (motion.matches) return;
  welcome.classList.add('typing-running');
  let phrase = 0;
  let letters = 0;
  function tick() {
    typed.textContent = phrases[phrase].slice(0, ++letters);
    if (letters < phrases[phrase].length) timer = setTimeout(tick, 33);
    else if (++phrase < phrases.length) {
      letters = 0;
      timer = setTimeout(tick, 1400);
    } else timer = setTimeout(stopTyping, 1400);
  }
  tick();
}
animateIntro();
motion.addEventListener('change', stopTyping);
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('enter-view');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.skills article,.degree-icon,.card').forEach(el => observer.observe(el));
}

