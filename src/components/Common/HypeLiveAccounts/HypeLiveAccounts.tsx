'use client';

import { Box, Typography } from '@mui/material';
import React from 'react';
import { useTranslations } from 'next-intl';
import HypeAvatar from '../HypeAvatar/HypeAvatar';
import HypeChip from '../HypeChip/HypeChip';
import Icon from '../Icon/Icon';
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
      {cards.map((item, index) => (
        <StyledLiveCardBox key={index}
          variant={variant}
        >
          <Box display="flex" justifyContent="center" alignItems="center" gap="10px">
            <HypeAvatar showBorder={false} size="40px" src={item.src} />
            <Box>
              {variant === 'row' && (
                <StyledLiveAccountTypography>
                  {t('hype_cash')}
                </StyledLiveAccountTypography>
              )}
              <Typography fontSize={14} fontWeight={700}>
                {item.name}
              </Typography>
              {variant === 'column' && (
                <StyledLiveAccountTypography>
                  {item.time}
                </StyledLiveAccountTypography>
              )}
            </Box>
          </Box>
          <Box display="flex" justifyContent="center" alignItems="center" gap="8px">
            <HypeChip
              label={item.money}
              size="medium"
              backgroundcolor={variant === 'row' ? '#3E4479' : '#252A58'}
              textcolor="white"
            />
            {variant === 'column' && (
              <>
                <StyledLiveAccountBoxSeparator />
                {item.method && <Icon name={item.method} fill="#A7B1F4" size="40px" />}
              </>
            )}
          </Box>
        </StyledLiveCardBox>
      ))}
    </StyledLiveAccountList>
  );
};

export default HypeLiveAccounts;
