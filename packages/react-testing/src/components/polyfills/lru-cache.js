class LruCache {
    constructor(maxSize) {
        this.maxSize = maxSize;
        this.cache = new Map();
    }

    get(key) {
        if(!this.cache.has(key)) {
            return -1;
        }
        else {
            // get value of key and delete it.
            let value = this.cache.get(key);
            this.cache.delete(key);

            // reinsert it so it moves to front
            this.cache.set(key, value);
            return value;
        }
    }

    set(key, value) {

    // if exists, delete it
    if(this.cache.has(key)) {
        this.cache.delete(key);
    }

    // add it to LRU cache
    this.cache.set(key, value);

    // remove keys if size > maxSize
    if(this.cache.size > this.maxSize) {
        const lastUsedKey = this.cache.keys().next().value;
        this.cache.delete(lastUsedKey);
    }
    }

    getCache() {
        console.log(this.cache.entries());
    }
}

const lru = new LruCache(3);
lru.set(1, "Abhishek");
lru.set(2, "Alok"),
lru.set(3, "Saurav");
lru.set(4, "Nakul");
lru.set(2, "Alok 1");

lru.getCache();