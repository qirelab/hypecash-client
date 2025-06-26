'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { SealPercent } from '@/icons';
import HypeRadio from '@/components/Common/HypeRadioButton/HypeRadio';
import { TierCardProps } from './TierCard.styles';

const TierCard: React.FC<TierCardProps> = ({
  tierNumber,
  commissionPercent,
  earningsRequirement,
  earningsRequirement30d,
  isActive = false,
}) => {
  const t = useTranslations();
  return (
    <Box
      bgcolor="#3E4479"
      borderRadius="16px"
      padding="10px"
      display="flex"
      flexDirection="column"
      gap="20px"
      border={isActive ? '1px solid #91FF4D' : '1px solid #3E4479'}
    >
      <Box display="flex" height="60px" justifyContent="space-between">
        <Box display="flex" gap="10px" alignItems="center">
          <Box
            bgcolor="#FFFFFF0D"
            width="60px"
            height="100%"
            borderRadius="8px"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <img src={`/images/tiers/tier${tierNumber}.png`} alt={`Tier ${tierNumber}`} />
          </Box>
          <Typography fontWeight={700}>{`${t('tier')} ${tierNumber}`}</Typography>
        </Box>
        <Box
          bgcolor="#FFFFFF0D"
          width="100%"
          height="100%"
          borderRadius="8px"
          display="flex"
          gap="10px"
          alignItems="center"
          justifyContent="center"
          maxWidth="183px"
          padding="0 10px"
        >
          <SealPercent size="24px" fill="#91FF4D" />
          <Typography fontWeight={700}>{`${commissionPercent}% ${t('commission')}`}</Typography>
        </Box>
      </Box>
      <Box height="1px" width="100%" bgcolor="#4E548A" />
      <Box display="flex" flexDirection="column" gap="10px">
        <Box display="flex" justifyContent="space-between">
          <Typography fontWeight={700} color="primary.light">{t('requirements')}</Typography>
          {isActive && (<Box
            bgcolor="#91FF4D"
            maxWidth="91px"
            width="100%"
            borderRadius="4px"
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Typography fontSize="14px" fontWeight={700} color="black">
              {t('active')}
            </Typography>
          </Box>)}
        </Box>
        <Box display="flex" flexDirection="column" gap="10px">
          <Box display="flex" gap="10px" alignItems="center">
            <HypeRadio withcheck checked={isActive} disabled />
            <Typography fontWeight={500}>
              ${earningsRequirement.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              {' '}{t('affiliate_earnings')}
            </Typography>
          </Box>
          {earningsRequirement30d && <Box display="flex" gap="10px" alignItems="center">
            <HypeRadio withcheck checked={isActive} disabled />
            <Typography fontWeight={500}>
              ${earningsRequirement30d.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              {' '}{t('affiliate_earnings_last_30')}
            </Typography>
          </Box>}
        </Box>
      </Box>
    </Box>
  );
};

export default TierCard;