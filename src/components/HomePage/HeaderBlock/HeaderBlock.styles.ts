import { Box, styled} from '@mui/material';
import { OfferCardProps } from '@/components/Offers/OfferCard/OfferCard.styles';

export const StyledRaitingContainer = styled(Box)(() => ({
    backgroundImage: 'url(/images/raiting.png)',
    width: '365px', 
    height: '50px',
}));

export interface OfferCardPropsWithDimensions extends OfferCardProps {
    width: string;
    height: string;
  }
