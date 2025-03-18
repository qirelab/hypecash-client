import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import TabsComponent from '@/components/PoliciesAndTermsComponents/ClientComponents/TabsComponent';
import { StyledBackgroundContainer } from '../privacy-policy/page.styles';

export default function TermsOfServicePage() {
  const t = useTranslations('');
  return (
    <Box component="main" display="flex" flexDirection="column" width="100%" padding="0 40px">
      <Box component="section" width="100%">
        <Typography
          fontSize={32}
          fontWeight={900}
          textTransform="uppercase"
          marginBottom="15px">
          {t('terms_of_services')}
        </Typography>
        <TabsComponent />
      </Box>
      <StyledBackgroundContainer dangerouslySetInnerHTML={{ __html: t.raw('privacy_and_terms.policy_text') }} />
    </Box>
  );
}