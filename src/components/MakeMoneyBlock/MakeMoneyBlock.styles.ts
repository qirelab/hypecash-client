import styled from '@emotion/styled';
import { Grid2, Grid2Props } from '@mui/material';

export const StyledGridMakeMoney  = styled(Grid2)(() => ({
  '& > .MuiBox-root': {
    height: '100%',
  },
}));

export interface MakeMoneyCard {
  id: number;
  image: string;
  title: string;
  description: string;
}

export interface MakeMoneyBlockProps extends Grid2Props {
  cards: MakeMoneyCard[];
}