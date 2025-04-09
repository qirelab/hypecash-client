'use client';
import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';

const CashoutErrorPopup: React.FC = () => {
  const t = useTranslations();
  return (
    <Box width="720px" padding="50px 20px 20px 20px" display="flex" flexDirection="column" gap="10px">
      <Typography fontSize="24px" fontWeight={900} textAlign="center">{t('something_went_wrong')}</Typography>
      <Typography fontWeight={700} color="primary.light" textAlign="center">{t('you_not_have_enough')}</Typography>
    </Box>
  );
};

export default CashoutErrorPopup;