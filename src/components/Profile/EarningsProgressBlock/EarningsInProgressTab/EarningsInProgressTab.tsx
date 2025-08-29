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
import { EarningsInProgressTabProps, StyledCard, StyledCardContainer, StyledHypeTable } from './EarningsInProgressTab.styles';

const PAGE_SIZE = 50;

const transformDataToRows = (data: UserOffer[], isMobileView: boolean, onOpen: (offer: UserOffer) => void): Row[] =>
  data.map(({ offer }) => ({
    name: (
      <Box display="flex" alignItems="center" gap={1}>
        <Offer />
        <Typography fontWeight={700}>{offer.name}</Typography>
      </Box>
    ),
    reward: `$${(offer.price / 1000).toFixed(2)}`,
    device: (
      <Box display="flex" alignItems="center" gap={1}>
        {offer.isAndroid && (
          <>
            <AndroidLogo size="20px" fill="white" />
            <Typography fontWeight={700}>Android</Typography>
          </>
        )}
        {offer.isIos && (
          <>
            <AppleLogo size="20px" fill="white" />
            <Typography fontWeight={700}>iOS</Typography>
          </>
        )}
        {offer.isDesktop && (
          <>
            <Desktop size="20px" fill="white" />
            <Typography fontWeight={700}>Desktop</Typography>
          </>
        )}
      </Box>
    ),
    partner: (
      <Box display="flex" alignItems="center" gap={1}>
        <Offer />
        <Typography fontWeight={700}>{offer.partner}</Typography>
      </Box>
    ),
    support: (
      <Box display="flex" alignItems="center" gap={1} justifyContent="flex-end">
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

const EarningsInProgressTab: React.FC<EarningsInProgressTabProps> = ({ isCardView, setCardView }) => {
  const t = useTranslations('earnings_progress');
  const [earnings, setEarnings] = useState<UserOffer[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const [isFetching, setIsFetching] = useState(false);
  const isMobile = useMediaQuery('(max-width: 1024px)');

  useEffect(() => {
    if (isMobile && !isCardView) {
      setCardView(true);
    }
  }, [isMobile, isCardView, setCardView]);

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
      { key: 'device', label: t('device'), align: 'left' },
      { key: 'partner', label: t('offer_partner'), align: 'left' },
      { key: 'support', label: t('support'), align: 'right' },
    ];

  const earningsInProgressColumns: ColumnDefinition<Row>[] = [
    ...baseColumns,
    ...extraColumns,
  ];
  return (
    <Box display="flex" flexDirection="column" gap="40px">
      <Box display="flex" justifyContent="space-between">
        {!isMobile && (
          <Typography fontWeight={500} color="primary.light">
            {t('only_featured_offers')}
          </Typography>
        )}
        {!isMobile && (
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
      {!isCardView ? (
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
                tooltip="earnings_in_progress_tooltip" // Must add tooltip text
                href="/" // The link will be added in task H552: Vertical tabs
                nothingTitle={t('no_earnings_in_progress')}
                nothingSubtitile={t('complete_offers_to_see_earnings')}
                blockedTitle={t('blocked_offers')}
                blockedSubtitle={t('blocked_offers_subtitle')}
                blocked={false}
              >
                {earnings.map(({ offer }) => (
                  <Box key={offer.id} minWidth="160px" flexShrink={0}>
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
                  </Box>
                ))}
              </ListOffersBlock>
            </Box>
          ) : earnings.length > 0 ? (
            <StyledCardContainer>
              {earnings.map(({ offer }) => (
                <StyledCard key={offer.id}>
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
                </StyledCard>
              ))}
              {isFetching && (
                <Box width="100%" display="flex" justifyContent="center">
                  <CircularProgress />
                </Box>
              )}
            </StyledCardContainer>
          ) : (
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              py="15px"
              gap="10px"
            >
              <Typography variant="h6" color="text.secondary" textAlign="center" fontWeight={700}>
                {t('no_earnings_in_progress')}
              </Typography>
              <Typography variant="body2" color="text.secondary" textAlign="center" fontWeight={500}>
                {t('complete_offers_to_see_earnings')}
              </Typography>
            </Box>
          )}
        </>
      )}
    </Box>
  );
};

export default EarningsInProgressTab;