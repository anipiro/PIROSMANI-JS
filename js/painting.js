import { parsePaintings } from './lib/validate.js';

const DATA_URL = new URL('../data/paintings.json', import.meta.url);

let request = null;

export default class Painting {
  constructor({ title, image, category, details, about }) {
    this.title = title;
    this.image = image;
    this.category = category;
    this.details = details;
    this.about = about;

    // The id cannot be changed or deleted.
    Object.defineProperty(this, 'id', {
      value: title.toLowerCase().split(' ').join('-'),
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

  // The request is saved, so the file is downloaded only once.
  static loadAll() {
    if (!request) {
      request = fetch(DATA_URL)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Could not load paintings: ' + response.status);
          }
          return response.json();
        })
        .then((data) => parsePaintings(data))
        .then((items) => items.map((item) => new Painting(item)));
    }
    return request;
  }
}
