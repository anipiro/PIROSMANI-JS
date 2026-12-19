import { parsePaintings } from './lib/validate.js';

const DATA_URL = new URL('../data/paintings.json', import.meta.url);

let request = null; //aq inaxeba motxovna

export default class Painting {
  //destructuringit vigeb velebs jsonis obieqtidan
  constructor({ title, image, category, details, about }) {
    this.title = title;
    this.image = image;
    this.category = category;
    this.details = details;
    this.about = about;

    //id-is shecvla an washla ar sheidzleba
    Object.defineProperty(this, 'id', {
      value: title.toLowerCase().split(' ').join('-'),
      writable: false,
      enumerable: false,
      configurable: false,
    });
  }

  //warwera didi naxatis qvesh
  get caption() {
    return `${this.title} — ${this.details}`;
  }

  get alt() {
    return `${this.title} by Niko Pirosmani`;
  }

  //motxovnas vinaxav, rom faili mxolod ertxel chamoitvirtos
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
