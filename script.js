const toggle = document.getElementById('themeToggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    toggle.textContent = document.body.classList.contains('dark') ? '☀' : '☾';
  });
}
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
