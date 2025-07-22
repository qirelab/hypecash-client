import { styled } from "@mui/material";

import HypeButton from "@/components/Common/HypeButton/HypeButton";

export const StyledHypeButton = styled(HypeButton)(() => ({
    color: '#FFF',
    fontWeight: '500',
    fontSize: '24px',
    position: 'absolute',
    top: '40px',
    left: '40px',
    '&: hover': {
      color: '#FFF',
    },
    '@media (width <= 1024px)': {
      display: 'none',
    },
    '@media (width <= 768px)': {
      display: 'flex',
      fontSize: '16px',
      top: '20px',
      left: '16px',
    },
  }));