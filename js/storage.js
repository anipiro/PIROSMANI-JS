// Constructor function + prototype methods (lecture 5).
// A StorageBox keeps one JSON value under one key in localStorage or sessionStorage.
export function StorageBox(storage, key) {
  this.storage = storage;
  this.key = key;
}

// Methods live on the prototype, so every StorageBox shares one copy of them.
StorageBox.prototype.read = function (fallback) {
  try {
    const text = this.storage.getItem(this.key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    // Broken JSON or storage blocked by the browser.
    return fallback;
  }
};

StorageBox.prototype.write = function (value) {
  try {
    this.storage.setItem(this.key, JSON.stringify(value));
  } catch (error) {
    console.warn('Could not save to storage:', error);
  }
};

StorageBox.prototype.remove = function () {
  this.storage.removeItem(this.key);
};
