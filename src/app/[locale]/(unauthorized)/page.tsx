'use client';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import HeaderTitle from '@/components/HeaderTitle/HeaderTitle';
import AuthBlock from '@/components/Auth/AuthBlock';
import IntroBlock from '@/components/HomePage/IntroBlock/IntroBlock';
import { StyledSubTitle } from '@/components/HeaderTitle/HeaderTitle.styles';
import FAQSection from '@/components/FAQSection/FAQSection';
import { FAQItem } from '@/components/FAQSection/FAQSection.styles';

export default function HomePage() {
  const t = useTranslations('HomePage');
  const faqData: FAQItem[] = t.raw('faq');
  const offersCount = 190;
  const offerEarning = 15;
  return (
    <Box display="flex" gap="80px" flexDirection="column" marginRight="40px" marginBottom="80px">
      <Box>
        <HeaderTitle variant="h1">
          <span>
            {t('title.get_paid')}
          </span>{' '}
          {t('title.for_testing')}
        </HeaderTitle>
        <Box display="flex" gap="20px" justifyContent="center" alignItems="center" marginTop="20px">
          <StyledSubTitle>
            {t('title.earn_up_to')}{' '}
            <Typography component="span" variant="inherit" color="white">
              ${offerEarning.toFixed(2)}
            </Typography>{' '}
            {t('title.per_offer')}
          </StyledSubTitle>
          <Box display="flex" flexDirection="row" alignItems="center" gap="8px" >
            <Box borderRadius="50%" width="6px" height="6px" sx={{ backgroundColor: 'success.main' }} />
            <StyledSubTitle>
              <Typography component="span" variant="inherit" color="white">
                {offersCount}
              </Typography>{' '}
              {t('title.available_offers_now')}
            </StyledSubTitle>
          </Box>
        </Box>
      </Box>
      <Box display="flex" flexDirection="row" justifyContent="center" gap="88px">
        <AuthBlock />
        <IntroBlock />
      </Box>
      <FAQSection data={faqData} />
    </Box>
  );
}