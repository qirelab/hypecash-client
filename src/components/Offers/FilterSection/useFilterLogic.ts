import { useEffect, useState } from 'react';
import { useUtils } from '@/utils/utils';
import { FiltersOffers } from '@/app/[locale]/dashboard/(authorized)/offers/page';

interface Platforms {
  android: boolean;
  ios: boolean;
  desktop: boolean;
};

interface Filters {
  search: string;
  sort: string;
  platforms: Platforms;
};

const decodeFilters = (
  defaultFilters: Filters
): Filters => {
  const platforms: Platforms = { ...defaultFilters.platforms };
  const { getParamsFromURL } = useUtils();
  const { platformParam, searchParam, sortParam } = getParamsFromURL('platforms', 'search', 'sort');
  if (platformParam) {
    const values = platformParam.split(',');
    for (const key of Object.keys(platforms) as (keyof Platforms)[]) {
      platforms[key] = values.includes(key);
    }
  }
  console.log({
    search: searchParam,
    sort: sortParam,
    platforms,
  });

  return {
    search: searchParam ?? defaultFilters.search,
    sort: sortParam ?? defaultFilters.sort,
    platforms,
  };
};

export function useFilterDesktopLogic(
  updateFilters: (filters: Omit<FiltersOffers, 'limit'>) => void,
  atLeastOnePlatform: boolean
) {
  const defaultFilters: Filters = {
    search: '',
    sort: 'popular',
    platforms: {
      android: atLeastOnePlatform,
      ios: false,
      desktop: false,
    },
  };
  const { setParamsToURL } = useUtils();
  const { search, sort, platforms } = decodeFilters(defaultFilters);
  const [searchInput, setSearchInput] = useState(search);
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [sortOption, setSortOption] = useState(sort);
  const [countFilters, setCountFilters] = useState(0);
  const [platformSelection, setPlatformSelection] = useState(platforms);
  const handleCheckboxChange = (platform: string, checked: boolean) => {
    if (atLeastOnePlatform && !checked && Object.values(platformSelection).filter(Boolean).length <= 1) return;

    setPlatformSelection((prevState) => ({
      ...prevState,
      [platform]: checked,
    }));
  };

  const handleSortChange = (value: string) => {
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
      JSON.stringify(platformSelection) === JSON.stringify(defaultFilters.platforms);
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
    const platformParam = Object.entries(platformSelection)
      .filter(([, withValue]) => withValue)
      .map(([namekey]) => namekey)
      .join(',');

    setParamsToURL({
      search: debouncedSearch || null,
      sort: sortOption !== defaultFilters.sort ? sortOption : null,
      platforms: platformParam || null,
    });
    updateFilters({
      search: debouncedSearch,
      platforms: platformSelection,
      sort: sortOption,
    });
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