'use client';

import { Box, Typography } from '@mui/material';
import React from 'react';
import { useTranslations } from 'next-intl';
import { getTimeAgo } from '@/utils/utils';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import HypeChip from '@/components/Common/HypeChip/HypeChip';
import Icon from '@/components/Common/Icon/Icon';
import {
  HypeLiveAccountsProps,
  StyledLiveAccountBoxSeparator,
  StyledLiveAccountList,
  StyledLiveAccountTypography,
  StyledLiveCardBox,
} from './HypeLiveAccounts.styles';

const HypeLiveAccounts: React.FC<HypeLiveAccountsProps> = ({
  variant = 'column',
  cards,
  ...props
}) => {
  const t = useTranslations('');

  return (
    <StyledLiveAccountList {...props} variant={variant}>
      {cards.map(({ src, name, time, money, method }, index) => (
        <StyledLiveCardBox key={index}
          variant={variant}
        >
          <Box display="flex" justifyContent="center" alignItems="center" gap="10px">
            <HypeAvatar size="40px" src={src} />
            <Box>
              {variant === 'row' && (
                <StyledLiveAccountTypography>
                  {t('hype_cash')}
                </StyledLiveAccountTypography>
              )}
              <Typography fontSize={14} fontWeight={700}>
                {name}
              </Typography>
              {variant === 'column' && time && (
                <StyledLiveAccountTypography>
                  {getTimeAgo(time)}
                </StyledLiveAccountTypography>
              )}
            </Box>
          </Box>
          <Box display="flex" justifyContent="center" alignItems="center" gap="8px">
            <HypeChip
              label={money}
              size="medium"
              backgroundcolor={variant === 'row' ? '#3E4479' : '#252A58'}
              textcolor="white"
            />
            {variant === 'column' && (
              <>
                <StyledLiveAccountBoxSeparator />
                {method && <Icon name={method} fill="#A7B1F4" size="40px" />}
              </>
            )}
          </Box>
        </StyledLiveCardBox>
      ))}
    </StyledLiveAccountList>
  );
};

export default HypeLiveAccounts;
