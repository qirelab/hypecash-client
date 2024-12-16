import { Box, MenuItem, SelectChangeEvent, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import HypeSelect from '@/components/Common/HypeSelect/HypeSelect';
import { ArrowDown, ArrowUp, Search, Star } from '@/icons';
import FilterCheckbox from './FilterCheckbox.tsx/FilterCheckbox';
import { StyledFilterSearch, StyledFilterSectionContainer } from './FilterSection.styles';

const FilterSection: React.FC = () => {
    const t = useTranslations('filteroffer');
    const [platformSelection, setPlatformSelection] = useState({
        android: false,
        ios: false,
        desktop: false,
    });
    const [searchInput, setSearchInput] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [sortOption, setSortOption] = useState('most_popular');

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchInput);
        }, 1000);
        return () => {
            clearTimeout(handler);
        };
    }, [searchInput]);

    const handleCheckboxChange = (platform: string, checked: boolean) => {
        setPlatformSelection((prevState) => ({
            ...prevState,
            [platform]: checked,
        }));
    };

    const handleSortChange = (event: SelectChangeEvent<unknown>) => {
        const selectedOption = event.target.value as string;
        setSortOption(selectedOption);
    };

    useEffect(() => {
        if (debouncedSearch) {
            console.log(debouncedSearch);
        }
        console.log(platformSelection);
        console.log(sortOption);
    }, [debouncedSearch, platformSelection, sortOption]);

    return (
        <StyledFilterSectionContainer>
            <Box display="flex" gap="10px" alignItems="center">
                <Typography variant="h5" fontWeight={900} textTransform="uppercase"> {t('all_offers')}</Typography>
                <Typography variant="h5" color="text.secondary" fontWeight={700}>{t('on')}</Typography>
                <FilterCheckbox
                    isAndroid
                    checked={platformSelection.android}
                    onChange={(checked) => handleCheckboxChange('android', checked)}
                />
                <FilterCheckbox
                    isIos
                    checked={platformSelection.ios}
                    onChange={(checked) => handleCheckboxChange('ios', checked)}
                />
                <FilterCheckbox
                    isDesktop
                    checked={platformSelection.desktop}
                    onChange={(checked) => handleCheckboxChange('desktop', checked)}
                />
                <StyledFilterSearch>
                    <Search size="20px" fill="#A7B1F4" />
                    <TextField
                        placeholder={t('search')}
                        variant="standard"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />
                </StyledFilterSearch>
            </Box>
            <Box display="flex" alignItems="center" gap="10px" marginRight="40px">
                <Typography variant="subtitle1" fontWeight={700} color="text.secondary">{t('sort_by')}</Typography>
                <HypeSelect
                    width="210px"
                    height="42px"
                    value={sortOption}
                    onChange={handleSortChange}
                >
                    <MenuItem value="highest_reward"><ArrowUp />{t('highest_reward')}</MenuItem>
                    <MenuItem value="lowest_reward"><ArrowDown />{t('lowest_reward')}</MenuItem>
                    <MenuItem value="most_popular"><Star />{t('most_popular')}</MenuItem>
                </HypeSelect>
            </Box>
        </StyledFilterSectionContainer>
    );
};

export default FilterSection;