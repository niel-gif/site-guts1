const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.textContent = isOpen ? '×' : '☰';
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));

const search = document.getElementById('commandSearch');
const commands = [...document.querySelectorAll('.command')];
const noResults = document.getElementById('noResults');

search.addEventListener('input', () => {
  const term = search.value.trim().toLowerCase();
  let visible = 0;
  commands.forEach(command => {
    const match = command.textContent.toLowerCase().includes(term);
    command.hidden = !match;
    if (match) visible++;
  });
  noResults.hidden = visible > 0;
});

const toast = document.getElementById('toast');
let toastTimer;

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      toast.textContent = `${button.dataset.copy} copiado!`;
    } catch {
      toast.textContent = 'Não foi possível copiar automaticamente.';
    }
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
  });
});
