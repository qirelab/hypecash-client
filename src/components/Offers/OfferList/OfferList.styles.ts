import { Box, Grid2, Grid2Props, styled } from '@mui/material';
import { OfferCardProps } from '../OfferCard/OfferCard.styles';

export interface OfferListProps extends Grid2Props {
  ListCard: OfferCardProps[];
}

export const StyledOfferContainer = styled(Grid2)(() => ({
  background: 'rgba(77, 84, 146, 0.3)',
  width: '100%',
  height: '100%',
  padding: '40px',
  borderRadius: '20px 20px 0 0',
  flex: 1,
  alignContent: 'flex-start',
  '@media (max-width: 1024px)': {
    borderRadius: 'unset',
    padding: '20px 16px',
  },
}));

export const StyledLoadingBox = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'displayloading',
})<{ displayloading?: boolean }>(({ displayloading = false }) => ({
  background: 'rgba(77, 84, 146, 0.3)',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  padding: '40px 0',
  flex: 1,
  display: displayloading ? 'flex' : 'none', 
}));