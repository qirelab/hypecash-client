import { Box } from '@mui/material';
import { styled } from '@mui/system';
import { StatisticBlockProps } from '../StatisticBlock/StatisticBlock.styles';

export interface RightSectionProps {
  data: StatisticBlockProps[];
}

export const StyledContainer = styled(Box)(() => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '20px',
  backgroundColor: '#3E4479',
  padding: '20px',
  borderRadius: '16px',
}));
