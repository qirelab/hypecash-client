interface StorageSDK {
  get: <T>(key: string) => T | null;
  set: <T>(key: string, value: T) => void;
  remove: (key: string) => void;
  clear: () => void;
}

const LocalStorageSDK: StorageSDK = {
  get: <T>(key: string): T | null => {
    const data = window.localStorage.getItem(key);
    if (!data) return null;
    return JSON.parse(data) as T;
  },

  set: <T>(key: string, value: T) => {
    window.localStorage.setItem(key, JSON.stringify(value));
  },

  remove: (key: string) => {
    window.localStorage.removeItem(key);
  },

  clear: () => {
    window.localStorage.clear();
  },
};

export default LocalStorageSDK;
