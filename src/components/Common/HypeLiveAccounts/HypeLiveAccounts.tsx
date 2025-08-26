'use client';

import { Box } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useUtils } from '@/utils/utils';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import Icon from '@/components/Common/Icon/Icon';
import { handleCashoutsFetch } from '@/api/cashout';
import { setCashouts } from '@/store/slice/cashout';
import { RootState } from '@/store/store';
import {
  HypeLiveAccountsProps,
  StyledHypeChip,
  StyledLiveAccountBoxSeparator,
  StyledLiveAccountList,
  StyledLiveAccountTypography,
  StyledLiveCardBox,
  StyledNameTypography,
} from './HypeLiveAccounts.styles';

const HypeLiveAccounts: React.FC<HypeLiveAccountsProps> = ({
  variant = 'column',
  disableFetch = false,
  ...props
}) => {
  const t = useTranslations('');
  const { getTimeAgo } = useUtils();
  const dispatch = useDispatch();
  const hasRun = useRef(false);
  const cashouts = useSelector((state: RootState) => state.cashouts.cashouts);

  useEffect(() => {
    const fetchCashouts = async () => {
      hasRun.current = true;
      const res = await handleCashoutsFetch(20);
      if (res.data)
        dispatch(setCashouts(res.data));
    };

    if (!hasRun.current && !disableFetch)
      fetchCashouts();
  }, []);
  
  return (
    <StyledLiveAccountList {...props} variant={variant}>
      {cashouts.map(({ avatarUrl, name, completedAt, amount, method }, index) => (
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
              <StyledNameTypography alignVariant={variant}>
                {name}
              </StyledNameTypography>
              {variant === 'column' && completedAt && (
                <StyledLiveAccountTypography>
                  {getTimeAgo(new Date(completedAt).getTime())}
                </StyledLiveAccountTypography>
              )}
            </Box>
          </Box>
          <Box display="flex" justifyContent="center" alignItems="center" gap="8px">
            <StyledHypeChip
              layoutVariant={variant}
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
