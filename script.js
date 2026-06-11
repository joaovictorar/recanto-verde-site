const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');
const bookingForm = document.getElementById('bookingForm');

menuBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));

    if (target) {
      event.preventDefault();
      navMenu.classList.remove('active');
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

bookingForm.addEventListener('submit', event => {
  event.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const entrada = document.getElementById('entrada').value;
  const saida = document.getElementById('saida').value;
  const hospedes = document.getElementById('hospedes').value;

  const mensagem = `Olá! Gostaria de consultar disponibilidade na Pousada Recanto Verde.%0A%0ANome: ${nome}%0AEntrada: ${entrada}%0ASaída: ${saida}%0AHóspedes: ${hospedes}`;
  const url = `https://wa.me/5533984233922?text=${mensagem}`;

  window.open(url, '_blank');
});
