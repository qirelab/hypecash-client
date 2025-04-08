'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import CashoutCard from '@/components/Cashout/CashoutCard/CashoutCard';
import { CashoutBlockProps } from './CashoutBlock.styles';

const CashoutBlock: React.FC<CashoutBlockProps> = ({
  title, cashouts,
}) => {
  const t = useTranslations();
  return (
    <Box display="flex" flexDirection="column" gap="20px">
      <Typography fontSize={29} fontWeight={700}>{t(title)}</Typography>
      <Box display="flex" flexWrap="wrap" gap="20px">
        {cashouts.map(({ name, image, minAmount }) => (
          <CashoutCard
            key={name}
            name={name}
            image={image}
            minAmount={minAmount}
          />
        ))}
      </Box>
    </Box>
  );
};

export default CashoutBlock;