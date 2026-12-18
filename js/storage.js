// Constructor function + prototype methods (lecture 5).
// A StorageBox keeps one JSON value under one key.
// `kind` is 'localStorage' or 'sessionStorage'. window[kind] is read inside
// try, because a browser that blocks storage throws an error right there.
export function StorageBox(kind, key) {
  this.kind = kind;
  this.key = key;
}

// Methods live on the prototype, so every StorageBox shares one copy of them.
StorageBox.prototype.read = function (fallback) {
  try {
    const text = window[this.kind].getItem(this.key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    // Broken JSON or storage blocked by the browser.
    return fallback;
  }
};

StorageBox.prototype.write = function (value) {
  try {
    window[this.kind].setItem(this.key, JSON.stringify(value));
  } catch (error) {
    console.warn('Could not save to storage:', error);
  }
};

StorageBox.prototype.remove = function () {
  try {
    window[this.kind].removeItem(this.key);
  } catch (error) {
    console.warn('Could not remove from storage:', error);
  }
};
