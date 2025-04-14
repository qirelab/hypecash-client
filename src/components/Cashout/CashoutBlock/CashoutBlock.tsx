'use client';
import React from 'react';
import { useTranslations } from 'next-intl';
import { useDispatch } from 'react-redux';
import { Box, Typography } from '@mui/material';
import CashoutCard from '@/components/Cashout/CashoutCard/CashoutCard';
import { openModal } from '@/store/slice/modal';
import CashoutPopup from '@/components/CashoutPopup/CashoutPopup';
import { CashoutBlockProps } from './CashoutBlock.styles';

const CashoutBlock: React.FC<CashoutBlockProps> = ({
  title, cashouts,
}) => {
  const t = useTranslations();
  const dispatch = useDispatch();
  return (
    <Box display="flex" flexDirection="column" gap="20px">
      <Typography fontSize={29} fontWeight={700}>{t(title)}</Typography>
      <Box display="flex" flexWrap="wrap" gap="20px">
        {cashouts.map(({ name, image, minAmount, withdrawalFee, backgroundImageMethod, note, cards }) => (
          <CashoutCard
            key={name}
            name={name}
            image={image}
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
    </Box>
  );
};

export default CashoutBlock;