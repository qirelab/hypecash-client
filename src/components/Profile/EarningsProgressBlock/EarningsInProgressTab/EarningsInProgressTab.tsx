import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, CircularProgress, Typography, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import { AxiosResponse } from 'axios';
import { useDispatch } from 'react-redux';
import { PaginatedResponse } from '@/configs/api-contracts';
import { handleGetUserEarnings } from '@/api/user';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { AndroidLogo, AppleLogo, ArrowSquareOut, CardDisplay, Desktop, ListDisplay, Offer, Ticket } from '@/icons';
import { Link } from '@/i18n/routing';
import { openModal } from '@/store/slice/modal';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import { Row, UserOffer } from '../EarningsProgressBlock.styles';
import DetailsButton from '../DetailsButton/DetailsButton';
import EarningDetailsPopup from '../EarningDetailsPopup/EarningDetailsPopup';
import {
  EarningsInProgressTabProps,
  StyledCard,
  StyledCardContainer,
  StyledContainer,
  StyledHypeTable,
  StyledNullContainer,
} from './EarningsInProgressTab.styles';

const PAGE_SIZE = 50;

const transformDataToRows = (data: UserOffer[], isMobileView: boolean, onOpen: (offer: UserOffer) => void): Row[] =>
  data.map(({ offer }) => ({
    name: (
      <Box display="flex" alignItems="center" gap="10px">
        <Offer />
        <Typography fontWeight={700}>{offer.name}</Typography>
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
        <Offer />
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
    ...(isMobileView && {
      details: (
        <Box display="flex" justifyContent="flex-end">
          <DetailsButton size="small" onClick={() => onOpen({ id: '', status: 'in-progress', offer, tasks: [] } as UserOffer)} />
        </Box>
      ),
    }),
  }));

const EarningsInProgressTab: React.FC<EarningsInProgressTabProps> = ({ isCardView, setCardView, forceTableView }) => {
  const t = useTranslations('earnings_progress');
  const [earnings, setEarnings] = useState<UserOffer[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [isFetching, setIsFetching] = useState(false);
  const isMobile = useMediaQuery('(max-width: 1024px)');

  useEffect(() => {
    if (forceTableView) {
      setCardView(false);
    } else if (isMobile && !isCardView) {
      setCardView(true);
    }
  }, [isMobile, isCardView, setCardView, forceTableView]);

  const hasMoreRef = useRef(hasMore);
  const fetchingRef = useRef(isFetching);

  useEffect(() => {
    hasMoreRef.current = hasMore;
    fetchingRef.current = isFetching;
  }, [hasMore, isFetching]);

  const fetchData = useCallback(async () => {
    try {
      const offset = (page - 1) * PAGE_SIZE;
      const { data: { data, meta } }: AxiosResponse<PaginatedResponse<UserOffer>> = await handleGetUserEarnings(
        `status=in-progress&type=offer&offset=${offset}&limit=${PAGE_SIZE}`
      );
      if (data && meta) {
        setEarnings(prev => (page === 1 ? data : [...prev, ...data]));
        setHasMore(data.length === PAGE_SIZE && data.length + offset < meta.total);
        setPage(prev => prev + 1);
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

  useEffect(() => {
    setIsFetching(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      if (
        scrollTop + windowHeight >= fullHeight - 400 &&
        hasMoreRef.current && !fetchingRef.current
      ) {
        setIsFetching(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dispatch = useDispatch();
  const openDetails = ({ offer }: UserOffer) => {
    const {
      id, name, image,
      price, partner,
      isAndroid, isDesktop, isIos, supportUrl,
    } = offer;

    dispatch(openModal({
      content: (
        <EarningDetailsPopup
          id={id}
          name={name}
          image={image}
          reward={price}
          partner={partner}
          rewardStatus={t('in_progress')}
          date={new Date().toLocaleDateString(navigator.language, {
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
          })}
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

  const earningsInProgressRows = transformDataToRows(earnings, isMobile, openDetails);
  const renderOfferCard = (offer: UserOffer['offer']) => (
    <OfferCard
      id={offer.id}
      name={offer.name}
      image={offer.image}
      price={offer.price / 1000}
      isAndroid={offer.isAndroid}
      isDesktop={offer.isDesktop}
      isIos={offer.isIos}
      withbutton
    />
  );
  const baseColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('offer_name'), align: 'left' },
    { key: 'reward', label: t('reward'), align: isMobile ? 'center' : 'left' },
  ];

  const extraColumns: ColumnDefinition<Row>[] = isMobile
    ? [
      { key: 'details', label: '', align: 'right' },
    ]
    : [
      { key: 'device', label: t('device'), align: 'left' },
      { key: 'partner', label: t('offer_partner'), align: 'left' },
      { key: 'support', label: t('support'), align: 'right' },
    ];

  const earningsInProgressColumns: ColumnDefinition<Row>[] = [...baseColumns, ...extraColumns];

  return (
    <StyledContainer>
      <Box display="flex" justifyContent="space-between">
        {!isMobile && !forceTableView && (
          <Typography fontWeight={500} color="primary.light">
            {t('only_featured_offers')}
          </Typography>
        )}
        {!isMobile && !forceTableView && (
          <Box display="flex" gap="10px">
            <HypeButton onClick={() => setCardView(true)}>
              <CardDisplay fill={isCardView ? '#91FF4D' : '#A7B1F4'} />
            </HypeButton>
            <HypeButton onClick={() => setCardView(false)}>
              <ListDisplay fill={isCardView ? '#A7B1F4' : '#91FF4D'} />
            </HypeButton>
          </Box>
        )}
      </Box>
      {!isMobile && !isCardView || forceTableView ? (
        <StyledHypeTable
          name="earnings"
          columns={earningsInProgressColumns}
          rows={earningsInProgressRows}
          isLoading={isFetching}
        />
      ) : (
        <>
          {isMobile ? (
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <ListOffersBlock
                title={t('earnings_in_progress')}
                icon="Offer"
                hideViewAll={earnings.length === 0}
                hideViewAllOnTablet={false}
                hideNavButtons={true}
                viewAllButtonVariant="secondary"
                tooltip="earnings_in_progress_tooltip"
                href="/dashboard/profile/earnings-in-progress"
                nothingTitle={t('no_earnings_in_progress')}
                nothingSubtitile={t('complete_offers_to_see_earnings')}
                blockedTitle={t('blocked_offers')}
                blockedSubtitle={t('blocked_offers_subtitle')}
                blocked={false}
              >
                {earnings.map(({ offer }) => (
                  <Box key={offer.id} minWidth="160px" flexShrink={0}>
                    {renderOfferCard(offer)}
                  </Box>
                ))}
              </ListOffersBlock>
            </Box>
          ) : earnings.length > 0 ? (
            <StyledCardContainer>
              {earnings.map(({ offer }) => (
                <StyledCard key={offer.id}>
                  {renderOfferCard(offer)}
                </StyledCard>
              ))}
              {isFetching && (
                <Box width="100%" display="flex" justifyContent="center">
                  <CircularProgress />
                </Box>
              )}
            </StyledCardContainer>
          ) : (
            <StyledNullContainer>
              <Typography variant="h6" color="text.secondary" textAlign="center" fontWeight={700}>
                {t('no_earnings_in_progress')}
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center" fontWeight={500}>
                {t('complete_offers_to_see_earnings')}
              </Typography>
            </StyledNullContainer>
          )}
        </>
      )}
    </StyledContainer>
  );
};

export default EarningsInProgressTab;