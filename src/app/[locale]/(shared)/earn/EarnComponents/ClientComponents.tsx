'use client';
import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import { CircularProgress, Typography } from '@mui/material';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import SignUpPopup from '@/components/SignUpPopup/SignUpPopup';
import useStatistics from '@/hooks/use-statistics';
import { Signature } from '@/icons';
import { openModal } from '@/store/slice/modal';
import { RootState } from '@/store/store';

export const ReviewText = () => {
  const t = useTranslations('');
  const { fetchReviews } = useStatistics();
  const { reviews } = useSelector((state: RootState) => state.statisticSliceMode);
  useEffect(() => {
    fetchReviews();
  }, []);
  return (
    <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
      {t('intro_block.see_our')} {reviews ? reviews.total : <CircularProgress size={14} />} {t('intro_block.reviews_on')}
    </Typography>
  );
};

export const SignUpButton: React.FC<{children: React.ReactNode}> = ({children}) => {
  const dispatch = useDispatch();
  return (
    <HypeButton
      variant="contained"
      color="success"
      height="70px"
      width="600px"
      texttransform="uppercase"
      startIcon={<Signature size="20px" />}
      onClick={() => dispatch(openModal({ content: <SignUpPopup />, id: 'signup-popup' }))}
    >
      {children}
    </HypeButton>
  );
};
