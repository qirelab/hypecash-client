import { useEffect, useState } from 'react';

export enum SortOption {
  Lowest = 'lowest',
  Highest = 'highest',
  Popular = 'popular',
}

export interface Platforms {
  android: boolean;
  ios: boolean;
  desktop: boolean;
}

export interface FiltersOffers {
  search: string;
  platforms: Platforms;
  sort: SortOption;
}

const STORAGE_KEY = 'offerFilters';

const getStoredFilters = (): FiltersOffers | null => {
  if (typeof window === 'undefined') return null;
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
  } catch {
    return null;
  }
};

const saveFilters = (filters: FiltersOffers) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filters));
  }
};

export function useFilterDesktopLogic(
  updateFilters: (filters: Omit<FiltersOffers, 'limit'>) => void,
  atLeastOnePlatform: boolean
) {
  const defaultFilters: FiltersOffers = {
    search: '',
    sort: SortOption.Popular,
    platforms: {
      android: atLeastOnePlatform,
      ios: false,
      desktop: false,
    },
  };
  const stored = getStoredFilters();
  const { platforms, search, sort } = stored ?? defaultFilters;
  const [searchInput, setSearchInput] = useState(search);
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [sortOption, setSortOption] = useState<SortOption>(sort);
  const [countFilters, setCountFilters] = useState(0);
  const [platformSelection, setPlatformSelection] = useState(platforms);
  const handleCheckboxChange = (platform: string, checked: boolean) => {
    if (
      atLeastOnePlatform &&
      !checked &&
      Object.values(platformSelection).filter(Boolean).length <= 1
    )
      return;

    setPlatformSelection((prevState) => ({
      ...prevState,
      [platform]: checked,
    }));
  };

  const handleSortChange = (value: SortOption) => {
    setSortOption(value);
  };

  const handleClearAll = () => {
    setPlatformSelection(defaultFilters.platforms);
    setSearchInput(defaultFilters.search);
    setDebouncedSearch(defaultFilters.search);
    setSortOption(defaultFilters.sort);
  };

  useEffect(() => {
    let count = 0;
    if (debouncedSearch !== defaultFilters.search) {
      count += 1;
    }
    if (sortOption !== defaultFilters.sort) {
      count += 1;
    }
    const samePlatforms =
      JSON.stringify(platformSelection) ===
      JSON.stringify(defaultFilters.platforms);
    if (!samePlatforms) {
      count += 1;
    }
    setCountFilters(count);
  }, [debouncedSearch, sortOption, platformSelection, atLeastOnePlatform]);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 500);
    return () => {
      clearTimeout(handler);
    };
  }, [searchInput]);

  useEffect(() => {
    const newFilters: FiltersOffers = {
      search: debouncedSearch,
      platforms: platformSelection,
      sort: sortOption,
    };

    saveFilters(newFilters);
    updateFilters(newFilters);
  }, [debouncedSearch, platformSelection, sortOption]);

  return {
    platformSelection,
    sortOption,
    searchInput,
    countFilters,
    handleCheckboxChange,
    setSearchInput,
    handleSortChange,
    handleClearAll,
  };
}
