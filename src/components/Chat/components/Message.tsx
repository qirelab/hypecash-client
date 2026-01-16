import { useState, memo } from 'react';
import { Box, Typography } from '@mui/material';
import HypeAvatar from '@/components/Common/HypeAvatar/HypeAvatar';
import { ArrowUp, Star } from '@/icons';
import { StyledMessageContainer, StyledRating, StyledTextMessage, StyledTimeStamp } from './Message.styles';

const getRatingStyle = (rating: number) => {
  // TODO: switch color and icon based on rating
  if (rating > 100) {
    return { color: '#FF8D8D', icon: <Star fill="#FF8D8D" size={16} /> };
  } else if (rating > 40) {
    return { color: '#EFC045', icon: <ArrowUp fill="#EFC045" size={16} /> };
  } else {
    return { color: '#91FF4D', icon: null };
  };
};

interface Props {
  id: number;
  username: string;
  timestamp: string;
  message: string;
  avatarUrl: string;
  rating: number;
  index: number;
  onMessageClick: (username: string) => void;
}

const Message: React.FC<Props> = memo(({ username, timestamp, avatarUrl, message, rating, onMessageClick, index }) => {
  const [hover, setIsHover] = useState(false);
  const blurBg = index % 2 === 0;

  const handleMouseEnter = () => {
    setIsHover(true);
  };

  const handleMouseLeave = () => {
    setIsHover(false);
  };

  const handleCopyUsername = () => {
    onMessageClick(username);
  };

  return (
    <StyledMessageContainer blurBg={blurBg} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <Box display="flex" alignItems="center" gap="10px">
        <HypeAvatar src={avatarUrl} showborder />
        <Typography fontSize={14} fontWeight={700}>{username}</Typography>
        <StyledRating color={getRatingStyle(rating).color}>{getRatingStyle(rating).icon} {rating}</StyledRating>
        <StyledTimeStamp onClick={handleCopyUsername} color="#A7B1F4">{hover ? '@' : timestamp}</StyledTimeStamp>
      </Box>
      <StyledTextMessage>{message}</StyledTextMessage>
    </StyledMessageContainer>
  );
});

Message.displayName = 'Message';
export default Message;
