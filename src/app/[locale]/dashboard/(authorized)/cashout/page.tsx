'use client';
import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from '@/i18n/routing';
import cashouts from '@/store/static/Cashout.json';
import CashoutBlock from '@/components/Cashout/CashoutBlock/CashoutBlock';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { handleAvailableGiftCards } from '@/api/gift-card';
import { AvailabilityMetod } from '@/store/slice/cashout';
import { StyledButton, StyledContainer, StyledDescription, StyledTitle } from './page.styles';

export default function CashoutPage() {
  const t = useTranslations();
  const router = useRouter();
  const { isTablet } = useBreakpoint();
  const [availableGiftCards, setAvailableGiftCards] = useState<AvailabilityMetod>();
  const [country, setCountry] = useState<string>('');
  const [exchangeRate, setExchangeRate] = useState<number>(0);
  const [currency, setCurrency] = useState<string>('');
  useEffect(() => {
    const fetchAvailableGiftCards = async () => {
      const res = await handleAvailableGiftCards();
      setAvailableGiftCards(res.data.availability);
      setCountry(res.data.country);
      setExchangeRate(res.data.usdExchangeRate);
      setCurrency(res.data.currencyCode);
    };
    fetchAvailableGiftCards();
  }, []);

  const filteredGroups = useMemo(() => {
    const hideGiftCardsUntilReady = true;
    return cashouts.map(group => ({
      ...group,
      cashouts: group.cashouts.filter(item => {
        if (item.method === 'paypal') return true;

        if (hideGiftCardsUntilReady && (!availableGiftCards)) {
          if (item.isGiftCard) return false;
          return true;
        }
        return Boolean(availableGiftCards?.[item.brandName as keyof AvailabilityMetod]);
      }),
    }));
  }, [availableGiftCards]);

  return (
    <StyledContainer>
      <Box display="flex" flexDirection="column" gap="20px">
        <StyledTitle>{t('cashout')}</StyledTitle>
        <Box display="flex" flexDirection="column" gap="10px">
          <StyledDescription>
            {t('redeem_your_earnings')}
          </StyledDescription>
          <StyledButton
            color="success"
            fontWeight="700"
            width="auto"
            onClick={() => router.push(`/dashboard/profile${isTablet ? '/withdrawals' : '#withdrawals'}`)}
          >
            {t('my_withdrawals')}
          </StyledButton>
        </Box>
      </Box>
      {process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true'
        && filteredGroups.filter(({ title }) => title !== 'crypto').map(({ title, cashouts }) => (
          <CashoutBlock
            key={title}
            title={title}
            cashouts={cashouts}
            country={country}
            exchangeRate={exchangeRate}
            currency={currency}
          />
        ))}
    </StyledContainer>
  );
}
