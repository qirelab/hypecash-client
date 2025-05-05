import React, { useCallback, useEffect, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AxiosResponse } from 'axios';
import { PaginatedResponse } from '@/configs/api-contracts';
import { handleGetUserEarnings } from '@/api/user';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { Offer, Paid, Pending } from '@/icons';
import { Row } from '../EarningsTab.styles';
import { UserOffer } from '../../EarningsProgressBlock.styles';

const PAGE_SIZE = 50;

export const OfferEarningsTab: React.FC = () => {
  const t = useTranslations();
  const [earnings, setEarnings] = useState<UserOffer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const fetchData = useCallback(async () => {
    try {
      const offset = (page - 1) * PAGE_SIZE;
      const { data: { data, meta } }: AxiosResponse<PaginatedResponse<UserOffer>> = await handleGetUserEarnings(
        `status=completed&type=offer&offset=${offset}&limit=${PAGE_SIZE}`
      );

      if (data && meta) {
        setEarnings(prev => (page === 1 ? data : [...prev, ...data]));
        setHasMore(data.length === PAGE_SIZE && data.length + offset < meta.total);
        setPage(prev => prev + 1);
      }
    } finally {
      setIsLoading(false);
    }
  }, [page]);

  const handleLoadMore = () => {
    setIsLoading(true);
  };

  useEffect(() => {
    if (isLoading) {
      fetchData();
    }
  }, [isLoading]);

  useEffect(() => {
    setIsLoading(true);
  }, []);

  const earningsColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('offer_name'), align: 'left' },
    { key: 'reward', label: t('reward'), align: 'left' },
    { key: 'status', label: t('reward_status'), align: 'left' },
    { key: 'partner', label: t('offer_partner'), align: 'left' },
    { key: 'date', label: t('date'), align: 'right' },
  ];

  const transformDataToRows = (data: UserOffer[]): Row[] =>
    data.map(({ offer, tasks }) => ({
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <Offer />
          <Typography fontWeight={700}>{offer.name}</Typography>
        </Box>
      ),
      reward: `$${(offer.price / 1000).toFixed(2)}`,
      status: (
        <Box display="flex" alignItems="center" gap="10px">
          {tasks.some(task => !task.rewardReceived) ?
            <><Pending size="24px" fill="#EFC045" /><Typography color="#EFC045" fontWeight={700}>{t('pending')}</Typography></>
            : <><Paid size="24px" fill="#91FF4D" /><Typography color="success" fontWeight={700}>{t('paid')}</Typography></>}
        </Box>
      ),
      partner: (
        <Box display="flex" alignItems="center" gap={1}>
          <Offer />
          <Typography fontWeight={700}>{offer.partner}</Typography>
        </Box>
      ),
      date: new Date(tasks[tasks.length - 1].completionDate).toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: '2-digit',
      }),
    }));
  const earningsRows = transformDataToRows(earnings);

  return (
    <HypeTable
      name={t('offers_have_been_completed')}
      columns={earningsColumns}
      rows={earningsRows}
      cellwidth="220px"
      onLoadMore={handleLoadMore}
      isLoading={isLoading}
      hasMore={hasMore}
    />
  );
};