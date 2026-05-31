const actionButtons = document.querySelectorAll('.nav-right, .cta-btn');
const navLinks = document.querySelectorAll('.nav-mid a[href^="#"]');
const quoteForm = document.querySelector('#devis-form');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');

const getOpenMenuHeight = () => {
  if (!mobileMenu?.classList.contains('is-open')) {
    return 0;
  }

  const styles = window.getComputedStyle(mobileMenu);
  return mobileMenu.getBoundingClientRect().height + (Number.parseFloat(styles.marginTop) || 0);
};

const scrollToTarget = (target, hash) => {
  const targetTop = target.getBoundingClientRect().top + window.pageYOffset - getOpenMenuHeight();

  closeMobileMenu();
  window.scrollTo({ top: Math.max(targetTop, 0), behavior: 'smooth' });

  if (hash) {
    window.history.pushState(null, '', hash);
  }
};

const closeMobileMenu = () => {
  menuToggle?.classList.remove('is-open');
  mobileMenu?.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
};

actionButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.querySelector('#contact');

    if (target) {
      scrollToTarget(target, '#contact');
    }
  });
});

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.classList.toggle('is-open');

  mobileMenu?.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));

    if (!target) {
      return;
    }

    event.preventDefault();
    scrollToTarget(target, link.getAttribute('href'));
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMobileMenu();
  }
});

quoteForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(quoteForm);
  const subject = 'Demande de devis PragmaBAT';
  const body = [
    `Nom: ${data.get('name')}`,
    `Contact: ${data.get('contact')}`,
    `Type de projet: ${data.get('project')}`,
    '',
    'Message:',
    data.get('message') || 'Non renseigné'
  ].join('\n');

  window.location.href = `mailto:pragmabat@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
