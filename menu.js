function toggleMenu() {
  const nav = document.querySelector('.nav-links');
  nav.classList.toggle('show');
}

// Close menu when clicking outside (on small screens)
document.addEventListener('click', function (e) {
  const nav = document.querySelector('.nav-links');
  const menuIcon = document.querySelector('.menu-icon');

  if (!nav.contains(e.target) && !menuIcon.contains(e.target)) {
    nav.classList.remove('show');
  }
});

function toggleTheme(e) {
  e.stopPropagation(); // Prevent menu from closing when theme is toggled
  const body = document.body;
  const t = document.getElementById('theme-toggle');
  body.classList.toggle('dark-mode');
  t.classList.toggle('bx-moon');
  t.classList.toggle('bx-sun');
}


