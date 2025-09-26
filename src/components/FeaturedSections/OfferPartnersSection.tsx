import { Box, BoxProps } from '@mui/material';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import featuedSection from '@/store/static/FeaturedSectionData.json';
import offerPartnersCards from '@/store/static/OfferPartnersCards.json';
import { StyledCardWithRating } from './FeaturedSections.styles';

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
        hideNavButtonsOnTablet={true}
        hideViewAll={true}
        tooltip={tooltip}
      >
        {
          offerPartnersCards.map(({ id, title, image, rating, bonus, linkHref, partnerUrl }) => (
            <StyledCardWithRating
              key={id}
              title={title}
              maxWidth="160px"
              linkHref={linkHref}
              partnerUrl={partnerUrl}
              rating={rating}
              bonus={bonus}
              href={image}
            />
          ))
        }
      </ListOffersBlock>
    </Box>
  );
};

export default OfferPartnersSection;
