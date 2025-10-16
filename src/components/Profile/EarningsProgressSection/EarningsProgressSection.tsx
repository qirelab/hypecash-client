import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useRouter } from '@/i18n/routing';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { StyledEarningsProgressTabletBlock, StyledEarningsProgressWithTabsBlock } from './EarningsProgressSection.styles';

const EarningsProgressSection: React.FC = () => {
  const router = useRouter();
  const { isTablet } = useBreakpoint();

  useEffect(() => {
    const hashToPageMap: Record<string, string> = {
      'earnings-in-progress': '/dashboard/profile/earnings-in-progress',
      'earnings': '/dashboard/profile/earnings',
      'withdrawals': '/dashboard/profile/withdrawals',
      'surveys-in-progress': '/dashboard/profile/surveys-in-progress',
    };

    const handleHashRedirect = () => {
      if (!isTablet) return;
      
      const hash = window.location.hash.replace('#', '');
      if (hash && hashToPageMap[hash]) {
        router.push(hashToPageMap[hash]);
      }
    };

    handleHashRedirect();

    window.addEventListener('hashchange', handleHashRedirect);
    return () => window.removeEventListener('hashchange', handleHashRedirect);
  }, [isTablet, router]);

  return (
    <Box width="100%">
      <StyledEarningsProgressWithTabsBlock />
      <StyledEarningsProgressTabletBlock />
    </Box>
  );
};

export default EarningsProgressSection;