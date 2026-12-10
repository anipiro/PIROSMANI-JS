import { parsePaintings } from './lib/validate.js';
import { slugify } from './utils.js';

// import.meta.url is the address of this file, so the JSON is found
// no matter which page (or sub-folder) loads the module.
const DATA_URL = new URL('../data/paintings.json', import.meta.url);

let cache = null;

export default class Painting {
  constructor({ title, image, category, details, about = '' }) {
    this.title = title;
    this.image = image;
    this.category = category;
    this.details = details;
    this.about = about;

    // Property descriptor (lecture 5): `id` cannot be changed, deleted,
    // or seen by Object.keys / JSON.stringify.
    Object.defineProperty(this, 'id', {
      value: slugify(title),
      writable: false,
      enumerable: false,
      configurable: false,
    });
  }

  get caption() {
    return `${this.title} — ${this.details}`;
  }

  get alt() {
    return `${this.title} by Niko Pirosmani`;
  }

  // Static: called on the class (Painting.loadAll()), not on one painting.
  // The result is cached, so every page part that asks shares one request.
  static loadAll() {
    if (!cache) {
      cache = fetch(DATA_URL)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Could not load paintings: ${response.status}`);
          }
          return response.json();
        })
        .then((json) => parsePaintings(json).map((item) => new Painting(item)))
        .catch((error) => {
          cache = null; // allow a retry next time
          throw error;
        });
    }
    return cache;
  }
}
