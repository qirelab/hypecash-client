import React from 'react';
import { Box, BoxProps } from '@mui/material';
import StartEarningCard from './StartEarningCard/StartEarningCard';
import { StartEarningCardProps } from './StartEarningCard/StartEarningCard.styles';

interface StartEarningBlockProps extends BoxProps {
  cards: StartEarningCardProps[];
}

const StartEarningBlock: React.FC<StartEarningBlockProps> = ({ cards, ...props }) => {
  return (
    <Box {...props} display="flex" width="100%" gap="20px" justifyContent="center">
      {cards.map((card) => (
        <StartEarningCard
          key={card.id}
          id={card.id}
          title={card.title}
          description={card.description}
          imagesrc={card.imagesrc}
        />
      ))}
    </Box>
  );
};

export default StartEarningBlock;
