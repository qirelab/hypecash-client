'use client';
import React, { useEffect, useState } from 'react';
import { AxiosError, AxiosResponse } from 'axios';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { useUtils } from '@/utils/utils';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { handleUserAffiliates } from '@/api/affiliates';
import { showSnackbar } from '@/app/[locale]/HypeSnackbarProvider';
import { PaginatedResponse } from '@/configs/api-contracts';
import { Row, StyledTabContainer, UserAffiliate } from './AffiliatesTable.styles';

const AffiliatesTable: React.FC = () => {
  const t = useTranslations();
  const { capitalize } = useUtils();
  const [referredUsers, setReferredUsers] = useState<UserAffiliate[] | null>(null);

  const affiliatesColumns: ColumnDefinition<Row>[] = [
    { key: 'referrals', label: capitalize(t('referrals')), align: 'left' },
    { key: 'completed', label: capitalize(t('completed_offers')), align: 'left' },
    { key: 'earned', label: capitalize(t('earned')), align: 'left' },
    { key: 'commission', label: capitalize(t('your_commission')), align: 'left' },
  ];

  const transformDataToRows = (data: UserAffiliate[]): Row[] =>
    data.map(({ user: { email, avatarUrl, totalEarned, countCompletedOffers, totalCommission } }) => ({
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
      commission: `$${(totalCommission / 1000).toFixed(2)}`,
    }));

  useEffect(() => {
    const fetchUserAffiliates = async () => {
      try {
        const { data: { data } }: AxiosResponse<PaginatedResponse<UserAffiliate>> = await handleUserAffiliates();
        setReferredUsers(data);
      } catch (error) {
        if (error instanceof AxiosError) {
          showSnackbar(error.response?.data?.message || error.message, 'error');
        }
      }
    };

    fetchUserAffiliates();
  }, []);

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
