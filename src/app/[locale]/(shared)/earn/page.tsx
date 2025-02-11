'use client';
import { Box } from '@mui/material';
import HypeLiveAccounts from '@/components/Common/HypeLiveAccounts/HypeLiveAccounts';
import dataAccounts from '@/store/mocks/LiveAccounts.json'; // TODO: The data must be deleted after integration
import languagesData from '@/store/static/Languages.json';
import HypeLanguageDropdown from '@/components/Common/HypeLanguageDropdown/HypeLanguageDropdown';
import { useAuthStore } from '@/hooks/use-auth-store';

export default function EarnPage() {
  const { status } = useAuthStore();
  if (status === 'unauthenticated')
    return (
      <Box>
        <Box component="section" display="flex" alignItems="center" justifyContent="space-between" gap="10px">
          <HypeLanguageDropdown size="small" langs={languagesData} />
          <HypeLiveAccounts cards={dataAccounts} variant="row" />
        </Box>
      </Box>
    );
}