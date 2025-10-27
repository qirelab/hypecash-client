import React from 'react';
import { Typography } from '@mui/material';
import Image from 'next/image';
import { StyledWithdrawCardBoxImage, StyledWithdrawCardContainer, WithdrawCardProps } from './WithdrawCard.styles';

const WithdrawCard: React.FC<WithdrawCardProps> = ({
  onClick,
  width = '100%',
  maxWidth = '260px',
  background,
  title,
  imagesrc,
  selected = false,
  ...props
}) => {
  return (
    <StyledWithdrawCardContainer
      selected={selected} hashover={!!onClick}
      width={width} maxWidth={maxWidth} onClick={onClick} {...props}>
      <StyledWithdrawCardBoxImage background={background}>
        <Image src={imagesrc} alt="brand icon" title="brand icon" fill sizes="130px" style={{ objectFit: 'cover' }} />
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
