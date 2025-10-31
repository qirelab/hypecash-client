import { Box, styled } from '@mui/material';
import React from 'react';

interface InfoBlock {
  label: string;
  content: string | React.ReactNode;
}

export interface MoreInfoSectionProps {
  title: string;
  items: InfoBlock[];
}

export const StyledContainer = styled(Box, {
  shouldForwardProp: (prop: string) => !['open'].includes(prop),
})<{ open: boolean }>(({
  open,
}) => ({
  display: 'flex',
  gap: '10px',
  backgroundColor: '#4E548A',
  padding: '10px',
  borderRadius: '8px',
  width: '100%',
  flexDirection: 'column',
  maxHeight: open ? '145px' : '45px',
  overflow: 'hidden',
  transition: 'max-height 0.5s ease-in-out',
}));

export const StyledActionContainer = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  cursor: 'pointer',
  alignItems: 'center',
}));
