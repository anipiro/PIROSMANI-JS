import { getFieldError } from './lib/validate.js';
import { StorageBox } from './storage.js';
import Painting from './painting.js';
import { createElement, debounce, wait } from './utils.js';

//errors velis qvesh an achens an ara, mogtxovs sheyvanas
function showError(field, text) {
  field.nextElementSibling.textContent = text;
  field.classList.toggle('invalid', text !== '');
}

function checkField(field) {
  const error = getFieldError(field.name, field.value);
  showError(field, error);
  return error === '';
}

//async failidan rom itvirteba imitom
async function fillPaintingSelect(select) {
  try {
    const paintings = await Painting.loadAll();
    paintings.forEach((painting) => {
      select.append(new Option(painting.title, painting.title)); //tito naxats siashi vamateb
    });
  } catch (error) {
    console.warn(error);
  }
}

export function setupForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  //formidan momaqvs
  const { name, email, topic, painting, source, message } = form.elements;
  const fields = [name, email, message];
  const status = document.getElementById('formMsg');
  const pasteNote = document.getElementById('pasteNote');
  const button = form.querySelector('button[type="submit"]');
  //dausrulebeli werili sadac sheinaxeba
  const draftBox = new StorageBox('sessionStorage', 'pirosmani-contact-draft');

  function saveDraft() {
    const draft = {
      name: name.value,
      email: email.value,
      topic: topic.value,
      painting: painting.value,
      source: source.value,
      message: message.value,
    };
    //mail radgan piradia vshli danarchens vtoveb
    delete draft.email;
    draftBox.write(draft);
  }

  async function restoreDraft() {
    await fillPaintingSelect(painting);
    //shenaxul monaxazs vigheb
    const draft = Object.assign({ topic: 'General' }, draftBox.read({}));
    //forin mnishvnelobebi tavis velshi rom dabrundes
    for (const key in draft) {
      form.elements[key].value = draft[key];
    }
  }

  fields.forEach((field) => {
    field.after(createElement('small', 'field-error')); //adgili emateba shecdomistvis
    field.addEventListener('blur', () => checkField(field)); //blur eventze shemowmeba
  });

  //asavebs roca 0,4 wamshi arapers wers
  form.addEventListener('input', debounce(saveDraft, 400));
  //teqstis simboloebis dasatvlelad
  message.addEventListener('paste', (event) => {
    const text = event.clipboardData.getData('text');
    pasteNote.textContent = `Pasted ${text.length} characters.`;
  });

  //dausrulebeli werili rom ar daikargos
  window.addEventListener('beforeunload', (event) => {
    if (message.value !== '') event.preventDefault();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const results = fields.map(checkField);
    if (results.includes(false)) {
      status.textContent = 'Fix the highlighted fields and send again.';
      return;
    }

    button.disabled = true; //gagzavnisas ghilaks vegar acher, awaits velodebi

    try {
      await wait(1000);
      status.textContent = `Thank you, ${name.value}. Your message has been sent.`;
      form.reset();
      draftBox.remove();
    } catch (error) {
      status.textContent = 'Sending failed: ' + error.message;
    } finally {
      button.disabled = false;
    }
  });

  restoreDraft(); //dzvel monaxazs dagibrunebs
}
