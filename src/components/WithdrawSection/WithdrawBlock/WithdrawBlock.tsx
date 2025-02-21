import React from 'react';
import { Box, BoxProps } from '@mui/material';
import WithdrawCard from './WithdrawCard/WithdrawCard';
import { WithdrawCardProps } from './WithdrawCard/WithdrawCard.styles';

export interface WithdrawBlockProps extends BoxProps {
  cards: WithdrawCardProps[];
}

const WithdrawBlock: React.FC<WithdrawBlockProps> = ({ cards, ...props }) => {
  return (
    <Box {...props} display="flex" width="100%" gap="20px" rowGap="30px" flexWrap="wrap">
      {cards.map(({ title, imagesrc, id, background }) => (
        <WithdrawCard
          onClick={() => (console.log('click'))} //TODO: Add logic for navigating to a page
          width="160px"
          height="190px"
          background={background}
          title={title}
          imagesrc={imagesrc}
          key={id} />
      ))}
    </Box>
  );
};

export default WithdrawBlock;
