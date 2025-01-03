import { Typography } from '@mui/material';
import { Box, styled } from '@mui/system';

export const StyledFilterSectionContainer = styled(Box)(() => ({
  height: '110px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  '& .MuiFormControlLabel-root': {
    background: '#4D54924D',
    borderRadius: '8px',
    padding: '10px',
    height: '42px',
    margin: 0,
  },
}));

export const StyledFilterSearch = styled(Box)(() => ({
  backgroundColor: '#3E4479',
  borderRadius: '8px',
  height: '42px',
  weight: '200px',
  display: 'flex',
  alignItems: 'center',
  padding: '10px 20px',
  gap: '10px',
  '& input': {
    height: '22px',
    width: '130px',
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
}));

export const StyledTypography = styled(Typography)(() => ({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  fontWeight: 700, 
}));
