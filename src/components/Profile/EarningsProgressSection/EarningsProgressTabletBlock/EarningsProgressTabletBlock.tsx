import { AxiosResponse } from 'axios';
import { useTranslations } from 'next-intl';
import React, { useEffect, useState } from 'react';
import { Box, BoxProps, Typography } from '@mui/material';
import { ArrowRight } from '@/icons';
import { handleGetUserEarnings } from '@/api/user';
import ListOffersBlock from '@/components/ListOffersBlock/ListOffersBlock';
import OfferCard from '@/components/Offers/OfferCard/OfferCard';
import { PaginatedResponse } from '@/configs/api-contracts';
import { UserOffer } from '../EarningsProgressSection.styles';
import { StyledLink, StyledLinkContainer } from './EarningsProgressTabletBlock.styles';

const EarningsProgressTabletBlock: React.FC<BoxProps> = ({ ...props }) => {
  const [offers, setOffers] = useState<UserOffer[]>([]);
  const t = useTranslations();
  const links = [
    { label: 'earnings_progress.earnings', href: '/dashboard/profile/earnings' },
    { label: 'earnings_progress.withdrawals', href: '/dashboard/profile/withdrawals' },
    { label: 'earnings_progress.surveys_in_progress', href: '/dashboard/profile/surveys-in-progress' },
  ];

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const { data: { data } }: AxiosResponse<PaginatedResponse<UserOffer>> = await handleGetUserEarnings(
        `status=in-progress&type=offer&offset=0&limit=10`
      );
      if (!isMounted) return;
      if (data) {
        setOffers(data);
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Box width="100%" display="flex" flexDirection="column" overflow="visible" {...props}>
      <ListOffersBlock
        title={'earnings_progress.earnings_in_progress'}
        icon="Offer"
        hideViewAllOnTablet={false}
        hideNavButtons={true}
        viewAllButtonVariant="secondary"
        tooltip="earnings_progress.earnings_in_progress_tooltip"
        href="/dashboard/profile/earnings-in-progress"
        nothingTitle={'earnings_progress.no_earnings_in_progress'}
        nothingSubtitile={'earnings_progress.complete_offers_to_see_earnings'}
        blocked={false}
      >
        {offers.map(({ offer: { id, name, image, price, isAndroid, isDesktop, isIos } }, index) => (
          <OfferCard
            key={index}
            id={id}
            name={name}
            image={image}
            price={price / 1000}
            isAndroid={isAndroid}
            isDesktop={isDesktop}
            isIos={isIos}
            withbutton
            minWidth="144px"
          />
        ))}
      </ListOffersBlock>
      <StyledLinkContainer>
        {links.map(({ label, href }, index) => (
          <StyledLink key={index} href={href} scroll={true}>
            <Typography fontSize="20px" fontWeight={700} color="#FFF">
              {t(label)}
            </Typography>
            <ArrowRight fill="#91FF4D" size="20px" />
          </StyledLink>
        ))
        }
      </StyledLinkContainer>
    </Box>
  );
};

export default EarningsProgressTabletBlock;
