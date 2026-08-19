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

// Custom Select implementation
document.addEventListener('DOMContentLoaded', () => {
  const selects = document.querySelectorAll('.quote-form select');
  
  selects.forEach(select => {
    // Hide original select
    select.style.display = 'none';
    
    // Create wrapper
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select-wrapper';
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    
    // Create custom display
    const display = document.createElement('div');
    display.className = 'custom-select-display';
    display.textContent = select.options[select.selectedIndex].text;
    wrapper.appendChild(display);
    
    // Create custom options list
    const optionsList = document.createElement('div');
    optionsList.className = 'custom-select-options';
    
    Array.from(select.options).forEach((option, index) => {
      const optionItem = document.createElement('div');
      optionItem.className = 'custom-select-option';
      if (index === select.selectedIndex) optionItem.classList.add('selected');
      optionItem.textContent = option.text;
      
      optionItem.addEventListener('click', (e) => {
        e.stopPropagation();
        // Update original select
        select.selectedIndex = index;
        // Trigger change event on original select just in case
        select.dispatchEvent(new Event('change'));
        // Update display
        display.textContent = option.text;
        // Update selected class
        optionsList.querySelectorAll('.custom-select-option').forEach(el => el.classList.remove('selected'));
        optionItem.classList.add('selected');
        // Close dropdown
        wrapper.classList.remove('open');
      });
      
      optionsList.appendChild(optionItem);
    });
    
    wrapper.appendChild(optionsList);
    
    // Toggle dropdown
    display.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      // Close other open selects
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        if (w !== wrapper) w.classList.remove('open');
      });
      wrapper.classList.toggle('open');
    });
    
    // Close on outside click
    document.addEventListener('click', () => {
      wrapper.classList.remove('open');
    });
  });
});
