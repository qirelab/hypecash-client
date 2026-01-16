import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { AxiosResponse } from 'axios';
import { handleProfileRewards } from '@/api/rewards';
import { openModal } from '@/store/slice/modal';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import Icon from '@/components/Common/Icon/Icon';
import { PaginatedResponse } from '@/configs/api-contracts';
import DetailsButton from '@/components/Profile/EarningsProgressSection/DetailsButton/DetailsButton';
import { Prize } from '@/icons';
import EarningDetailsPopup from '../../EarningDetailsPopup/EarningDetailsPopup';
import { UserReward } from '../../EarningsProgressSection.styles';
import { Row } from '../EarningsTab.styles';

export function useReardsEarningsTabLogic() {
  const PAGE_SIZE = 10;
  const t = useTranslations();
  const dispatch = useDispatch();
  const { isTablet } = useBreakpoint();
  const [earnings, setEarnings] = useState<UserReward[]>([]);
  const tabletAreaRef = useRef(null);
  const { isFetching, setIsFetching, setHasMore, page, nextPage } = useInfiniteScroll({
    triggerAreaRef: tabletAreaRef,
  });

  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('reward_name'), align: 'left' },
    {
      key: 'reward',
      label: t('reward'),
      align: isTablet ? 'center' : 'left',
      width: '128px',
    },
  ];
  const extraColumnsDesktop: ColumnDefinition<Row>[] = [
    { key: 'status', label: t('reward_status'), align: 'left', width: '128px' },
    { key: 'from', label: t('reward_from'), align: 'left', width: '128px' },
    { key: 'date', label: t('date'), align: 'right', width: '98px' },
  ];
  const extraColumnsTablet: ColumnDefinition<Row>[] = [
    { key: 'details', label: '', align: 'right' },
  ];

  const extraColumns: ColumnDefinition<Row>[] = isTablet
    ? extraColumnsTablet
    : extraColumnsDesktop;

  const rewardEarningsColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
    ...extraColumns,
  ];

  const fetchData = useCallback(async () => {
    try {
      const offset = (page - 1) * PAGE_SIZE;
      const { data: { data, meta } }: AxiosResponse<PaginatedResponse<UserReward>> = await handleProfileRewards(
        offset, PAGE_SIZE
      );
      if (data && meta) {
        setEarnings(prev => (page === 1 ? data : [...prev, ...data]));
        setHasMore(data.length === PAGE_SIZE && data.length + offset < meta.total);
        nextPage();
      }
    } finally {
      setIsFetching(false);
    }
  }, [page]);

  const handleOpenDetails = (reward: Pick<UserReward, 'amount' | 'createdAt' | 'reasonCustom' | 'id'>) => {
    const { id, amount, createdAt, reasonCustom } = reward;
    dispatch(openModal({
      content: (
        <EarningDetailsPopup
          id={id}
          name={<Typography display="flex" gap="10px" fontWeight={700} alignItems="center"><Prize />{reasonCustom}</Typography>}
          rewardRaw={(Number(amount) / 1000).toFixed(2)}
          from="Hypecash"
          rewardStatus={t('paid')}
          rewardStatusColor="#91FF4D"
          date={new Date(createdAt).toLocaleDateString(navigator.language, {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
          })}
          showStatus
          showSupport={false}

        />
      ),
      id: 'earning-details',
      fullScreenOnMobile: false,
      withoutBackButton: true,
    }));
  };

  const transformDataToRows = (data: UserReward[]): Row[] =>
    data.flatMap(({ createdAt, amount, reasonCustom, id }) =>
      ({
        name: (
          <Typography
            display="flex"
            gap="10px"
            fontWeight={700}
            alignItems="center"
            whiteSpace="nowrap"
            overflow="hidden"
            textOverflow="ellipsis"
          >
            <Prize />
            {reasonCustom}
          </Typography>
        ),
        reward: `$${(Number(amount) / 1000).toFixed(2)}`,
        details: (
          <Box display="flex" justifyContent="flex-end">
            <DetailsButton size="small"
              onClick={() => handleOpenDetails({ createdAt, amount, reasonCustom, id })}
            />
          </Box>
        ),
        status: (
          <Box display="flex" alignItems="center" gap="10px">
            <Icon name="Completed" size={24} />
            <Typography color="#91FF4D" fontWeight={700}>{t('paid')}</Typography>
          </Box>
        ),
        from: 'Hypecash',
        date: new Date(createdAt).toLocaleDateString(navigator.language, {
          day: '2-digit',
          month: '2-digit',
          year: '2-digit',
        }),
      })
    );

  const rewardEarningsRows = transformDataToRows(earnings);

  useEffect(() => {
    if (isFetching) {
      fetchData();
    }
  }, [isFetching]);

  return {
    rewardEarningsColumns,
    rewardEarningsRows: rewardEarningsRows,
    earnings,
    isFetching,
    tabletAreaRef,
  };
}
