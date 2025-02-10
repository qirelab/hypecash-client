import { ReactNode } from 'react';
import styled from '@emotion/styled';
import { Box } from '@mui/material';

export const StyledBoxIconPopup = styled(Box)(() => ({
  borderRadius: '8px',
  border: '1px solid #91FF4D',
  width: '48px',
  height: '48px',
  background: '#91FF4D33',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

export interface HypeBorderIconProps {
  icon: ReactNode;
}