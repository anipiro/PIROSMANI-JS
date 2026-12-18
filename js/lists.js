import { StorageBox } from './storage.js';

// A list of painting titles saved in the browser.
export class SavedList {
  #listeners = [];

  constructor(type, key) {
    this._box = new StorageBox(type, key);
    this.reload();
  }

  get key() {
    return this._box.key;
  }

  get items() {
    return [...this._items];
  }

  get size() {
    return this._items.length;
  }

  has(title) {
    return this._items.includes(title);
  }

  add(title) {
    this._items.push(title);
    this._save();
  }

  remove(title) {
    const index = this._items.indexOf(title);
    if (index !== -1) this._items.splice(index, 1);
    this._save();
  }

  toggle(title) {
    if (this.has(title)) {
      this.remove(title);
    } else {
      this.add(title);
    }
  }

  clear() {
    this._items = [];
    this._box.remove();
    this.#notify();
  }

  reload() {
    const saved = this._box.read([]);
    this._items = Array.isArray(saved) ? saved : [];
    this.#notify();
  }

  // The listener is called every time the list changes.
  onChange(listener) {
    this.#listeners.push(listener);
  }

  _save() {
    this._box.write(this._items);
    this.#notify();
  }

  #notify() {
    this.#listeners.forEach((listener) => listener());
  }
}

export class Favorites extends SavedList {
  constructor() {
    super('localStorage', 'pirosmani-favorites');
  }

  clear() {
    if (confirm(`Remove all ${this.size} favorites?`)) {
      super.clear();
    }
  }

  describe() {
    return `Your favorites: ${this._items.join(', ')}.`;
  }
}

export class RecentList extends SavedList {
  static LIMIT = 4;

  constructor() {
    super('sessionStorage', 'pirosmani-recent');
  }

  // The newest title goes first and the list stays short.
  add(title) {
    this._items = this._items.filter((item) => item !== title);
    this._items.unshift(title);

    while (this._items.length > RecentList.LIMIT) {
      this._items.pop();
    }
    this._save();
  }
}
