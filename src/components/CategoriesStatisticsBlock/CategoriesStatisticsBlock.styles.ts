import { Box, styled } from '@mui/material';

interface CardData {
  icon: string;
  title: string; 
  description: string; 
  buttonText: string; 
}

export interface CategoriesStatisticsBlockProps {
  cards: CardData[]; 
}

export const StyledCategoriesStatisticsBlock = styled(Box)(() => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gap: '10px',
  width: '100%',
  '@media (width <= 1024px) and (width >= 540px)': {
    gridTemplateColumns: 'repeat(2, 1fr)',
  },
  '@media (width <= 540px)': {
    gridTemplateColumns: 'repeat(1, 1fr)',
  },
}));