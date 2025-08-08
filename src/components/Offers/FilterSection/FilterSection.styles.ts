import { Box, styled, Typography } from '@mui/material';

export const StyledFilterSectionContainer = styled(Box)(() => ({
  height: '110px',
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  '& .MuiFormControlLabel-root': {
    background: '#4D54924D',
    borderRadius: '8px',
    padding: '10px',
    height: '42px',
    margin: 0,
  },
  '@media (max-width: 1124px)': {
    paddingRight: '40px',
  },
  '@media (max-width: 1024px)': {
    background: 'rgba(77, 84, 146, 0.3)',
    padding: '20px 16px 0px 16px',
    height: 'auto',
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

export const StyledDesktopFilterContainer = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  alignItems: 'center',
  '@media (max-width: 1024px)': {
    display: 'none',
  },
}));

export const StyledMobileFilterContainer = styled(Box)(() => ({
  display: 'none',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  '@media (max-width: 1024px)': {
    display: 'flex',
  },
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
  width: '109px',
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
  '@media (max-width: 1024px)': {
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
  },
}));
