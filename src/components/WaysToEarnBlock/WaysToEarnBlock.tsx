import React from 'react';
import { Box, BoxProps } from '@mui/material';
import WaysToEarnCard from './WaysToEarnCard/WaysToEarnCard';
import { WaysToEarnCardProps } from './WaysToEarnCard/WaysToEarnCard.styles';

export interface WaysToEarnBlockProps extends BoxProps {
  cards: WaysToEarnCardProps[];
}

const WaysToEarnBlock: React.FC<WaysToEarnBlockProps> = ({ cards, ...props }) => {
  return (
    <Box {...props} display="flex" gap="10px" width="100%" maxWidth="1105px" justifyContent="center">
      {cards.map(({ title, description, imagesrc }, index) => (
        <WaysToEarnCard
          key={index}
          title={title}
          description={description}
          imagesrc={imagesrc}
        />
      ))}
    </Box>
  );
};

export default WaysToEarnBlock;
