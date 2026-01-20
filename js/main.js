const observers = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.15 }
);

observers.forEach((item) => fadeObserver.observe(item));

const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal-close');
const modalTriggers = document.querySelectorAll('[data-open-modal]');

const openModal = () => {
  if (!modal) {
    return;
  }
  modal.classList.add('active');
};

const closeModal = () => {
  if (!modal) {
    return;
  }
  modal.classList.remove('active');
};

modalTriggers.forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    openModal();
  });
});

if (modalClose) {
  modalClose.addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

let exitIntentShown = false;

document.addEventListener('mouseleave', (event) => {
  if (exitIntentShown || window.innerWidth < 768) {
    return;
  }
  if (event.clientY <= 0) {
    exitIntentShown = true;
    openModal();
  }
});

setTimeout(() => {
  if (!exitIntentShown && window.innerWidth < 768) {
    exitIntentShown = true;
    openModal();
  }
}, 12000);

const forms = document.querySelectorAll('form[data-lead-form]');

forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const submitButton = form.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.textContent = 'Заявка отправлена';
      submitButton.disabled = true;
    }
    form.reset();
  });
});
