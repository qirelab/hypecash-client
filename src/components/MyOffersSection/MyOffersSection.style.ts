import { BoxProps } from '@mui/material';

export interface MyOffersSectionProps extends BoxProps {
    offers: { id: string; name: string }[];
    selectedOffer: string | null;
    onSelectOffer: (id: string) => void;
}