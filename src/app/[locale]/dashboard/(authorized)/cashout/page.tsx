'use client';
import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { useRouter } from '@/i18n/routing';
import cashouts from '@/store/static/Cashout.json';
import CashoutBlock from '@/components/Cashout/CashoutBlock/CashoutBlock';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { StyledButton, StyledContainer, StyledDescription, StyledTitle } from './page.styles';

export default function CashoutPage() {
  const t = useTranslations();
  const router = useRouter();
  const { isTablet } = useBreakpoint();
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
        && cashouts.filter(({ title }) => title !== 'crypto').map(({ title, cashouts }) => (
          <CashoutBlock
            key={title}
            title={title}
            cashouts={cashouts}
          />
        ))}
    </StyledContainer>
  );
}
