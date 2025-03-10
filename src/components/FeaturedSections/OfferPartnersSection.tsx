import { Box, BoxProps } from '@mui/material';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import featuedSection from '@/store/static/FeaturedSectionData.json';
import CardWithRating from '../CardWithRating/CardWithRating';

const OfferPartnersSection: React.FC<BoxProps> = ({ ...props }) => {
  const {
    icon, tooltip, title,
    href, nothingTitle, nothingSubtitile,
  } = featuedSection.find(item => item.section === 'offerPartners') || featuedSection[0];

  return (
    <Box
      component="section"
      {...props}
    >
      <ListOffersBlock
        icon={icon}
        title={title}
        href={href}
        nothingTitle={nothingTitle}
        nothingSubtitile={nothingSubtitile}
        tooltip={tooltip}
      >
        {
          ([1, 2, 3, 4, 5, 6, 7, 8, 8, 9].map((index) => (
            <CardWithRating title="name" key={index} minWidth="160px" rating={5} bonus={0.5} href="/images/offer-toro.png" />
          )))
        }
      </ListOffersBlock>
    </Box>
  );
};

export default OfferPartnersSection;
