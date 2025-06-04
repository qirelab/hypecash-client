import { Box, Typography } from '@mui/material';
import React, { useCallback, useMemo } from 'react';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { LeftSectionProps, StyledContainer, StyledHypeLinearProgress, StyledNameTypography } from './LeftSection.styles';

const LeftSection: React.FC<LeftSectionProps> = ({
  name,
  avatarUrl,
  createAt,
  level,
  coinsToLevelUp,
  progress,
}) => {
  const calculateJoinedTime = useCallback((date: Date): string => {
    const now = new Date();
    const createDate = new Date(date);
    const diffInMs = now.getTime() - createDate.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    const years = Math.floor(diffInDays / 365);
    const days = diffInDays % 365;
    if (years > 0) {
      return `${years} year${years > 1 ? 's' : ''} ago`;
    } else {
      return `${days} day${days > 1 ? 's' : ''} ago`;
    }
  }, []);

  const joinedTime = useMemo(() => calculateJoinedTime(createAt), [calculateJoinedTime, createAt]);
  return (
    <StyledContainer>
      <HypeAvatar src={avatarUrl} size="140px" />
      <Box display="flex" flex="1" flexDirection="column" justifyContent="flex-end" gap="40px" overflow="hidden">
        <Box>
          <StyledNameTypography variant="h6">{`${name}`}</StyledNameTypography>
          <Typography color="primary.light" fontWeight={500} marginTop="10px">{`Joined ${joinedTime}`}</Typography>
        </Box>
        <Box>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography color="success" fontWeight={700}>{`Level ${level}`}</Typography>
            <Typography variant="subtitle2" fontWeight={500} color="primary.light">
              {`${coinsToLevelUp} coins to level up`}
            </Typography>
          </Box>
          <StyledHypeLinearProgress variant="determinate" value={progress} />
        </Box>
      </Box>
    </StyledContainer>
  );
};

export default LeftSection;
