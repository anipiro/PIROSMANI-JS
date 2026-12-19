//qmnis elements klasit da teqstit
export function createElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

//elodeba sanam gamodzaxeba shewydeba da mere ertxel ushvebs
export function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer); //dzvel taimers vauqmeb
    timer = setTimeout(() => callback(...args), delay);
  };
}

//promise romelic ms milliwamis mere sruldeba
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

//surati chaitvirta resolve, ver chaitvirta reject
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Could not load ' + src));
    image.src = src;
  });
}
