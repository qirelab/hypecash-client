'use client';
import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { CashoutResultPopupProps } from './CashoutResultPopup.styles';

const CashoutResultPopup: React.FC<CashoutResultPopupProps> = ({ title, description }) => {
  const t = useTranslations();
  return (
    <Box width="720px" padding="50px 20px 20px 20px" display="flex" flexDirection="column" gap="10px">
      <Typography fontSize="24px" fontWeight={900} textAlign="center">{t(title)}</Typography>
      <Typography fontWeight={700} color="primary.light" textAlign="center">{t(description)}</Typography>
    </Box>
  );
};

export default CashoutResultPopup;