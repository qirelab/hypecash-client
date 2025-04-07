import { Box } from '@mui/material';
import { useTranslations } from 'next-intl';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import MyOfferCard from '../Offers/MyOfferCard/MyOfferCard';
import { MyOffersSectionProps } from './MyOffersSection.style';

const MyOffersSection: React.FC<MyOffersSectionProps> = ({ onSelectOffer, selectedOffer, offers, onScrollEnd, ...props }) => {
  const t = useTranslations();
  return (
    <Box
      component="section"
      {...props}
    >
      <ListOffersBlock
        nothingTitle={t('you_not_started')}
        onScrollEnd={onScrollEnd}
      >
        {offers.map(({ id, name, image }) => (
          <MyOfferCard
            key={id}
            id={id}
            width="150px"
            minWidth="150px"
            title={name}
            imagesrc={image}
            selected={selectedOffer === id}
            onClick={() => onSelectOffer(id)}
          />
        ))}
      </ListOffersBlock>
    </Box>
  );
};

export default MyOffersSection;
