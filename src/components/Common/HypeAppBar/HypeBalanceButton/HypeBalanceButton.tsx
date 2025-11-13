'use client';

import { Box } from '@mui/material';
import { MoneyFlat } from '@/icons';
import { HypeBalanceButtonProps, StyledBoxSeparator, StyledHypeButton } from './HypeBalanceButton.styles';

const HypeBalanceButton: React.FC<HypeBalanceButtonProps> = ({ balance, ...props }) => {

  return (
    <StyledHypeButton
      color="secondary"
      variant="contained"
      textmaxwidth="100px"
      {...props}
    >
      <Box display="flex" alignItems="center" gap="10px" justifyContent="center">
        <MoneyFlat fill="#91FF4D" size="32px" />
        <StyledBoxSeparator background="#A7B1F4" width="1px" height="16px" borderRadius="10px" />
        <p>${(balance / 1000).toFixed(2)}</p>
      </Box>
    </StyledHypeButton>
  );
};

export default HypeBalanceButton;
