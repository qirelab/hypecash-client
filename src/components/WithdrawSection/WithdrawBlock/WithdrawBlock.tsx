'use client';
import React from 'react';
import { Box, BoxProps } from '@mui/material';
import { useRouter } from '@/i18n/routing';
import WithdrawCard from './WithdrawCard/WithdrawCard';
import { WithdrawCardProps } from './WithdrawCard/WithdrawCard.styles';

export interface WithdrawBlockProps extends BoxProps {
  cards: WithdrawCardWithUrl[];
}

export interface WithdrawCardWithUrl extends WithdrawCardProps {
  url: string;
}

const WithdrawBlock: React.FC<WithdrawBlockProps> = ({ cards, ...props }) => {
  const router = useRouter();
  return (
    <Box {...props} display="flex" width="100%" gap="20px" rowGap="30px" flexWrap="wrap">
      {cards.map(({ url, title, imagesrc, id, background }) => (
        <WithdrawCard
          onClick={() => router.push(url)}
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
