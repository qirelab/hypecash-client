'use client';
import { Box, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import MyOffersSection from '@/components/MyOffersSection/MyOffersSection';
import RewardSection from '@/components/MyOffersSection/RewardSection/RewardSection';

const offers = [ //TODO: Data shoud be deleed after integration 
  { id: '67ac8d4b765412a6a830fa37', name: 'Offer 1' },
  { id: '67ac8d4b765412a6a830fa38', name: 'Offer 2' },
];

export default function MyOffersPage() {
  const t = useTranslations();
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
  useEffect(() => {
    if (offers.length > 0) {
      setSelectedOffer(offers[0].id);
    }
  }, [offers]);
  return (
    <Box component="main">
      <Typography fontSize="20px" fontWeight={900} textTransform="uppercase" paddingY="40px">
        {t('my_offers')}
      </Typography>
      <Box
        bgcolor="#4D54924D"
        borderRadius="20px 20px 0 0"
        padding="40px 0 40px 40px"
        display="flex"
        flexDirection="column"
        gap="40px"
      >
        <MyOffersSection
          width="100%"
          offers={offers}
          display="flex"
          alignItems="center"
          selectedOffer={selectedOffer}
          onSelectOffer={setSelectedOffer}
        />
        {selectedOffer && (
          <RewardSection
            padding="0 40px 0 0"
            name="name"
            image="/images/game.png"
            price={1000}
            isAndroid
            tasks={
              [
                {
                  'id': '67ac8d4b765412a6a830fa37',
                  'price': 550000,
                  'description': 'Direct Deposit',
                },
                {
                  'id': '67ac8d4b765412a6a830fa38',
                  'price': 0,
                  'description': 'Enrollment',
                },
              ]
            }
          />
        )}
      </Box>
    </Box>
  );
}