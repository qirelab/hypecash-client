import { useTranslations } from 'next-intl';
import { Box } from '@mui/material';
import TabsComponent from '@/components/PoliciesAndTermsComponents/ClientComponents/TabsComponent';
import { StyledBackgroundContainer, StyledTitle, StyledTitleSection, StyledWrapper } from '../privacy-policy/page.styles';

export default function TermsOfServicePage() {
  const t = useTranslations('');
  return (
    <Box component="main" display="flex" flexDirection="column" width="100%">
      <StyledTitleSection component="section">
        <StyledTitle textTransform="uppercase">{t('terms_of_services')}</StyledTitle>
        <TabsComponent />
      </StyledTitleSection>
      <StyledWrapper>
        <StyledBackgroundContainer dangerouslySetInnerHTML={{ __html: t.raw('privacy_and_terms.policy_text') }} />
      </StyledWrapper>
    </Box>
  );
}