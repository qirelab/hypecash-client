'use client';

import { Box, BoxProps, styled } from '@mui/material';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';

export const StyledSubTitleAlign = styled(StyledSubTitle)(() => ({
  fontSize: '24px',
  fontWeight: 500,
  textAlign: 'left',
  color: '#A7B1F4',
  textTransform: 'none',
  lineHeight: '32px',
  marginTop: '15px',
}));

export const StyledHeaderTitleAlign = styled(HeaderTitle)(() => ({
  textAlign: 'left',
}));

export const StyledBackgroundWithdraw = styled(Box)<{ url: string }>(({
  url,
}) => ({
  backgroundImage: `url(${url})`,
  backgroundPosition: 'left',
  backgroundSize: 'cover',
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
}));

export const StyledBackgroundSection = styled(Box)<BoxProps>(() => ({
  background: '#21254C',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexDirection: 'column',
  width: '100%',
  marginBottom: '75px',
  padding: '40px',
}));