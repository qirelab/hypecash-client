import { BoxProps } from '@mui/material';

export interface MyOffersSectionProps extends BoxProps {
  offers: OfferShortInfo[];
  selectedOffer: string | null;
  onSelectOffer: (id: string) => void;
  onScrollEnd?: () => void;
}

export interface OfferShortInfo {
  id: string;
  name: string;
  image: string;
}