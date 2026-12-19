import { StorageBox } from './storage.js';

export class SavedList {
  #listener = () => {}; //private veli, carieli punqciaa

  //constructorshi vqmni sacavs da aqedan shenaxul sias vkitxulob
  constructor(type, key) {
    this._box = new StorageBox(type, key); //news rom vwer or axal type da keys igebs
    this._items = this._box.read([]);
  }

  get key() {
    return this._box.key; // abrunebs saxels, romlitac sia inaxeba
  }

  //vabruneb asls, rom namdvili sia garedan ar sheicvalos
  get items() {
    return [...this._items];
  }

  //ramdeni naxatia siashi
  get size() {
    return this._items.length;
  }

  //aris tu ara siashi
  has(title) {
    return this._items.includes(title);
  }

  add(title) {
    this._items.push(title);
    this._save();
  }

  //vpoulob indexs da splice-it vshli
  remove(title) {
    const index = this._items.indexOf(title);
    if (index !== -1) this._items.splice(index, 1);
    this._save();
  }

  //tu aris shlis, tu ar aris amatebs
  toggle(title) {
    if (this.has(title)) {
      this.remove(title);
    } else {
      this.add(title);
    }
  }

  // sias vasuftaveb da vinaxav
  clear() {
    this._items = [];
    this._save();
  }

  // tu sxva tabshi sheicvala, sias tavidan vkitxulob
  reload() {
    this._items = this._box.read([]);
    this.#listener();
  }

  //vinaxav funqcias, romelic siis shecvlisas gaeshveba
  onChange(listener) {
    this.#listener = listener;
  }

  //vinaxav da gverds vanaxleb
  _save() {
    this._box.write(this._items);
    this.#listener();
  }
}

// yvelafers SavedList-isgan igebs, inaxavs localStorageshi
export class Favorites extends SavedList {
  constructor() {
    super('localStorage', 'pirosmani-favorites');
  }

  //jer vekitxebi, mere mshoblis clear-s vidzaxeb
  clear() {
    if (confirm('Remove all favorites?')) {
      super.clear();
    }
  }

  describe() {
    return `Your favorites: ${this._items.join(', ')}.`;
  }
}

//bolos nanaxi naxatebi, inaxavs sessionStorage-shi
export class RecentList extends SavedList {
  static LIMIT = 4; //klasis velia, maqsimum 4 naxati

  constructor() {
    super('sessionStorage', 'pirosmani-recent');
  }

  add(title) {
    //tu ukve iyo siashi vshli da tavshi vsvam
    this._items = this._items.filter((item) => item !== title);
    this._items.unshift(title);

    while (this._items.length > RecentList.LIMIT) {
      this._items.pop();
    }
    this._save();
  }
}
