// type is 'localStorage' or 'sessionStorage'
export function StorageBox(type, key) {
  this.type = type;
  this.key = key;
}

StorageBox.prototype.read = function (defaultValue) {
  try {
    const text = window[this.type].getItem(this.key);
    return text ? JSON.parse(text) : defaultValue;
  } catch {
    return defaultValue;
  }
};

StorageBox.prototype.write = function (value) {
  try {
    window[this.type].setItem(this.key, JSON.stringify(value));
  } catch (error) {
    console.warn(error);
  }
};

StorageBox.prototype.remove = function () {
  try {
    window[this.type].removeItem(this.key);
  } catch (error) {
    console.warn(error);
  }
};
