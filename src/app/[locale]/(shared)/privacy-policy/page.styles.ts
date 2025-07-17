'use client';
import { Box, BoxProps, styled, Typography } from '@mui/material';

export const StyledBackgroundContainer = styled(Box)(() => ({
  width: '100%',
  height: '100%',
  background: 'rgba(77, 84, 146, 0.3)',
  padding: '20px',
  borderRadius: '20px',
  '& section': {
    margin: 0,
    padding: 0,
    width: '100%',
  },
  '& p': {
    fontSize: '16px',
    color: '#A7B1F4',
    fontWeight: 400,
    margin: '0',
    lineHeight: '22px',
  },
  '& h2': {
    fontSize: '20px',
    fontWeight: 700,
    margin: '0',
    lineHeight: '27px',
    scrollMarginTop: '167px',
  },
  '& .MuiTabPanel-root': {
    padding: 0,
  },
  '& span': {
    textTransform: 'uppercase',
  },
  '& ol': {
    paddingLeft: '22px',
    margin: '0',
    color: '#A7B1F4',
    fontSize: '16px',
    fontWeight: 400,
  },
  '& ul': {
    listStyleType: 'disc',
    margin: '0',
    color: '#A7B1F4',
    fontSize: '16px',
    fontWeight: 400,
    paddingLeft: '25px',
  },
  '& a': {
    color: '#A7B1F4',
    fontSize: '16px',
    fontWeight: 400,
    textDecoration: 'underline',
    '&:hover': {
      textDecoration: 'none',
    },
  },
  '@media (width <= 1024px)': {
    borderRadius: 'unset',
    padding: '20px 15px',
  },
}));

export const StyledTitle = styled(Typography)(() => ({
  fontSize: '32px',
  fontWeight: 900,
  marginBottom: '15px',
  '@media (width <= 1024px)': {
    fontSize: '20px',
  },
}));

export const StyledWrapper = styled(Box)(() => ({
  width: '100%',
  padding: '0 40px',
  marginTop: '40px',
  marginBottom: '80px',
  '@media (width <= 1024px)': {
    padding: '0px',
    marginTop: '20px',
    marginBottom: '0px',
  },
}));

export const StyledTitleSection = styled(Box)<BoxProps>(() => ({
  width: '100%',
  padding: '0 40px',
  '@media (width <= 1024px)': {
    padding: '0 15px',
  },
}));