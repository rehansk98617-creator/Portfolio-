const page = document.documentElement;
const themeButton = document.querySelector('#theme-toggle');
const form = document.querySelector('#contact-form');
const status = document.querySelector('#status');

themeButton.hidden = false;
themeButton.onclick = () => {
  const isDark = page.dataset.theme === 'dark';
  page.dataset.theme = isDark ? 'light' : 'dark';
  themeButton.textContent = isDark ? 'Switch to dark mode' : 'Switch to light mode';
};

form.oninput = () => { status.textContent = ''; };
form.addEventListener('invalid', () => {
  status.className = 'error';
  status.textContent = 'Enter your name, a valid email address, and a message.';
}, true);

form.onsubmit = (event) => {
  event.preventDefault();
  const filled = form.elements.name.value.trim() && form.elements.message.value.trim();
  status.className = filled ? '' : 'error';
  status.textContent = filled ? 'Your message passed validation.' : 'Enter a name and message with text.';
};

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate([
        { opacity: .4, transform: 'translateY(24px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 550, easing: 'ease-out' });
    }
  }, { threshold: .1 });

  document.querySelectorAll('main section').forEach(section => observer.observe(section));
}
