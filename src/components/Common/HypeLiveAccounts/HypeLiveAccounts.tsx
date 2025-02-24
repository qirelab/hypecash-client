'use client';

import { Box, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import HypeAvatar from '../HypeAvatar/HypeAvatar';
import HypeChip from '../HypeChip/HypeChip';
import Icon from '../Icon/Icon';
import {
  HypeLiveAccountsProps,
  LiveAccount,
  StyledLiveAccountBoxSeparator,
  StyledLiveAccountList,
  StyledLiveAccountTypography,
  StyledLiveCardBox,
} from './HypeLiveAccounts.styles';
import { socket } from '@/configs/socket';
import { handleCashoutsFetch } from '@/api/cashout';

const HypeLiveAccounts: React.FC<HypeLiveAccountsProps> = ({
  variant = 'column',
  ...props
}) => {
  const t = useTranslations('');
  const [cards, setCards] = useState<LiveAccount[]>([]);
  useEffect(() => {
    const handleNewCashout = (cashout: LiveAccount) => {
      setCards((prevCards) => [cashout, ...prevCards]);
    };
    socket.on('newCashout', handleNewCashout);
    return () => {
      socket.off('newCashout', handleNewCashout);
    };
  }, []);
  return (
    <StyledLiveAccountList {...props} variant={variant}>
      {cards.map((item, index) => (
        <StyledLiveCardBox key={index}
          variant={variant}
        >
          <Box display="flex" justifyContent="center" alignItems="center" gap="10px">
            <HypeAvatar size="40px" src={item.avatarUrl} />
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
                  {item.completedAt}
                </StyledLiveAccountTypography>
              )}
            </Box>
          </Box>
          <Box display="flex" justifyContent="center" alignItems="center" gap="8px">
            <HypeChip
              label={`$${(item.amount / 1000).toFixed(2)}`}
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
