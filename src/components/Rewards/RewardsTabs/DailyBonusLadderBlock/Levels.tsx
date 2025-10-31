import React from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { Link } from '@/i18n/routing';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { CubeTwo, MoneyWavy } from '@/icons';
import {
  StyledClaimButton,
  StyledDoubleButton,
  StyledLevel,
  StyledLevelsList,
  StyledLine,
  StyledLinearProgress,
  StyledTitle,
} from './Levels.styled';

const getColor = (lvl: number) => {
  switch (lvl) {
    case 10:
      return { text: '#070C16', bg: '#EFC045', border: '#EFC045' };
    case 9:
      return { text: '#A7B1F4', bg: '#A7B1F433', border: '#A7B1F4' };
    case 8:
      return { text: '#FF9123', bg: '#FF912333', border: '#FF9123' };
    case 0:
      return { text: '#91FF4D', bg: '#91FF4D33', border: '#91FF4D' };
    default:
      return { text: '#FFFFFF', bg: '#1F2350CC', border: '#4E548A' };
  }
};

const LEVELS = [
  { lvl: 10, value: '$100.00' },
  { lvl: 9, value: '$50.00' },
  { lvl: 8, value: '$25.00' },
  { lvl: 7, value: '$5.00' },
  { lvl: 6, value: '$1.00' },
  { lvl: 5, value: '$0.50' },
  { lvl: 4, value: '$0.25' },
  { lvl: 3, value: '$0.12' },
  { lvl: 2, value: '$0.09' },
  { lvl: 1, value: '$0.06' },
  { lvl: 0, value: '$0.03' },
];

const LvlBlockEl = (lvl: number, value: string, idx: number) => {
  const { bg, text, border } = getColor(lvl);

  return (
    <StyledLevel index={idx} bg={bg} color={text} border={border}>
      <Typography fontWeight={700}>Lvl {lvl}</Typography>
      <Typography fontWeight={700}>{value}</Typography>
    </StyledLevel>
  );
};

const Levels: React.FC = () => {
  const { isDesktop } = useBreakpoint();
  const t = useTranslations();
  const progress = 50;

  return (
    <>
      <StyledTitle>
        <Typography fontWeight={700} color="#A7B1F4">{t('claim_daily_reward')}</Typography>
        <Link href="#">{t('watch_tutorial')}</Link>
      </StyledTitle>
      <StyledLevelsList>
        {LEVELS.map(({ lvl, value }, idx) => (
          <React.Fragment key={value}>
            {LvlBlockEl(lvl, value, idx)}
          </React.Fragment>
        ))}
      </StyledLevelsList>
      <StyledDoubleButton
        texttransform="uppercase"
        variant="contained"
        borderradius="8px"
      >
        {isDesktop && <CubeTwo />} {t('double_or_zero')}
      </StyledDoubleButton>
      <StyledClaimButton
        texttransform="uppercase"
        variant="contained"
        color="success"
        borderradius="8px"
      >
        {isDesktop && <MoneyWavy size={20} />} {t('claim')} $0.03
      </StyledClaimButton>

      <StyledLine />

      <Box
        display="flex"
        flexDirection="column"
        width="100%"
        gap="10px"
        mt="20px"
      >
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          width="100%"
        >
          <Typography fontWeight={500} fontSize="14px" color="#A7B1F4">
            Level 0
          </Typography>
          <Typography fontWeight={500} fontSize="14px" color="#A7B1F4">
            Level 1
          </Typography>
        </Box>
        <StyledLinearProgress variant="determinate" value={progress} />
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          width="100%"
        >
          <Typography fontWeight={700} fontSize="16px" color="#91FF4D">
            $0.01
          </Typography>
          <Typography fontWeight={700} fontSize="16px">
            $0.01
          </Typography>
        </Box>
      </Box>

      <Box mt="20px">
        <Typography fontWeight={500} fontSize="14px" color="#A7B1F4">
          {t('level_up_coins')}
        </Typography>
      </Box>
    </>
  );
};

export default Levels;
