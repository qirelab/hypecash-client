import { UserSettings } from '@/configs/api-contracts';

interface Storage {
  get: <T>(key: string) => T | null;
  set: <T>(key: string, value: T) => void;
  remove: (key: string) => void;
  clear: () => void;
  init: () => void;
}

const userSettings: UserSettings = {
  showUSD: false,
  liveStats: false,
  promoOffers: false,
};

const LocalStorage: Storage = {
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

  init: () => {
    if (!LocalStorage.get('userSettings')) {
      LocalStorage.set('userSettings', userSettings);
    }
  },
};

export default LocalStorage;
