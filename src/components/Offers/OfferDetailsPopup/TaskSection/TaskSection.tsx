import { Typography } from '@mui/material';
import React from 'react';
import HypeChip from '@/components/Common/HypeChip/HypeChip';
import { StyledContainer, Task } from './TaskSection.styles';

const TaskSection: React.FC<Task> = ({
  price, description,
}) => {
  return (
    <StyledContainer>
      <HypeChip label={`$${price / 1000}`} backgroundcolor="#91FF4D33" textcolor="#91FF4D" width="70px" height="30px" />
      <Typography fontWeight={500} color="primary.light">{description}</Typography>
    </StyledContainer>
  );
};

export default TaskSection;
