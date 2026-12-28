(() => {
  const menu = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const links = [...document.querySelectorAll('.nav-link')];
  const mobileQuery = window.matchMedia('(max-width: 780px)');

  const setMenu = (open, restoreFocus = false) => {
    const isOpen = mobileQuery.matches && open;
    sidebar.classList.toggle('open', isOpen);
    sidebar.inert = mobileQuery.matches && !isOpen;
    sidebar.setAttribute('aria-hidden', String(mobileQuery.matches && !isOpen));
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.setAttribute('aria-label', isOpen ? 'Close documentation navigation' : 'Open documentation navigation');
    if (restoreFocus && mobileQuery.matches) menu.focus();
  };

  setMenu(false);
  menu.addEventListener('click', () => {
    const open = !sidebar.classList.contains('open');
    setMenu(open);
    if (open) links[0]?.focus();
  });
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('open')) setMenu(false, true);
  });
  document.addEventListener('click', event => {
    if (sidebar.classList.contains('open') && !sidebar.contains(event.target) && !menu.contains(event.target)) setMenu(false);
  });
  const handleBreakpoint = () => setMenu(false);
  mobileQuery.addEventListener?.('change', handleBreakpoint);

  const sections = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-18% 0px -68% 0px' });
    sections.forEach(section => observer.observe(section));
  }

  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Copied';
      window.setTimeout(() => { button.textContent = original; }, 1400);
    } catch (_) {
      button.textContent = 'Select command';
      window.setTimeout(() => { button.textContent = original; }, 1800);
    }
  }));

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();