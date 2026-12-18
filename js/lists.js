import { StorageBox } from './storage.js';

// A list of painting titles that is saved in Web Storage (lectures 6 and 10).
export class SavedList {
  #listeners = []; // private: only code inside this class can see it

  constructor(kind, key) {
    this._box = new StorageBox(kind, key); // "_" = protected by convention
    this._items = this._load();
  }

  get key() {
    return this._box.key;
  }

  // A copy, so code outside cannot change the list without saving it.
  get items() {
    return [...this._items];
  }

  get size() {
    return this._items.length;
  }

  has(title) {
    return this._items.includes(title);
  }

  // Rest parameter: add('Lion') or add('Lion', 'Giraffe').
  add(...titles) {
    for (const title of titles) {
      if (!this.has(title)) this._items.push(title);
    }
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
    return this.has(title);
  }

  clear() {
    this._items = [];
    this._box.remove();
    this.#notify();
  }

  // Read the list again, e.g. after another tab changed it.
  reload() {
    this._items = this._load();
    this.#notify();
  }

  // Callback: `listener` is called every time the list changes.
  onChange(listener) {
    this.#listeners.push(listener);
  }

  // Storage can be edited by hand, so accept only a real array.
  _load() {
    const saved = this._box.read([]);
    return Array.isArray(saved) ? saved : [];
  }

  _save() {
    this._box.write(this._items);
    this.#notify();
  }

  #notify() {
    this.#listeners.forEach((listener) => listener(this.items));
  }
}

// localStorage: stays after the browser is closed and is shared by all tabs.
export class Favorites extends SavedList {
  constructor() {
    super('localStorage', 'pirosmani-favorites');
  }

  // Overrides SavedList.clear, then calls the parent version with super.
  clear() {
    if (this.size === 0) return;
    if (confirm(`Remove all ${this.size} favorites?`)) {
      super.clear();
    }
  }

  describe() {
    if (this.size === 0) return 'No favorites yet.';
    if (this.size === 1) return `Your favorite: ${this._items[0]}.`;

    const firstOnes = this._items.slice(0, -1).join(', ');
    return `Your favorites: ${firstOnes} and ${this._items.at(-1)}.`;
  }
}

// sessionStorage: survives a refresh but is gone when the tab closes.
export class RecentList extends SavedList {
  static LIMIT = 4;

  constructor() {
    super('sessionStorage', 'pirosmani-recent');
  }

  // Overrides add: newest first, no duplicates, at most LIMIT items.
  add(title) {
    const index = this._items.indexOf(title);
    if (index !== -1) this._items.splice(index, 1);

    this._items.unshift(title);

    while (this._items.length > RecentList.LIMIT) {
      this._items.pop();
    }
    this._save();
  }
}
