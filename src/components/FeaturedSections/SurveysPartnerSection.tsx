import { Box, BoxProps } from '@mui/material';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import featuedSection from '@/store/static/FeaturedSectionData.json';
import { StyledCardWithRating } from './FeaturedSections.styles';

const SurveysPartnerSection: React.FC<BoxProps> = ({ ...props }) => {
  const {
    icon, tooltip, title,
    href, nothingTitle, nothingSubtitile,
  } = featuedSection.find(item => item.section === 'surveysPartner') || featuedSection[0];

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
          ([].map((index) => (
            <StyledCardWithRating
              key={index}
              title="torox"
              minWidth="160px"
              rating={5}
              bonus={0.5}
              href="/images/lootably.png" />
          )))
        }
      </ListOffersBlock>
    </Box>
  );
};

export default SurveysPartnerSection;
