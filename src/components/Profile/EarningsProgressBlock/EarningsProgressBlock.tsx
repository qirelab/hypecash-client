import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import HypeTable from '@/components/Common/HypeTable/HypeTable';
import { ColumnDefinition } from '@/components/Common/HypeTable/HypeTable.styles';
import HypeTabs from '@/components/Common/HypeTabs/HypeTabs';
import { StyledTabPanel } from '@/components/Common/HypeTabs/HypeTabs.styles';
import { AndroidLogo, AppleLogo, ArrowSquareOut, CardDisplay, Desktop, ListDisplay, Offer, Ticket } from '@/icons';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import HypeButton from '@/components/Common/HypeButton/HypeButton';
import { Link } from '@/i18n/routing';
import { DataItem, EarningsProgressBlockProps, Row } from './EarningsProgressBlock.styles';

const transformDataToRows = (data: DataItem[]): Row[] =>
  data.filter(({ status }) => status == 'inProgress')
    .map(({ name, price, isAndroid, isIos, isDesktop, partner, type }) => ({
      name: (
        <Box display="flex" alignItems="center" gap={1}>
          <Offer />
          <Typography fontWeight={700}>{name}</Typography>
        </Box>
      ),
      reward: `$${(price / 1000).toFixed(2)}`,
      device: (
        <Box display="flex" alignItems="center" gap={1}>
          {isAndroid &&
            <>
              <AndroidLogo size="20px" fill="white" />
              <Typography fontWeight={700}>Android</Typography>
            </>
          }
          {isIos &&
            <>
              <AppleLogo size="20px" fill="white" />
              <Typography fontWeight={700}>iOS</Typography>
            </>
          }
          {isDesktop &&
            <>
              <Desktop size="20px" fill="white" />
              <Typography fontWeight={700}>Desktop</Typography>
            </>
          }
        </Box>
      ),
      partner: (
        <Box display="flex" alignItems="center" gap={1}>
          <Offer />
          <Typography fontWeight={700}>{partner}</Typography>
        </Box>
      ),
      support: (
        <Box display="flex" alignItems="center" gap={1} justifyContent="flex-end">
          {type === 'offer' ? (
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
    }));

const EarningsProgressBlock: React.FC<EarningsProgressBlockProps> = ({ data }) => {
  const t = useTranslations('earnings_progress');
  const earningsInProgressRows = useMemo(() => transformDataToRows(data), [data]);
  const [isCardView, setCardView] = useState<boolean>(false);
  const earningsInProgressColumns: ColumnDefinition<Row>[] = [
    { key: 'name', label: t('offer_name'), align: 'left' },
    { key: 'reward', label: t('reward'), align: 'left' },
    { key: 'device', label: t('device'), align: 'left' },
    { key: 'partner', label: t('offer_partner'), align: 'left' },
    { key: 'support', label: t('support'), align: 'right' },
  ];
  return (
    <Box>
      <HypeTabs
        tabs={[
          { label: t('earnings_in_progress'), value: '1' },
          { label: t('earnings'), value: '2' },
          { label: t('withdrawals'), value: '3' },
          { label: t('surveys_in_progress'), value: '4' },
        ]}
      >
        <StyledTabPanel value="1">
          <Box display="flex" flexDirection="column" gap="40px">
            <Box display="flex" justifyContent="space-between">
              <Typography fontWeight={500} color="primary.light">
                {t('only_featured_offers')}
              </Typography>
              <Box display="flex" gap="10px">
                <HypeButton onClick={() => setCardView(true)}>
                  <CardDisplay fill={isCardView ? '#91FF4D' : '#A7B1F4'} />
                </HypeButton>
                <HypeButton onClick={() => setCardView(false)}>
                  <ListDisplay fill={isCardView ? '#A7B1F4' : '#91FF4D'} />
                </HypeButton>
              </Box>
            </Box>
            {!isCardView ? (
              <HypeTable
                name="earnings"
                columns={earningsInProgressColumns}
                rows={earningsInProgressRows}
                cellwidth="220px"
              />
            ) : (
              <Box display="flex" flexWrap="wrap" gap="20px">
                {data.map(({ id, name, image, price, isAndroid, isDesktop, isIos }) => (
                  <Box width="160px" key={id}>
                    <OfferCard
                      id={id}
                      name={name}
                      image={image}
                      price={price / 1000}
                      isAndroid={isAndroid}
                      isDesktop={isDesktop}
                      isIos={isIos}
                      withButton
                    />
                  </Box>
                ))}
              </Box>
            )}
          </Box>
        </StyledTabPanel>
        <StyledTabPanel value="2"></StyledTabPanel>
        <StyledTabPanel value="3"></StyledTabPanel>
        <StyledTabPanel value="4"></StyledTabPanel>
      </HypeTabs>
    </Box>
  );
};

export default EarningsProgressBlock;
