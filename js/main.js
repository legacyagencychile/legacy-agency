(() => {
  const WHATSAPP_NUMBER = '56900000000'; // [EDITAR] Número real con código de país, sin + ni espacios.
  const DEFAULT_MESSAGE = 'Hola, Legacy Agency. Me gustaría conversar sobre una página web o diseño para mi negocio.';
  document.querySelectorAll('[data-wa]').forEach((link) => {
    const service = link.dataset.service;
    const message = service ? `Hola, Legacy Agency. Me interesa cotizar ${service}. ¿Podemos conversar?` : DEFAULT_MESSAGE;
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    link.target = '_blank'; link.rel = 'noopener noreferrer';
  });
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  if (toggle && nav) toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('is-open', !open);
  });
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();