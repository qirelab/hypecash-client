import React, { useRef } from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Apple, Bitcoin, Ethereum, Litecoin,
  Netflix, Paypal, Playmarket, Playstation, Spotify, Strake, Visa, Xbox,
} from '@/icons';
import { StyledContainer, StyledIconContainer } from './CashoutsViaBlock.styles';

const CashoutsViaBlock: React.FC = () => {
  const t = useTranslations();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  return (
    <StyledContainer ref={containerRef}>
      <Typography variant="h6" align="center" fontWeight={900}>{t('cashout_via')}</Typography>
      <motion.div style={{ x }}>
        <StyledIconContainer>
          <Litecoin />
          <Playstation />
          <Bitcoin />
          <Strake />
          <Ethereum />
          <Apple />
          <Xbox />
          <Visa />
          <Spotify />
          <Paypal />
          <Netflix />
          <Playmarket />
        </StyledIconContainer>
      </motion.div>
    </StyledContainer>
  );
};

export default CashoutsViaBlock;
