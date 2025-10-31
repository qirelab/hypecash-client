import { Box, BoxProps } from '@mui/material';
import * as React from 'react';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import featuedSection from '@/store/static/FeaturedSectionData.json';
import CardSurvey from '../CardSurvey/CardSurvey';

const FeaturedSurveysSection: React.FC<BoxProps> = ({ ...props }) => {
  const {
    icon, tooltip, title,
    href, nothingTitle, nothingSubtitile,
    blockedTitle, blockedSubtitle,
  } = featuedSection.find(item => item.section === 'surveys') || featuedSection[0];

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
        blockedTitle={blockedTitle}
        blockedSubtitle={blockedSubtitle}
        hideNavButtonsOnTablet={true}
        blocked={true}
        tooltip={tooltip}
        hideViewAll={true}
        countBlocked={30}
      >
        {
          ([1, 2, 3, 4, 5, 6, 7, 8, 8, 9].map((index, idx) => (
            <CardSurvey
              key={index + idx}
              minWidth="124px"
              price={1000}
              rating={5}
              title="name"
              time={60000}
              bonus={0.5}
              href="/images/star.png" />
          )))
        }
      </ListOffersBlock>
    </Box>
  );
};

export default FeaturedSurveysSection;
