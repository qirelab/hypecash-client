import { Box, BoxProps } from '@mui/material';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import featuedSection from '@/store/static/FeaturedSectionData.json';

const FeaturedOffersSection: React.FC<BoxProps> = ({ ...props }) => {
  const {
    icon, tooltip, title,
    href, nothingTitle, nothingSubtitile,
  } = featuedSection.find(item => item.section === 'offers') || featuedSection[0];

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
          ([1, 2, 3, 4, 5, 6, 7, 8, 9].map((index) => (
            <OfferCard
              key={index}
              minWidth="160px"
              id={'1'}
              name={'name'}
              price={123}
              image={'/images/game.png'}
              isAndroid={true}
              isIos={true}
              isDesktop={true}
              type={'game'}
            />
          )))
        }
      </ListOffersBlock>
    </Box>
  );
};

export default FeaturedOffersSection;
