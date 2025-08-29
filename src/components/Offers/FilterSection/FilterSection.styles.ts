import { Box, styled, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';

export const StyledFilterSectionContainer = styled(Box)<{ includeSearch?: boolean, includeSort?: boolean }>(({
  includeSearch, includeSort,
}) => ({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  padding: '35px 40px 35px 0',
  '& .MuiFormControlLabel-root': {
    background: '#4D54924D',
    borderRadius: '8px',
    padding: '10px',
    height: '42px',
    margin: 0,
  },
  '@media (max-width: 1024px)': {
    background: includeSearch && includeSort ? 'rgba(77, 84, 146, 0.3)' : 'transparent',
    padding: includeSearch && includeSort ? '20px 16px 0px 16px' : '15px 0 15px 15px',
    height: 'auto',
  },
  '@media (width < 540px)': {
    display: includeSearch && includeSort ? 'flex' : 'none',
  },
}));

export const StyledFilterSearch = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  borderRadius: '8px',
  height: '42px',
  maxWidth: '200px',
  display: 'flex',
  alignItems: 'center',
  padding: '10px 20px',
  gap: '10px',
  '& input': {
    height: '22px',
    maxWidth: '130px',
    fontSize: '16px',
    padding: 0,
  },
  '& .MuiInputBase-input::placeholder': {
    color: '#A7B1F4',
    fontSize: '16px',
    fontWeight: 500,
  },
  '& .MuiInput-underline:before': {
    borderBottom: 'none',
    height: '22px',
  },
  '& .MuiInput-underline:after': {
    borderBottom: 'none',
  },
  '& .MuiInput-underline:hover:not(.Mui-disabled):before': {
    borderBottom: 'none',
  },
  '& svg': {
    flexShrink: 0,
    minWidth: '20px',
  },
}));

export const StyledDesktopFilterContainer = styled(Box)<{ includeSearch?: boolean, includeSort?: boolean }>(({
  includeSearch, includeSort,
}) => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  '@media (max-width: 1380px)': {
    display: !includeSearch && !includeSort ? 'flex' : 'none',
  },
}));

export const StyledMobileFilterContainer = styled(Box)<{ includeSearch?: boolean, includeSort?: boolean }>(({
  includeSearch, includeSort,
}) => ({
  display: 'none',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  '@media (max-width: 1380px)': {
    display: includeSearch && includeSort ? 'flex' : 'none',
    gap: '10px',
  },
}));

export const StyledMainFilterContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
}));

export const StyledMainFilterQueryContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  width: '100%',
}));

export const StyledTypography = styled(Typography)(() => ({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontWeight: 700,
}));

export const StyledMobileFilterButton = styled(Box)(() => ({
  display: 'none',
  alignItems: 'center',
  width: '100%',
  maxWidth: '109px',
  gap: '8px',
  backgroundColor: '#3E4479',
  borderRadius: '8px',
  padding: '10px 20px',
  cursor: 'pointer',
  '@media (max-width: 1024px)': {
    display: 'flex',
  },
}));

export const StyledMobileFilterContent = styled(Box)(() => ({
  display: 'none',
  flexDirection: 'column',
  gap: '20px',
  padding: '20px 0',
  '@media (max-width: 1380px)': {
    display: 'flex',
  },
}));

export const StyledHeading = styled(Typography)(() => ({
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  fontWeight: 900,
  '@media (max-width: 1024px)': {
    textTransform: 'capitalize',
    fontWeight: 700,
    fontSize: '20px',
  },
}));

export const StyledClearAllButton = styled(HypeButton)(() => ({
  fontSize: '16px',
  fontWeight: 700,
  color: '#A7B1F4',
  textDecoration: 'underline',
  textUnderlineOffset: '3px',
  textDecorationThickness: '1px',
  cursor: 'pointer',
}));