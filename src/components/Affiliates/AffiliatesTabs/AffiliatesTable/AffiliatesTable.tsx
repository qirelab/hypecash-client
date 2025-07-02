'use client';
import React from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useAuthStore } from '@/hooks/use-auth-store';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import affiliatesData from '@/store/static/Affiliates/affiliatesData.json';
import tiers from '@/store/static/Affiliates/TiersList.json';
import { useUtils } from '@/utils/utils';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { Row, StyledTabContainer, UserAffiliate } from './AffiliatesTable.styles';

const AffiliatesTable: React.FC = () => {
  const t = useTranslations();
  const { capitalize } = useUtils();
  const { user } = useAuthStore();
  const tier = tiers.find(tier => tier.tierNumber === user!.tier);
  const affiliatesColumns: ColumnDefinition<Row>[] = [
    { key: 'referrals', label: capitalize(t('referrals')), align: 'left' },
    { key: 'completed', label: capitalize(t('completed_offers')), align: 'left' },
    { key: 'earned', label: capitalize(t('earned')), align: 'left' },
    { key: 'commission', label: capitalize(t('your_commission')), align: 'left' },
  ];
  const transformDataToRows = (data: UserAffiliate[]): Row[] =>
    data.map(({ user: { email, avatarUrl, earnings, countCompletedOffers } }) => ({
      referrals: (
        <Box display="flex" alignItems="center" gap={1}>
          <HypeAvatar src={avatarUrl} size="24px" />
          <Typography fontWeight={700} overflow="hidden" textOverflow="ellipsis">
            {email}
          </Typography>
        </Box>
      ),
      completed: countCompletedOffers,
      earned: `$${earnings}`,
      commission: `$${earnings * (tier!.commissionPercent / 100)}`,
    }));
  return (
    <StyledTabContainer>
      <Typography fontWeight={500} color="primary.light">
        {t('people_that_used_your_referral_code')}
      </Typography>
      <HypeTable
        name="affiliates"
        columns={affiliatesColumns}
        rows={transformDataToRows(affiliatesData)}
      />
    </StyledTabContainer>
  );
};

export default AffiliatesTable;
