import { Box, BoxProps, styled } from '@mui/material';

export const StyledSeparator = styled(Box, {
  shouldForwardProp: (prop: string) => !['active'].includes(prop),
})<{ active: boolean } & BoxProps>(
  ({ active }) => ({
    height: '1px',
    backgroundColor: active ? '#91FF4D' : '#A7B1F4',
    width: '100%',
    maxWidth: '82px',
    borderRadius: '10px',
    '@media (width <= 640px)': {
      display: 'none',
    },
  })
);

export const StyledContainer = styled(Box)<BoxProps>(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  gap: '15px',
  '@media (width <= 640px)': {
    flexWrap: 'wrap',
    columnGap: '5px',
    rowGap: '10px',
    '& > div': {
      flex: '1 0 20%',
    },
  },
}));

export interface StepsLineBlockProps extends BoxProps {
  currentDay: number;
  completed: boolean;
}
