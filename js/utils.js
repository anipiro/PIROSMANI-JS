// Closure: the returned function keeps access to `timer` and `fn`
// even after debounce() itself has finished running.
export function debounce(fn, delay = 300) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Promise constructor: resolves when the image has loaded, rejects on error.
export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', () =>
      reject(new Error(`Could not load ${src}`))
    );
    image.src = src;
  });
}

export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// "Actress Margarita" -> "actress-margarita"
export function slugify(text) {
  return text.toLowerCase().trim().split(/\s+/).join('-');
}
