import { useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AxiosResponse } from 'axios';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import { Link } from '@/i18n/routing';
import { AndroidLogo, AppleLogo, ArrowSquareOut, Desktop, Offer as OfferIcon, Ticket } from '@/icons';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { useInfiniteScroll } from '@/hooks/use-infinite-scroll';
import { PaginatedResponse } from '@/configs/api-contracts';
import { handleGetUserEarnings } from '@/api/user';
import { openModal } from '@/store/slice/modal';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import { Row, UserOffer } from '../EarningsProgressSection.styles';
import DetailsButton from '../DetailsButton/DetailsButton';
import EarningDetailsPopup from '../EarningDetailsPopup/EarningDetailsPopup';

const transformDataToRows = (
  data: UserOffer[],
  openDetails: (userOffer: UserOffer) => void
): Row[] =>
  data.map((userOffer) => {
    const { offer } = userOffer;

    return {
      name: (
        <Box display="flex" alignItems="center" gap="10px">
          <OfferIcon />
          <Typography fontWeight={700} title={offer.name}>{offer.name}</Typography>
        </Box>
      ),
      reward: `$${(offer.price / 1000).toFixed(2)}`,
      device: (
        <Box display="flex" alignItems="center" gap="10px">
          {[
            { show: offer.isAndroid, icon: <AndroidLogo size="20px" fill="white" />, label: 'Android' },
            { show: offer.isIos, icon: <AppleLogo size="20px" fill="white" />, label: 'iOS' },
            { show: offer.isDesktop, icon: <Desktop size="20px" fill="white" />, label: 'Desktop' },
          ].map(
            (device, i) =>
              device.show && (
                <Box key={i} display="flex" alignItems="center" gap={0.5}>
                  {device.icon}
                  <Typography fontWeight={700}>{device.label}</Typography>
                </Box>
              )
          )}
        </Box>
      ),
      partner: (
        <Box display="flex" alignItems="center" gap="10px">
          <OfferIcon />
          <Typography fontWeight={700}>{offer.partner}</Typography>
        </Box>
      ),
      support: (
        <Box display="flex" alignItems="center" gap="10px" justifyContent="flex-end">
          {offer.type === 'offer' ? (
            <Link href="">
              <ArrowSquareOut fill="#91FF4D" />
            </Link>
          ) : (
            <Link href="">
              <Ticket fill="#91FF4D" />
            </Link>
          )}
        </Box>
      ),
      details: (
        <Box display="flex" justifyContent="flex-end">
          <DetailsButton size="small" onClick={() => openDetails(userOffer)} />
        </Box>
      ),
    };
  });


export function useEarningsInProgressTabLogic() {
  const PAGE_SIZE = 10;
  const t = useTranslations();
  const dispatch = useDispatch();
  const { isTablet } = useBreakpoint();
  const [earnings, setEarnings] = useState<UserOffer[]>([]);
  const tabletAreaRef = useRef(null);
  const { isFetching, setIsFetching, setHasMore, page, nextPage } = useInfiniteScroll({
    triggerAreaRef: tabletAreaRef,
  });

  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('earnings_progress.offer_name'), align: 'left' },
    { key: 'reward', label: t('earnings_progress.reward'), align: 'left' },
  ];
  const extraColumnsDesktop: ColumnDefinition<Row>[] = [
    { key: 'device', label: t('earnings_progress.device'), align: 'left' },
    { key: 'partner', label: t('earnings_progress.offer_partner'), align: 'left' },
    { key: 'support', label: t('earnings_progress.support'), align: 'right' },
  ];
  const extraColumnsTablet: ColumnDefinition<Row>[] = [
    { key: 'details', label: '', align: 'right' },
  ];

  const extraColumns: ColumnDefinition<Row>[] = isTablet
    ? extraColumnsTablet
    : extraColumnsDesktop;

  const earningsInProgressColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
    ...extraColumns,
  ];

  const openDetails = (userOffer: UserOffer): void => {
    const { id, name, image, price, partner, isAndroid, isDesktop, isIos, supportUrl } = userOffer.offer;

    dispatch(openModal({
      content: (
        <EarningDetailsPopup
          id={id}
          name={name}
          image={image}
          reward={price}
          partner={partner}
          isAndroid={isAndroid}
          isDesktop={isDesktop}
          isIos={isIos}
          supportUrl={supportUrl}
          showStatus={false}
          showSupport
          showCTA
        />
      ),
      id: 'earning-details',
      fullScreenOnMobile: false,
      withoutBackButton: true,
    }));
  };

  const fetchData = useCallback(async () => {
    try {
      const offset = (page - 1) * PAGE_SIZE;
      const { data: { data, meta } }: AxiosResponse<PaginatedResponse<UserOffer>> = await handleGetUserEarnings(
        `status=in-progress&type=offer&offset=${offset}&limit=${PAGE_SIZE}`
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

  useEffect(() => {
    if (isFetching) {
      fetchData();
    }
  }, [isFetching]);

  const earningsInProgressRows = transformDataToRows(earnings, openDetails);

  return {
    earningsInProgressColumns,
    earningsInProgressRows,
    earnings,
    isFetching,
    tabletAreaRef,
  };
}