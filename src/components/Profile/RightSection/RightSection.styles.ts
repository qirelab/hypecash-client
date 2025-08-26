import { Box } from '@mui/material';
import { styled } from '@mui/system';
import { Statistic } from '@/app/[locale]/dashboard/(authorized)/profile/page.styles';

export interface RightSectionProps {
  statistic: Statistic;
}

export const StyledContainer = styled(Box)(() => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '20px',
  backgroundColor: '#3E4479',
  padding: '20px',
  borderRadius: '16px',
  '@media (width < 1024px)': {
    gap: '10px',
    gridTemplateColumns: 'repeat(1, 1fr)',
    padding: '20px 16px',
  },
}));
