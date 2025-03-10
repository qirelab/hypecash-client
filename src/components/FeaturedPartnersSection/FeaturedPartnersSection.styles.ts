import { Box, styled } from '@mui/material';

export interface FeaturedPartnersSectionProps {
  images: string[];
}

export const StyledContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  gap: '20px',
  flexDirection: 'column',
  backgroundColor: '#4D54924D',
  padding: '20px 40px',
  overflow: 'hidden',
}));