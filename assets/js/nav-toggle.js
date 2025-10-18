const toggle = document.querySelector('.navbar-toggle');
const navLinks = document.querySelector('.navbar-links');

toggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});
