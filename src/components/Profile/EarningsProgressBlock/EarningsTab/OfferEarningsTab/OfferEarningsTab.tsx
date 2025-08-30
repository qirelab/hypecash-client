'use client';

import React, { JSX, useCallback, useEffect, useState } from 'react';
import { Box, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AxiosResponse } from 'axios';
import { useDispatch } from 'react-redux';
import { PaginatedResponse } from '@/configs/api-contracts';
import { handleGetUserEarnings } from '@/api/user';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { Offer } from '@/icons';
import { useUtils } from '@/utils/utils';
import Icon from '@/components/Common/Icon/Icon';
import { openModal } from '@/store/slice/modal';
import EarningDetailsPopup from '@/components/Profile/EarningsProgressBlock/EarningDetailsPopup/EarningDetailsPopup';
import { Row } from '../EarningsTab.styles';
import { UserOffer, UserTask } from '../../EarningsProgressBlock.styles';
import DetailsButton from '../../DetailsButton/DetailsButton';
import { StyledHypeTable } from './OfferEarningsTab.styles';

const PAGE_SIZE = 50;

export const OfferEarningsTab: React.FC = () => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const [earnings, setEarnings] = useState<UserOffer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const { mapStatusToStatusTable } = useUtils();

  const fetchData = useCallback(async () => {
    try {
      const offset = (page - 1) * PAGE_SIZE;
      const { data: { data, meta } }: AxiosResponse<PaginatedResponse<UserOffer>> = await handleGetUserEarnings(
        `type=offer&offset=${offset}&limit=${PAGE_SIZE}`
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

  const isMobile = useMediaQuery('(max-width: 1024px)');

  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('offer_name'), align: 'left' },
    {
      key: 'reward',
      label: t('reward'),
      align: isMobile ? 'center' : 'left',
    },
  ];

  const extraColumns: ColumnDefinition<Row>[] = isMobile
    ? [
      { key: 'details', label: '', align: 'right' },
    ]
    : [
      { key: 'status', label: t('reward_status'), align: 'left' },
      { key: 'partner', label: t('offer_partner'), align: 'left' },
      { key: 'date', label: t('date'), align: 'right' },
    ];

  const earningsColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
    ...extraColumns,
  ];
  const getTaskStatusLabel = (task: UserTask): JSX.Element => {
    const { icon, colorText, name } = mapStatusToStatusTable(task.status);

    return (
      <Box display="flex" alignItems="center" gap="10px">
        <Icon name={icon ?? 'Pending'} size="24px" />
        <Typography color={colorText ?? '#EFC045'} fontWeight={700}>{t(name ?? 'pending')}</Typography>
      </Box>
    );
  };

  const handleOpenDetails = ({ offer: offerData }: UserOffer, { status, price, completionDate }: UserTask) => {
    const rawStatus = (status || '').toLowerCase();

    const normalizedStatus =
      rawStatus === 'paid'
        ? 'completed'
        : rawStatus === 'pending'
          ? 'in-progress'
          : rawStatus;

    const { id, name, image, partner } = offerData;

    dispatch(openModal({
      content: (
        <EarningDetailsPopup
          id={id}
          name={name}
          image={image}
          reward={price}
          partner={partner}
          rewardStatus={t(mapStatusToStatusTable(normalizedStatus).name || t('earnings_progress.pending'))}
          date={new Date(completionDate).toLocaleDateString(navigator.language, {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
          })}
          showStatus
          showSupport={false}
          showCTA
        />
      ),
      id: 'earning-details',
      fullScreenOnMobile: false,
      withoutBackButton: true,
    }));
  };


  const transformDataToRows = (data: UserOffer[]): Row[] =>
    data.flatMap(({ offer, tasks, status: userOfferStatus }) =>
      tasks.filter(task =>
        task.status !== 'not-started' && task.status !== 'expired' &&
        (task.status !== 'pending' || userOfferStatus !== 'expired')
      ).map(task => ({
        name: (
          <Box display="flex" alignItems="center" gap={1}>
            <Offer />
            <Typography fontWeight={700}>{offer.name}</Typography>
          </Box>
        ),
        reward: `$${(task.price / 1000).toFixed(2)}`,
        ...(isMobile
          ? {
            details: (
              <Box display="flex" justifyContent="flex-end">
                <DetailsButton size="small"
                  onClick={() => handleOpenDetails({ offer, status: userOfferStatus, id: '', tasks }, task)} />
              </Box>
            ),
          }
          : {}),
        status: getTaskStatusLabel(task),
        partner: (
          <Box display="flex" alignItems="center" gap={1}>
            <Offer />
            <Typography fontWeight={700}>{offer.partner}</Typography>
          </Box>
        ),
        date: new Date(task.completionDate).toLocaleDateString('ru-RU', {
          day: '2-digit',
          month: '2-digit',
          year: '2-digit',
        }),
      }))
    );

  const earningsRows = transformDataToRows(earnings);

  return (
    <>
      <StyledHypeTable
        name={t('offers_have_been_completed')}
        columns={earningsColumns}
        rows={earningsRows}
        onLoadMore={handleLoadMore}
        isLoading={isLoading}
        hasMore={hasMore}
      />
    </>
  );
};