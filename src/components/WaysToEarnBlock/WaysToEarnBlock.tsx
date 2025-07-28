import React from 'react';
import { BoxProps } from '@mui/material';
import WaysToEarnCard from './WaysToEarnCard/WaysToEarnCard';
import { WaysToEarnCardProps } from './WaysToEarnCard/WaysToEarnCard.styles';
import { StyledContainer } from './WaysToEarnBlock.styles';

export interface WaysToEarnBlockProps extends BoxProps {
  cards: WaysToEarnCardProps[];
}

const WaysToEarnBlock: React.FC<WaysToEarnBlockProps> = ({ cards, ...props }) => {
  return (
    <StyledContainer {...props}>
      {cards.map(({ title, description, imagesrc }, index) => (
        <WaysToEarnCard
          key={index}
          title={title}
          description={description}
          imagesrc={imagesrc}
        />
      ))}
    </StyledContainer>
  );
};

export default WaysToEarnBlock;
