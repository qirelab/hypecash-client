import { Box, BoxProps } from '@mui/material';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import featuedSection from '@/store/static/FeaturedSectionData.json';
import { OfferCardProps } from '../Offers/OfferCard/OfferCard.styles';
import { StyledOfferCard } from './FeaturedSections.styles';

export interface OfferListProps extends BoxProps {
  offers: OfferCardProps[];
}

const FeaturedOffersSection: React.FC<OfferListProps> = ({ offers, ...props }) => {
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
        hideNavButtonsOnTablet={true}
        nothingTitle={nothingTitle}
        nothingSubtitile={nothingSubtitile}
        tooltip={tooltip}
      >
        {
          (offers.map(({
            id,
            name,
            price,
            image,
            isAndroid,
            isIos,
            isDesktop,
            type,
          }, index) => (
            <StyledOfferCard
              key={index}
              id={id}
              name={name}
              price={price}
              image={image}
              isAndroid={isAndroid}
              isIos={isIos}
              isDesktop={isDesktop}
              type={type}
            />
          )))
        }
      </ListOffersBlock>
    </Box>
  );
};

export default FeaturedOffersSection;
