'use client';
import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import { useRouter } from '@/i18n/routing';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import cashouts from '@/store/static/Cashout.json';
import CashoutBlock from '@/components/Cashout/CashoutBlock/CashoutBlock';
import { StyledContainer, StyledDescription, StyledTitle } from './page.styles';

export default function CashoutPage() {
  const t = useTranslations();
  const router = useRouter();
  return (
    <StyledContainer>
      <Box display="flex" flexDirection="column" gap="20px">
        <StyledTitle>{t('cashout')}</StyledTitle>
        <Box display="flex" flexDirection="column" gap="10px">
          <StyledDescription>
            {t('redeem_your_earnings')}
          </StyledDescription>
          <HypeButton
            color="success"
            fontWeight="700"
            width="120px"
            onClick={() => router.push('/dashboard/profile#withdrawals')}
          >
            {t('my_withdrawals')}
          </HypeButton>
        </Box>
      </Box>
      {cashouts.map(({ title, cashouts }) => (
        <CashoutBlock
          key={title}
          title={title}
          cashouts={cashouts}
        />
      ))}
    </StyledContainer>
  );
}