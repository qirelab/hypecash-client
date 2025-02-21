import React from 'react';
import { Typography } from '@mui/material';
import { StyledWithdrawCardBoxImage, StyledWithdrawCardContainer, WithdrawCardProps } from './WithdrawCard.styles';

const WithdrawCard: React.FC<WithdrawCardProps> = ({
  onClick,
  width = '100%',
  maxWidth = '260px',
  background,
  title,
  imagesrc,
  ...props
}) => {
  return (
    <StyledWithdrawCardContainer hashover={!!onClick} width={width} maxWidth={maxWidth} {...props} onClick={onClick}>
      <StyledWithdrawCardBoxImage background={background}>
        <img src={imagesrc} alt="brand icon" title="brand icon" />
      </StyledWithdrawCardBoxImage>
      <Typography
        textAlign="center"
        whiteSpace="nowrap"
        textOverflow="ellipsis"
        overflow="hidden"
        width="100%"
        fontWeight={700}
        fontSize={16}>
        {title}
      </Typography>
    </StyledWithdrawCardContainer>
  );
};

export default WithdrawCard;