const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const desktopNavigation = window.matchMedia('(min-width: 1024px)');

function setMenuOpen(isOpen) {
  if (!menuButton || !navigation) return;
  const desktop = desktopNavigation.matches;
  const open = desktop || isOpen;
  menuButton.setAttribute('aria-expanded', String(!desktop && isOpen));
  navigation.dataset.open = String(open);
  navigation.toggleAttribute('inert', !open);
}

if (menuButton && navigation) {
  setMenuOpen(false);
  menuButton.addEventListener('click', () => {
    const shouldOpen = menuButton.getAttribute('aria-expanded') !== 'true';
    setMenuOpen(shouldOpen);
    if (shouldOpen && !desktopNavigation.matches) {
      requestAnimationFrame(() => navigation.querySelector('a')?.focus());
    }
  });
  menuButton.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  navigation.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !desktopNavigation.matches) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  navigation.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link || desktopNavigation.matches) return;
    setMenuOpen(false);
    const destination = link.hash ? document.querySelector(link.hash) : null;
    const heading = destination?.matches('h1, h2, h3') ? destination : destination?.querySelector('h1, h2, h3');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      requestAnimationFrame(() => heading.focus({ preventScroll: true }));
    }
  });
  desktopNavigation.addEventListener('change', () => setMenuOpen(false));
}

const studyForm = document.querySelector('#study-form');
const studyStatus = document.querySelector('#study-status');
studyForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!studyForm.reportValidity()) return;
  const level = studyForm.elements.nivel.value;
  const modality = studyForm.elements.modalidad.value;
  studyStatus.textContent = `Criterios seleccionados: ${level}, modalidad ${modality}. En una versión conectada aparecerían aquí los programas disponibles.`;
});

const contactForm = document.querySelector('#contact-form');
const contactStatus = document.querySelector('#contact-status');
const fields = [
  { input: document.querySelector('#contact-name'), error: document.querySelector('#name-error'), label: 'nombre' },
  { input: document.querySelector('#contact-email'), error: document.querySelector('#email-error'), label: 'correo electrónico' },
];

function validateField(field, announce = true) {
  const { input, error } = field;
  if (!input || !error) return true;
  const valid = input.checkValidity();
  input.setAttribute('aria-invalid', String(!valid));
  if (valid) {
    error.textContent = '';
  } else if (announce) {
    if (input.validity.valueMissing) error.textContent = `El ${field.label} es obligatorio.`;
    else if (input.validity.tooShort) error.textContent = 'Escribe al menos dos caracteres.';
    else if (input.validity.typeMismatch) error.textContent = 'Escribe una dirección de correo válida.';
    else error.textContent = `Revisa el ${field.label}.`;
  }
  return valid;
}

fields.forEach((field) => {
  field.input?.addEventListener('input', () => {
    validateField(field);
    if (contactStatus) contactStatus.textContent = '';
  });
  field.input?.addEventListener('blur', () => validateField(field));
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalidField = fields.find((field) => !validateField(field));
  if (invalidField) {
    invalidField.input.focus();
    contactStatus.textContent = 'Corrige los campos indicados para continuar.';
    return;
  }
  contactStatus.textContent = '✓ Solicitud validada. Esta demostración no envió tus datos.';
  contactForm.reset();
  fields.forEach((field) => {
    field.input.removeAttribute('aria-invalid');
    field.error.textContent = '';
  });
});
