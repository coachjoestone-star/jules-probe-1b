/**
 * Minimal LRU cache implementation.
 */
class LRUCache {
  /**
   * Create an LRU cache.
   * @param {number} capacity - The maximum number of items the cache can hold.
   */
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }

  /**
   * Retrieve an item from the cache.
   * @param {*} key - The key of the item to retrieve.
   * @returns {*} The value associated with the key, or undefined if not found.
   */
  get(key) {
    if (!this.map.has(key)) return undefined;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }

  /**
   * Add or update an item in the cache.
   * @param {*} key - The key of the item.
   * @param {*} value - The value of the item.
   */
  set(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      this.map.delete(this.map.keys().next().value);
    }
  }
}
module.exports = LRUCache;
