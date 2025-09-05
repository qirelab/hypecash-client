import { Box } from '@mui/material';
import { useFilterDesktopLogic } from './useFilterLogic';
import { FilterSectionProps, StyledFilterDesktopBlock, StyledFilterTabletBlock } from './FilterSection.styles';

const FilterSection: React.FC<FilterSectionProps> = ({
  titleText,
  updateFilters,
  includeSearch = true,
  includeSort = true,
  atLeastOnePlatform = false,
  showTabletView = true,
  ...props
}) => {
  const {
    platformSelection, handleCheckboxChange, searchInput,
    setSearchInput, sortOption, handleSortChange, countFilters, handleClearAll,
  } = useFilterDesktopLogic(updateFilters, atLeastOnePlatform);

  return (
    <Box width="100%" {...props}>
      <StyledFilterDesktopBlock showTabletView = {showTabletView}
        titleText={titleText}
        includeSearch={includeSearch}
        includeSort={includeSort}
        sortOption={sortOption}
        handleSortChange={handleSortChange}
        searchInput={searchInput}
        handleSearchChange={setSearchInput}
        platformSelection={platformSelection}
        handleCheckboxChange={handleCheckboxChange}
      />
      {showTabletView &&
        <StyledFilterTabletBlock
          titleText={titleText}
          sortOption={sortOption}
          handleSortChange={handleSortChange}
          searchInput={searchInput}
          handleSearchChange={setSearchInput}
          platformSelection={platformSelection}
          handleCheckboxChange={handleCheckboxChange}
          countFilters={countFilters}
          handleClearAll={handleClearAll}
        />
      }
    </Box>
  );
};

export default FilterSection;