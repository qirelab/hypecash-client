import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import TabsComponent from '@/components/PoliciesAndTermsComponents/ClientComponents/TabsComponent';
import { StyledBackgroundContainer, StyledTitle, StyledTitleSection, StyledWrapper } from '../privacy-policy/page.styles';

export default function CookiePolicyPage() {
  const t = useTranslations('');
  return (
    <Box component="main" display="flex" flexDirection="column" width="100%">
      <StyledTitleSection component="section">
        <StyledTitle textTransform="uppercase">{t('cookie_policy')}</StyledTitle>
        <TabsComponent />
      </StyledTitleSection>
      <StyledWrapper>
        <StyledBackgroundContainer dangerouslySetInnerHTML={{ __html: t.raw('privacy_and_terms.cookie_text') }} />
      </StyledWrapper>
    </Box>
  );
}