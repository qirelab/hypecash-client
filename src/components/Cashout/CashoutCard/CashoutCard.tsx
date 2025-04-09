'use client';
import React, { useMemo } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import HypeLinearProgress from '@/components/Common/HypeLinearProgress/HypeLinearProgress';
import { useAuthStore } from '@/hooks/use-auth-store';
import { openModal } from '@/store/slice/modal';
import CashoutErrorPopup from '@/components/Cashout/CashoutErrorPopup/CashoutErrorPopup';
import { CashoutCardProps, StyledCardContainer, StyledImageContainer } from './CashoutCard.styles';

const CashoutCard: React.FC<CashoutCardProps> = ({
  name, image, minAmount,
}) => {
  const t = useTranslations();
  const { user } = useAuthStore();
  const dispatch = useDispatch();
  const currentAmount = user!.statistic.earnings.earning;

  const progress = useMemo(() => {
    return Math.min((currentAmount / minAmount) * 100, 100);
  }, [currentAmount, minAmount]);

  const handleClick = async () => {
    dispatch(openModal({ content: <CashoutErrorPopup />, id: 'cashout-error' }));
  };

  return (
    <StyledCardContainer onClick={handleClick}>
      <Typography fontWeight={700} textAlign="center">{name}</Typography>
      <StyledImageContainer imagesrc={image} />
      <HypeLinearProgress variant="determinate" value={progress} />
      {progress === 100 ? (
        <Typography fontSize="14px" fontWeight={500} textAlign="center" color="success">{t('withdrawal_now')}</Typography>
      ) : (
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography fontSize="14px" fontWeight={500} color="primary.light">{t('minimum')}$</Typography>
          <Typography fontWeight={700}>${user?.statistic.earnings.earning}/${minAmount}</Typography>
        </Box>
      )}
    </StyledCardContainer>
  );
};

export default CashoutCard;