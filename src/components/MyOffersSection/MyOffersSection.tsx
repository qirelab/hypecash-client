import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import MyOfferCard from '../Offers/MyOfferCard/MyOfferCard';
import { MyOffersSectionProps } from './MyOffersSection.style';

const MyOffersSection: React.FC<MyOffersSectionProps> = ({ onSelectOffer, selectedOffer, offers, ...props }) => {
  const t = useTranslations();
  return (
    <Box
      component="section"
      {...props}
    >
      <ListOffersBlock
        nothingTitle={t('you_not_started')}
      >
        {offers.map((offer) => (
          <MyOfferCard
            key={offer.id}
            id={offer.id}
            width="150px"
            minWidth="150px"
            title={offer.name}
            imagesrc="/images/game.png"
            selected={selectedOffer === offer.id}
            onClick={() => onSelectOffer(offer.id)}
          />
        ))}
      </ListOffersBlock>
    </Box>
  );
};

export default MyOffersSection;
