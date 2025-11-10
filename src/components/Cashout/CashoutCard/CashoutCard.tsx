'use client';
import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';
import { useUtils } from '@/utils/utils';
import { CashoutCardProps, StyledCardContainer, StyledImageContainer } from './CashoutCard.styles';

const CashoutCard: React.FC<CashoutCardProps> = ({
  name, image, minAmount, currentAmount,
  currency, exchangeRate, method, ...props
}) => {
  const t = useTranslations();
  const { convertCurrencyToBase, getCurrencySymbol } = useUtils();
  const isGiftCard = method === 'gift-card';

  const progress = useMemo(() => {
    if (isGiftCard && exchangeRate) {
      return Math.min((convertCurrencyToBase(currentAmount, exchangeRate) / minAmount) * 100, 100);
    }
    return Math.min((currentAmount / minAmount) * 100, 100);
  }, [currentAmount, minAmount, exchangeRate, isGiftCard]);

  const displayCurrentAmount = isGiftCard && exchangeRate
    ? convertCurrencyToBase(currentAmount, exchangeRate)
    : currentAmount;

  const currencySymbol = isGiftCard ? getCurrencySymbol(currency || 'USD') : '$';

  return (
    <StyledCardContainer {...props}>
      <Typography fontWeight={700} textAlign="center">{name}</Typography>
      <StyledImageContainer>
        <Image src={image} alt={name} fill sizes="130px" style={{ objectFit: 'cover' }} />
      </StyledImageContainer>
      <HypeLinearProgress variant="determinate" value={progress} />
      {progress === 100 ? (
        <Typography fontSize="14px" fontWeight={500} textAlign="center" color="success">{t('withdrawal_now')}</Typography>
      ) : (
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography fontSize="14px" fontWeight={500} color="primary.light">{t('minimum')}$</Typography>
          <Typography fontWeight={700}>{currencySymbol}{displayCurrentAmount}/{currencySymbol}{minAmount}</Typography>
        </Box>
      )}
    </StyledCardContainer>
  );
};

export default CashoutCard;
