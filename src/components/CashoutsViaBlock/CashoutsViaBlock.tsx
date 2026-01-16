'use client';
import React, { useRef } from 'react';
import { Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import { motion, useScroll, useTransform } from 'framer-motion';
import Icon from '../Common/Icon/Icon';
import { CashoutsViaBlockProps, StyledContainer, StyledIconContainer } from './CashoutsViaBlock.styles';

const allowed = ['Visa', 'Paypal', 'Apple', 'Playmarket', 'Amazon']; // ! temporary hide rest methods while not implemented

const CashoutsViaBlock: React.FC<CashoutsViaBlockProps> = ({ icons }) => {
  const t = useTranslations();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '3%']);

  return (
    <StyledContainer ref={containerRef}>
      <Typography variant="h6" align="center" fontWeight={900}>{t('cashout_via')}</Typography>
      <motion.div style={{ x }}>
        <StyledIconContainer>
          {icons.filter(icon => allowed.includes(icon)).map((name) => (
            <Icon key={name} name={name} />
          ))}
        </StyledIconContainer>
      </motion.div>
    </StyledContainer>
  );
};

export default CashoutsViaBlock;
