import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Box, Typography } from '@mui/material';
import { useBreakpoint } from '@/hooks/use-breakpoint';
import { CubeTwo, LockReward, MoneyWavy } from '@/icons';
import { ProfileStatistic } from '@/components/Profile/ProfileBlock/ProfileBlock.styles';
import {
  BackdropFilter,
  StyledClaimButton,
  StyledDoubleButton,
  StyledLevel,
  StyledLevelsList,
  StyledLine,
  StyledLinearProgress,
  StyledTitle,
} from './Levels.styled';

const getColor = (lvl: number, current: boolean) => {
  if (current) {
    return { text: '#91FF4D', bg: '#91FF4D33', border: '#91FF4D' };
  };

  switch (lvl) {
    case 10:
      return { text: '#070C16', bg: '#EFC045', border: '#EFC045' };
    case 9:
      return { text: '#A7B1F4', bg: '#A7B1F433', border: '#A7B1F4' };
    case 8:
      return { text: '#FF9123', bg: '#FF912333', border: '#FF9123' };
    default:
      return { text: '#FFFFFF', bg: '#1F2350CC', border: '#4E548A' };
  };
};

const LEVELS = [
  { lvl: 10, value: '$12.80', amount: 12800, profileLvl: 12800 },
  { lvl: 9, value: '$6.40', amount: 6400, profileLvl: 6400 },
  { lvl: 8, value: '$3.20', amount: 3200, profileLvl: 3200 },
  { lvl: 7, value: '$1.60', amount: 1600, profileLvl: 1600 },
  { lvl: 6, value: '$0.80', amount: 800, profileLvl: 800 },
  { lvl: 5, value: '$0.40', amount: 400, profileLvl: 400 },
  { lvl: 4, value: '$0.20', amount: 200, profileLvl: 200 },
  { lvl: 3, value: '$0.10', amount: 100, profileLvl: 100 },
  { lvl: 2, value: '$0.05', amount: 50, profileLvl: 50 },
  { lvl: 1, value: '$0.03', amount: 30, profileLvl: 25 },
  { lvl: 0, value: '$0.00', amount: 0, profileLvl: 0 },
];

const LvlBlockEl = (lvl: number, value: string, idx: number, current: number) => {
  const isCurrent = lvl === current;
  const { bg, text, border } = getColor(lvl, isCurrent);

  return (
    <StyledLevel index={idx} bg={bg} color={text} border={border}>
      <Typography fontWeight={700}>Lvl {lvl}</Typography>
      <Typography fontWeight={700}>{value}</Typography>
    </StyledLevel>
  );
};

interface Props {
  isAvailable: boolean;
  hasCashedOutToday: boolean;
  userStats: ProfileStatistic;
  onSubmit: ({ action }: { action: 'claim' | 'double', amount: number }) => Promise<void>
};

const Levels: React.FC<Props> = ({ isAvailable, hasCashedOutToday, userStats, onSubmit }) => {
  const { isDesktop } = useBreakpoint();
  const t = useTranslations();
  const [doubleLoading, setDoubleLoading] = useState(false);
  const [claimLoading, setClaimLoading] = useState(false);
  const currentLvl = LEVELS.findIndex(({ profileLvl }) => userStats.level >= profileLvl);
  const progress = (userStats.level / LEVELS[currentLvl - 1].profileLvl) * 100;

  const handleSubmit = (action: 'claim' | 'double') => async () => {
    if (!isAvailable) return;

    if (action === 'claim') {
      setClaimLoading(true);
    } else {
      setDoubleLoading(true);
    }

    try {
      await onSubmit({ action, amount: LEVELS[currentLvl].amount });
    } finally {
      setClaimLoading(false);
      setDoubleLoading(false);
    }
  };
  console.log(LEVELS[currentLvl].lvl);

  const blurTextEl = <Box display="flex" flexDirection="column" alignItems="center" gap="10px">
    <LockReward />
    <Typography fontSize="20px" fontWeight={700} textAlign="center" p="4px">
      You need to have earned <span style={{ color: '#91FF4D' }}>$1.00</span> in the past 7 days to unlock the bonus ladder
    </Typography>
  </Box>;

  return (
    <>
      <StyledTitle>
        <Typography fontWeight={700} color="#A7B1F4">{t('claim_daily_reward')}</Typography>
        {/* ! hide functionality - watch-tutorial */}
        {/*<Link href="#">{t('watch_tutorial')}</Link>*/}
      </StyledTitle>
      <BackdropFilter blur={!isAvailable}>
        {!isAvailable && <Box position="absolute" zIndex={2} top="50%">{blurTextEl}</Box>}
        <StyledLevelsList>
          {LEVELS.map(({ lvl, value }, idx) => (
            <React.Fragment key={value}>
              {LvlBlockEl(lvl, value, idx, LEVELS[currentLvl].lvl)}
            </React.Fragment>
          ))}
        </StyledLevelsList>
        <StyledDoubleButton
          texttransform="uppercase"
          variant="contained"
          borderradius="8px"
          disabled={hasCashedOutToday || doubleLoading || LEVELS[currentLvl].lvl === 0}
          onClick={handleSubmit('double')}
        >
          {isDesktop && <CubeTwo />} {t('double_or_zero')}
        </StyledDoubleButton>
        <StyledClaimButton
          texttransform="uppercase"
          variant="contained"
          color="success"
          borderradius="8px"
          disabled={hasCashedOutToday || claimLoading || LEVELS[currentLvl].lvl === 0}
          onClick={handleSubmit('claim')}
        >
          {isDesktop && <MoneyWavy size={20} />} {t('claim')} {LEVELS[currentLvl].value}
        </StyledClaimButton>
      </BackdropFilter>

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
            Level {LEVELS[currentLvl].lvl}
          </Typography>
          <Typography fontWeight={500} fontSize="14px" color="#A7B1F4">
            Level {LEVELS[currentLvl - 1].lvl}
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
            {LEVELS[currentLvl].value}
          </Typography>
          <Typography fontWeight={700} fontSize="16px">
            {LEVELS[currentLvl - 1].value}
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
