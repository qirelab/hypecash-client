import React from 'react';
import { BoxProps } from '@mui/material';
import StartEarningCard from './StartEarningCard/StartEarningCard';
import { StartEarningCardProps } from './StartEarningCard/StartEarningCard.styles';
import { StyledStatisticBox } from './StartEarningBlock.styles';

interface StartEarningBlockProps extends BoxProps {
  cards: StartEarningCardProps[];
}

const StartEarningBlock: React.FC<StartEarningBlockProps> = ({ cards, ...props }) => {
  return (
    <StyledStatisticBox {...props}>
      {cards.map(({
        id,
        title,
        description,
        imagesrc,
        imagesrctablet,
        mobilebackground,
      }) => (
        <StartEarningCard key={id} {...{
          id,
          title,
          description,
          imagesrc,
          imagesrctablet,
          mobilebackground,
        }} />
      ))}
    </StyledStatisticBox>
  );
};

export default StartEarningBlock;
