'use client';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { useRouter } from '@/i18n/routing';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import cashouts from '@/store/static/Cashout.json';
import CashoutBlock from '@/components/Cashout/CashoutBlock/CashoutBlock';

export default async function CashoutPage() {
  const t = useTranslations();
  const router = useRouter();
  return (
    <Box
      component="main"
      display="flex"
      flexDirection="column"
      width="100%"
      bgcolor="#4D54924D"
      borderRadius="20px 20px 0 0 "
      padding="40px"
      gap="40px"
    >
      <Box display="flex" flexDirection="column" gap="20px">
        <Typography fontSize="29px" fontWeight={700}>{t('cashout')}</Typography>
        <Box display="flex" flexDirection="column" gap="10px">
          <Typography fontWeight={500} color="primary.light" maxWidth="430px">
            {t('redeem_your_earnings')}
          </Typography>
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
    </Box>
  );
}