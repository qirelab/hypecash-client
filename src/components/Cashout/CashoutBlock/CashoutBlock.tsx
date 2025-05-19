'use client';
import React, { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { Box, CircularProgress, Typography } from '@mui/material';
import CashoutCard from '@/components/Cashout/CashoutCard/CashoutCard';
import { openModal } from '@/store/slice/modal';
import CashoutPopup from '@/components/CashoutPopup/CashoutPopup';
import { useAuthStore } from '@/hooks/use-auth-store';
import { handleGetUserStats } from '@/api/user';
import { CashoutBlockProps } from './CashoutBlock.styles';

const CashoutBlock: React.FC<CashoutBlockProps> = ({
  title, cashouts,
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  const { user } = useAuthStore();
  const [currentAmount, setCurrentAmount] = useState<number | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const responseStats = await handleGetUserStats();
        const { earning } = responseStats.data.earnings;
        if (isMounted) setCurrentAmount(earning);
      } catch (error) {
        console.error(error);
      }
    };

    if (user) fetchData();

    return () => {
      isMounted = false;
    };
  }, [user]);

  return (
    <Box display="flex" flexDirection="column" gap="20px">
      <Typography fontSize={29} fontWeight={700}>
        {t(title)}
      </Typography>
      {!currentAmount ? (
        <Box display="flex" alignItems="center" justifyContent="center" height="33vh">
          <CircularProgress />
        </Box>
      ) : (
        <Box display="flex" flexWrap="wrap" gap="20px">
          {cashouts.map(({ name, image, minAmount, withdrawalFee, backgroundImageMethod, note, cards }) => (
            <CashoutCard
              key={name}
              name={name}
              image={image}
              currentAmount={currentAmount}
              minAmount={minAmount}
              onClick={() =>
                dispatch(
                  openModal({
                    id: 'cashout-popup',
                    content: (
                      <CashoutPopup
                        imageMethod={image}
                        withdrawalFee={withdrawalFee}
                        backgroundImageMethod={backgroundImageMethod}
                        note={note}
                        cards={cards}
                        title={name}
                      />
                    ),
                  })
                )
              }
            />
          ))}
        </Box>
      )}
    </Box>
  );
};

export default CashoutBlock;