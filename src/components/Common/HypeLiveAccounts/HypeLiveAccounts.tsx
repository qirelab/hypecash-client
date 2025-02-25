'use client';

import { Box, Typography } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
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
import { socket } from '@/configs/socket';
import { handleCashoutsFetch } from '@/api/cashout';
import { CashoutWithUser } from '@/store/slice/cashout';

const HypeLiveAccounts: React.FC<HypeLiveAccountsProps> = ({
  variant = 'column',
  ...props
}) => {
  const t = useTranslations('');
  const [cards, setCards] = useState<CashoutWithUser[]>([]);
  const isFetchedRef = useRef(false);
  useEffect(() => {
    if (!isFetchedRef.current) {
      isFetchedRef.current = true; 
      handleCashoutsFetch(20)
        .then((response) => {
          setCards(response.data);
        })
        .catch((error) => {
          console.error('Ошибка загрузки cashouts:', error);
        });
    }
    const handleNewCashout = (cashout: CashoutWithUser) => {
      setCards((prevCards) => [cashout, ...prevCards.slice(0, 19)]);
    };
    socket.on('newCashout', handleNewCashout);
    return () => {
      socket.off('newCashout', handleNewCashout);
    };
  }, []);
  return (
    <StyledLiveAccountList {...props} variant={variant}>
      {cards.map(({ avatarUrl, name, completedAt, amount, method }, index) => (
        <StyledLiveCardBox key={index}
          variant={variant}
        >
          <Box display="flex" justifyContent="center" alignItems="center" gap="10px">
            <HypeAvatar size="40px" src={avatarUrl} />
            <Box>
              {variant === 'row' && (
                <StyledLiveAccountTypography>
                  {t('hype_cash')}
                </StyledLiveAccountTypography>
              )}
              <Typography fontSize={14} fontWeight={700}>
                {name}
              </Typography>
              {variant === 'column' && completedAt && (
                <StyledLiveAccountTypography>
                  {getTimeAgo(new Date(completedAt).getTime())}
                </StyledLiveAccountTypography>
              )}
            </Box>
          </Box>
          <Box display="flex" justifyContent="center" alignItems="center" gap="8px">
            <HypeChip
              label={`$${(amount / 1000).toFixed(2)}`}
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
