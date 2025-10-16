'use client';
import React, { useEffect, useState } from 'react';
import { AxiosError } from 'axios';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useAuthStore } from '@/hooks/use-auth-store';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import tiers from '@/store/static/Affiliates/TiersList.json';
import { useUtils } from '@/utils/utils';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { handleUserAffiliates } from '@/api/affiliates';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import HypeCircularProgress from '@/components/Common/HypeCircularProgress/HypeCircularProgress';
import { Row, StyledTabContainer, UserAffiliate } from './AffiliatesTable.styles';

const AffiliatesTable: React.FC = () => {
  const t = useTranslations();
  const { capitalize } = useUtils();
  const { user } = useAuthStore();
  const [referredUsers, setReferredUsers] = useState<UserAffiliate[] | null>(null);
  const [loading, setLoading] = useState(true);
  const tier = tiers.find(tier => tier.tierNumber === user!.tier);

  const affiliatesColumns: ColumnDefinition<Row>[] = [
    { key: 'referrals', label: capitalize(t('referrals')), align: 'left' },
    { key: 'completed', label: capitalize(t('completed_offers')), align: 'left' },
    { key: 'earned', label: capitalize(t('earned')), align: 'left' },
    { key: 'commission', label: capitalize(t('your_commission')), align: 'left' },
  ];

  const transformDataToRows = (data: UserAffiliate[]): Row[] =>
    data.map(({ user: { email, avatarUrl, totalEarned, countCompletedOffers } }) => ({
      referrals: (
        <Box display="flex" alignItems="center" gap={1}>
          <HypeAvatar src={avatarUrl} size="24px" />
          <Typography fontWeight={700} overflow="hidden" textOverflow="ellipsis">
            {email}
          </Typography>
        </Box>
      ),
      completed: countCompletedOffers,
      earned: `$${totalEarned / 1000}`,
      commission: `$${(totalEarned / 1000) * (tier!.commissionPercent / 100)}`,
    }));

  useEffect(() => {
    const fetchUserAffiliates = async () => {
      try {
        const response = await handleUserAffiliates();
        setReferredUsers(response.data);
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUserAffiliates();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="300px">
        <HypeCircularProgress width="50px" height="50px" />
      </Box>
    );
  }
  return (
    <StyledTabContainer>
      <Typography fontWeight={500} color="primary.light">
        {t('people_that_used_your_referral_code')}
      </Typography>
      {
        referredUsers &&
        <HypeTable
          name="affiliates"
          columns={affiliatesColumns}
          rows={transformDataToRows(referredUsers)}
        />
      }
    </StyledTabContainer>
  );
};

export default AffiliatesTable;
