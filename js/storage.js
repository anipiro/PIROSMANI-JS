//constructor funqcia, type aris localStorage an sessionStorage
export function StorageBox(type, key) {
  this.type = type;
  this.key = key;
}

//kitxulobs, tu araferia defaultValue-s abrunebs
StorageBox.prototype.read = function (defaultValue) {
  try {
    const text = window[this.type].getItem(this.key);
    return text ? JSON.parse(text) : defaultValue;
  } catch {
    return defaultValue;
  }
};

//inaxavs, obieqts teqstad vaqcev stringify-it
StorageBox.prototype.write = function (value) {
  try {
    window[this.type].setItem(this.key, JSON.stringify(value));
  } catch (error) {
    console.warn(error);
  }
};

//shlis
StorageBox.prototype.remove = function () {
  try {
    window[this.type].removeItem(this.key);
  } catch (error) {
    console.warn(error);
  }
};
