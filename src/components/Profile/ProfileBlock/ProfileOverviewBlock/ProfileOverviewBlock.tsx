import { Box, Typography } from '@mui/material';
import React, { useCallback, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import {
  StyledContainer, StyledHypeAvatar,
  StyledHypeAvatarTablet, StyledHypeLinearProgress,
  StyledNameContainer, StyledNameTypography, StyledJoinedTypography,
  ProfileOverviewBlockProps,
} from './ProfileOverviewBlock.styles';

const ProfileOverviewBlock: React.FC<ProfileOverviewBlockProps> = ({
  name,
  avatarUrl,
  createAt,
  level,
  coinsToLevelUp,
  progress,
}) => {
  const t = useTranslations();
  const calculateJoinedTime = useCallback((date: Date): string => {
    const now = new Date();
    const createDate = new Date(date);
    const diffInMs = now.getTime() - createDate.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffInDays / 365);
    const days = diffInDays % 365;
    if (years > 0) {
      return t('time.years_ago', { count: years });
    } else {
      return t('time.days_ago', { count: days });
    }
  }, []);

  const joinedTime = useMemo(() => calculateJoinedTime(createAt), [calculateJoinedTime, createAt]);
  return (
    <StyledContainer>
      <StyledHypeAvatar src={avatarUrl} />
      <StyledNameContainer>
        <Box display="flex" gap="20px">
          <StyledHypeAvatarTablet src={avatarUrl} size="60px" />
          <Box maxWidth="300px" overflow="hidden" flex={1}>
            <StyledNameTypography variant="h6">{`${name}`}</StyledNameTypography>
            <StyledJoinedTypography color="primary.light" fontWeight={500} marginTop="10px">
              {`${t('joined')} ${joinedTime}`}
            </StyledJoinedTypography>
          </Box>
        </Box>
        <Box>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography color="success" fontWeight={700}>{`${t('level')} ${level}`}</Typography>
            <Typography variant="subtitle2" fontWeight={500} color="primary.light">
              {`${coinsToLevelUp.toFixed(0)} ${t('coins_to_lvl_up')}`}
            </Typography>
          </Box>
          <StyledHypeLinearProgress variant="determinate" value={progress} />
        </Box>
      </StyledNameContainer>
    </StyledContainer>
  );
};

export default ProfileOverviewBlock;
