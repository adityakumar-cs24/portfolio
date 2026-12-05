const cache = new Map();

export const getCache = (key) => {
  const item = cache.get(key);
  if (!item) return null;
  if (Date.now() > item.expiry) {
    cache.delete(key);
    return null;
  }
  return item.data;
};

export const setCache = (key, data, ttlMinutes = 10) => {
  cache.set(key, {
    data,
    expiry: Date.now() + ttlMinutes * 60 * 1000,
    timestamp: Date.now(),
  });
};

export const getCacheTimestamp = (key) => {
  const item = cache.get(key);
  return item ? item.timestamp : null;
};

export const clearCache = (key) => {
  if (key) {
    cache.delete(key);
  } else {
    cache.clear();
  }
};
