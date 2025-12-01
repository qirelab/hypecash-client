import { getTranslations } from 'next-intl/server';
import { Box, Typography } from '@mui/material';
import HowItWorksData from '@/store/static/HowItWorks.json';
import WithdrawData from '@/store/static/Withdraw.json';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import languagesData from '@/store/static/Languages.json';
import { StyledRaitingContainer } from '@/components/HomePage/IntroBlock/IntroBlock.styles';
import { StyledBackgroundCashout } from '@/components/WithdrawSection/WithdrawBlock/WithdrawCard/WithdrawCard.styles';
import {
  HowItWorksSection, StyledHeaderTitle,
  StyledHeaderTitleSection, StyledLiveAccountsSection,
  StyledStartEarningBlock, StyledSubtitleHowItWorks,
  StyledTitleHowItWorks, StyledToWithdrawTypography,
  StyledWithdrawSection, StyledWrapper, StyledWrapperHeaderTitle,
} from './page.styles';
import { SignUpButton } from './CashoutPageComponents/ClientComponents';

const fetchReviews = async () => {
  const res = await fetch(process.env.NEXT_PUBLIC_SERVER + '/reviews?limit=30&offset=0',
    { next: { revalidate: 3600 } }
  );
  return res.json();
};

const allowed = ['PayPal', 'Amazon', 'Visa', 'Google Play', 'Apple'];

export default async function CashoutPage() {
  const reviews = await fetchReviews();
  const tHowItWorks = await getTranslations('how_it_works_block');
  const t = await getTranslations('');
  return (
    <Box component="main" display="flex" flexDirection="column" width="100%" flex={1}>
      <StyledLiveAccountsSection component="section">
        {process.env.NEXT_PUBLIC_FEATURE_X_ENABLED === 'true' &&
          <HypeLanguageDropdown size="small" langs={languagesData} />
        }
        <HypeLiveAccounts variant="row" />
      </StyledLiveAccountsSection>
      <StyledHeaderTitleSection component="section">
        <StyledWrapperHeaderTitle>
          <StyledHeaderTitle
            variant="h2"
            subtitle={t('cashout_earnings.use_your_earned_coins')}
            subtitlePadding="10px"
            dangerouslySetInnerHTML={{ __html: t.raw('cashout_earnings.sign_up_and_cashout') }}
          />
          <Box>
            <Typography variant="subtitle1" color="primary.light" fontWeight={700} textAlign="center">
              {t('intro_block.see_our', { amount: reviews ? reviews.total.toLocaleString('en-US') : 0 })}
            </Typography>
            <StyledRaitingContainer />
          </Box>
          <SignUpButton>
            {t('auth_block.sign_up')}
          </SignUpButton>
        </StyledWrapperHeaderTitle>
      </StyledHeaderTitleSection>
      <StyledBackgroundCashout>
        {WithdrawData.map(({ title, icon, cards }, index) => (
          <StyledWithdrawSection
            key={index}
            title={title}
            icon={icon}
            cards={cards.filter(({title}) => allowed.includes(title))}
          />
        ))}
        <HowItWorksSection component="section">
          <StyledWrapper>
            <StyledTitleHowItWorks variant="h2">
              {tHowItWorks('how_it_works')}
            </StyledTitleHowItWorks>
            <StyledSubtitleHowItWorks>
              {tHowItWorks('you_are_just_three_easy_steps')}
            </StyledSubtitleHowItWorks>
            <StyledStartEarningBlock margin="35px 0" cards={HowItWorksData} />
            <StyledToWithdrawTypography>
              {tHowItWorks('to_withdraw_your_earned_coins')}
            </StyledToWithdrawTypography>
            <SignUpButton>
              {t('auth_block.sign_up')}
            </SignUpButton>
          </StyledWrapper>
        </HowItWorksSection>
      </StyledBackgroundCashout>
    </Box>
  );
}
