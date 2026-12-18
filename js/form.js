import { getFieldError } from './lib/validate.js';
import { StorageBox } from './storage.js';
import Painting from './painting.js';
import { debounce, wait } from './utils.js';

const FIELDS = ['name', 'email', 'message'];

function showError(field, text) {
  // The error <small> sits right after the field. If it is not there yet, create it.
  let error = field.nextElementSibling;

  if (!error || !error.classList.contains('field-error')) {
    error = document.createElement('small');
    error.className = 'field-error';
    error.id = `${field.id}-error`;
    field.after(error);
    field.setAttribute('aria-describedby', error.id);
  }

  error.textContent = text;
  field.classList.toggle('invalid', text !== '');

  if (text) {
    field.setAttribute('aria-invalid', 'true');
  } else if (field.hasAttribute('aria-invalid')) {
    field.removeAttribute('aria-invalid');
  }
}

function checkField(field) {
  const error = getFieldError(field.name, field.value);
  showError(field, error);
  return error === '';
}

// Fill the "Which painting?" list from the JSON with `new Option(text, value)`.
async function fillPaintingSelect(select) {
  try {
    const paintings = await Painting.loadAll();
    paintings.forEach((painting) => {
      select.append(new Option(painting.title, painting.title));
    });
  } catch (error) {
    console.warn('Painting list not loaded:', error);
  }
}

export function setupForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // form.elements gives every control of the form by its name.
  const { elements } = form;
  const fields = FIELDS.map((name) => elements.namedItem(name));
  const messageInput = elements.namedItem('message');
  const counter = document.getElementById('counter');
  const status = document.getElementById('formMsg');
  const pasteNote = document.getElementById('pasteNote');
  const button = form.querySelector('button[type="submit"]');

  // The draft lives in sessionStorage: it survives a refresh,
  // but disappears when the tab is closed.
  const draftBox = new StorageBox('sessionStorage', 'pirosmani-contact-draft');
  let sent = false;

  function readForm() {
    return {
      name: elements.namedItem('name').value,
      email: elements.namedItem('email').value,
      topic: elements.namedItem('topic').value,
      painting: elements.namedItem('painting').value,
      source: elements.namedItem('source').value, // value of the checked radio
      message: messageInput.value,
    };
  }

  function updateCounter() {
    counter.textContent = `${messageInput.value.length} / ${messageInput.maxLength}`;
  }

  const saveDraft = debounce(() => {
    const draft = readForm();
    delete draft.email; // do not keep the email address in storage
    draftBox.write(draft);
  }, 400);

  async function restoreDraft() {
    await fillPaintingSelect(elements.namedItem('painting'));

    const defaults = { topic: 'General', painting: '', source: '' };
    const draft = Object.assign({}, defaults, draftBox.read({}));

    for (const key in draft) {
      const control = elements.namedItem(key);
      if (control && draft[key]) control.value = draft[key];
    }
    updateCounter();
  }

  restoreDraft();

  // ---- live checks ----
  fields.forEach((field) => {
    // Create the (empty) error line now, so the page does not jump the
    // first time a field is checked.
    showError(field, '');

    field.addEventListener('blur', () => checkField(field));

    field.addEventListener('input', () => {
      if (field.classList.contains('invalid')) checkField(field);
    });
  });

  // `input` bubbles from every control up to the form, so one listener saves the draft.
  form.addEventListener('input', () => {
    sent = false;
    saveDraft();
  });
  // Radio buttons and <select> fire `change` when a new option is chosen.
  form.addEventListener('change', saveDraft);

  messageInput.addEventListener('input', updateCounter);

  messageInput.addEventListener('paste', (event) => {
    const pasted = event.clipboardData.getData('text');
    pasteNote.textContent = `Pasted ${pasted.length} characters. Check that the text is yours to share.`;
  });

  // focus/blur do not bubble; focusin/focusout do, so the form can listen for all fields.
  form.addEventListener('focusin', (event) => {
    event.target.closest('.field')?.classList.add('focused');
  });
  form.addEventListener('focusout', (event) => {
    event.target.closest('.field')?.classList.remove('focused');
  });

  // Warn before closing the tab with an unsent message.
  window.addEventListener('beforeunload', (event) => {
    if (!sent && messageInput.value.trim() !== '') {
      event.preventDefault();
    }
  });

  // ---- submit ----
  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // stop the browser from reloading the page

    const results = fields.map(checkField);

    if (results.includes(false)) {
      status.classList.add('error');
      status.textContent = 'Fix the highlighted fields and send again.';
      fields[results.indexOf(false)].focus();
      return;
    }

    const { name, topic } = readForm();

    status.classList.remove('error');
    status.textContent = '';
    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      await wait(1000); // stands in for a real request to a server
      status.textContent = `Thank you, ${name.trim()}. Your ${topic.toLowerCase()} message has been sent.`;
      sent = true;
      form.reset();
      draftBox.remove();
      pasteNote.textContent = '';
      updateCounter();
    } catch (error) {
      status.classList.add('error');
      status.textContent = `Sending failed: ${error.message}`;
    } finally {
      button.disabled = false;
      button.textContent = 'Send message';
    }
  });
}
