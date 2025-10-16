import { AxiosResponse } from 'axios';
import { JSX, useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { Offer } from '@/icons';
import { PaginatedResponse } from '@/configs/api-contracts';
import { openModal } from '@/store/slice/modal';
import { handleGetUserEarnings } from '@/api/user';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useUtils } from '@/utils/utils';
import Icon from '@/components/Common/Icon/Icon';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import { UserOffer, UserTask } from '../../EarningsProgressSection.styles';
import DetailsButton from '../../DetailsButton/DetailsButton';
import { Row } from '../EarningsTab.styles';
import EarningDetailsPopup from '../../EarningDetailsPopup/EarningDetailsPopup';


export function useOfferEarningsTabLogic() {
  const PAGE_SIZE = 10;
  const t = useTranslations();
  const dispatch = useDispatch();
  const { isTablet } = useBreakpoint();
  const [earnings, setEarnings] = useState<UserOffer[]>([]);
  const tabletAreaRef = useRef(null);
  const { mapStatusToStatusTable } = useUtils();
  const { isFetching, setIsFetching, setHasMore, page, nextPage } = useInfiniteScroll({
    triggerAreaRef: tabletAreaRef,
  });

  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('offer_name'), align: 'left' },
    {
      key: 'reward',
      label: t('reward'),
      align: isTablet ? 'center' : 'left',
    },
  ];
  const extraColumnsDesktop: ColumnDefinition<Row>[] = [
    { key: 'status', label: t('reward_status'), align: 'left' },
    { key: 'partner', label: t('offer_partner'), align: 'left' },
    { key: 'date', label: t('date'), align: 'right' },
  ];
  const extraColumnsTablet: ColumnDefinition<Row>[] = [
    { key: 'details', label: '', align: 'right' },
  ];

  const extraColumns: ColumnDefinition<Row>[] = isTablet
    ? extraColumnsTablet
    : extraColumnsDesktop;

  const offerEarningsColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
    ...extraColumns,
  ];

  const fetchData = useCallback(async () => {
    try {
      const offset = (page - 1) * PAGE_SIZE;
      const { data: { data, meta } }: AxiosResponse<PaginatedResponse<UserOffer>> = await handleGetUserEarnings(
        `type=offer&offset=${offset}&limit=${PAGE_SIZE}`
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

  const handleOpenDetails = ({ offer: offerData }: UserOffer, { status, price, completionDate }: UserTask) => {
    const rawStatus = (status || '').toLowerCase();
    const { id, name, image, partner } = offerData;
    const {name: rewardStatusName, colorText} = mapStatusToStatusTable(rawStatus);

    dispatch(openModal({
      content: (
        <EarningDetailsPopup
          id={id}
          name={name}
          image={image}
          reward={price}
          partner={partner}
          rewardStatus={t(rewardStatusName || t('earnings_progress.pending'))}
          rewardStatusColor={colorText || '#91FF4D'}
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

  const getTaskStatusLabel = (task: UserTask): JSX.Element => {
    const { icon, colorText, name } = mapStatusToStatusTable(task.status);

    return (
      <Box display="flex" alignItems="center" gap="10px">
        <Icon name={icon ?? 'Pending'} size="24px" />
        <Typography color={colorText ?? '#EFC045'} fontWeight={700}>{t(name ?? 'pending')}</Typography>
      </Box>
    );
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
            <Typography fontWeight={700} title={offer.name}>{offer.name}</Typography>
          </Box>
        ),
        reward: `$${(task.price / 1000).toFixed(2)}`,
        details: (
          <Box display="flex" justifyContent="flex-end">
            <DetailsButton size="small"
              onClick={() => handleOpenDetails({ offer, status: userOfferStatus, id: '', tasks }, task)} />
          </Box>
        ),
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