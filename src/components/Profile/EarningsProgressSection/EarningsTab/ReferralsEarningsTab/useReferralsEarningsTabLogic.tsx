import { AxiosResponse } from 'axios';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { PaginatedResponse } from '@/configs/api-contracts';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import { UserAffiliate } from '@/components/Affiliates/AffiliatesTabs/AffiliatesTable/AffiliatesTable.styles';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { handleUserAffiliates } from '@/api/affiliates';
import { useAuthStore } from '@/hooks/use-auth-store';
import tiers from '@/store/static/Affiliates/TiersList.json';
import { Row } from './ReferralsEarningsTab.styles';

export function useOfferEarningsTabLogic() {
  const PAGE_SIZE = 10;
  const t = useTranslations();
  const { user } = useAuthStore();
  const { isTablet } = useBreakpoint();
  const [earnings, setEarnings] = useState<UserAffiliate[]>([]);
  const tabletAreaRef = useRef(null);
  const { isFetching, setIsFetching, setHasMore, page, nextPage } = useInfiniteScroll({
    triggerAreaRef: tabletAreaRef,
  });
  const tier = tiers.find(tier => tier.tierNumber === user!.tier);


  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'friends', label: t('friends_joined'), align: 'left' },
    {
      key: 'join_date',
      label: t('join_date'),
      align: isTablet ? 'center' : 'left',
    },
    { key: 'rewards', label: t('rewards_received'), align: 'right' },
  ];

  const offerEarningsColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
  ];

  const fetchData = useCallback(async () => {
    try {
      const { data: { data, meta } }: AxiosResponse<PaginatedResponse<UserAffiliate>> = await handleUserAffiliates(
        (page - 1) * PAGE_SIZE, PAGE_SIZE);
      if (data && meta) {
        setEarnings(prev => (page === 1 ? data : [...prev, ...data]));
        setHasMore(data.length === PAGE_SIZE && data.length + (page - 1) * PAGE_SIZE < meta.total);
        nextPage();
      }
    } finally {
      setIsFetching(false);
    }
  }, [page]);

  const transformDataToRows = (data: UserAffiliate[]): Row[] =>
    data.flatMap(({ user: { name, avatarUrl, totalEarned, joinedAt } }) => ({
      friends: (
        <Box display="flex" alignItems="center" gap={1}>
          <HypeAvatar src={avatarUrl} size="24px" />
          <Typography fontWeight={700} overflow="hidden" textOverflow="ellipsis">
            {name}
          </Typography>
        </Box>
      ),
      join_date: new Date(joinedAt).toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
      }),
      rewards: `$${((totalEarned / 1000) * (tier!.commissionPercent / 100)).toFixed(2)}`,
    }));

  useEffect(() => {
    if (isFetching) {
      fetchData();
    }
  }, [isFetching]);


  const offerEarningsRows = transformDataToRows(earnings);
  return {
    offerEarningsColumns,
    offerEarningsRows,
    earnings,
    isFetching,
    tabletAreaRef,
  };
}