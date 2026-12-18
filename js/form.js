import { getFieldError } from './lib/validate.js';
import { StorageBox } from './storage.js';
import Painting from './painting.js';
import { createElement, debounce, wait } from './utils.js';

// The error text is in the <small> element right after the field.
function showError(field, text) {
  field.nextElementSibling.textContent = text;
  field.classList.toggle('invalid', text !== '');
}

function checkField(field) {
  const error = getFieldError(field.name, field.value);
  showError(field, error);
  return error === '';
}

async function fillPaintingSelect(select) {
  try {
    const paintings = await Painting.loadAll();
    paintings.forEach((painting) => {
      select.append(new Option(painting.title, painting.title));
    });
  } catch (error) {
    console.warn(error);
  }
}

export function setupForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const { name, email, topic, painting, source, message } = form.elements;
  const fields = [name, email, message]; // these fields are checked
  const counter = document.getElementById('counter');
  const status = document.getElementById('formMsg');
  const pasteNote = document.getElementById('pasteNote');
  const button = form.querySelector('button[type="submit"]');

  const draftBox = new StorageBox('sessionStorage', 'pirosmani-contact-draft');

  function updateCounter() {
    counter.textContent = `${message.value.length} / ${message.maxLength}`;
  }

  function saveDraft() {
    const draft = {
      name: name.value,
      email: email.value,
      topic: topic.value,
      painting: painting.value,
      source: source.value,
      message: message.value,
    };
    delete draft.email; // private, so it is not saved
    draftBox.write(draft);
  }

  async function restoreDraft() {
    await fillPaintingSelect(painting);

    const draft = Object.assign({ topic: 'General' }, draftBox.read({}));
    for (const key in draft) {
      form.elements[key].value = draft[key];
    }
    updateCounter();
  }

  fields.forEach((field) => {
    field.after(createElement('small', 'field-error'));

    field.addEventListener('blur', () => checkField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('invalid')) checkField(field);
    });
  });

  form.addEventListener('input', debounce(saveDraft, 400));
  message.addEventListener('input', updateCounter);

  message.addEventListener('paste', (event) => {
    const text = event.clipboardData.getData('text');
    pasteNote.textContent = `Pasted ${text.length} characters.`;
  });

  // focusin and focusout bubble, focus and blur do not.
  form.addEventListener('focusin', (event) => {
    event.target.closest('.field')?.classList.add('focused');
  });
  form.addEventListener('focusout', (event) => {
    event.target.closest('.field')?.classList.remove('focused');
  });

  // Warn the user before leaving with an unsent message.
  window.addEventListener('beforeunload', (event) => {
    if (message.value.trim() !== '') event.preventDefault();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const results = fields.map(checkField);
    if (results.includes(false)) {
      status.classList.add('error');
      status.textContent = 'Fix the highlighted fields and send again.';
      fields[results.indexOf(false)].focus();
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';

    try {
      await wait(1000); // demo: there is no real server
      status.classList.remove('error');
      status.textContent = `Thank you, ${name.value.trim()}. Your message has been sent.`;
      form.reset();
      draftBox.remove();
      pasteNote.textContent = '';
      updateCounter();
    } catch (error) {
      status.classList.add('error');
      status.textContent = 'Sending failed: ' + error.message;
    } finally {
      button.disabled = false;
      button.textContent = 'Send message';
    }
  });

  restoreDraft();
}
