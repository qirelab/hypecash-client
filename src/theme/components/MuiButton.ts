import { CSSObject } from '@emotion/react';

const MuiButton = {
  styleOverrides: {
    root: {
      minWidth: 'auto',
      fontWeight: '900',
      fontSize: '16px',
      padding: 0,
      width: 'auto',
      height: 'auto',
      borderRadius: '8px',
      textTransform: 'none',
      gap: '8px',
      lineHeight: '22px',
      '&.Mui-disabled': {
        opacity: 0.5,
      },
      '& .MuiButton-icon': {
        margin: 0,
      },
      '&.MuiButton-text': {
        background: 'none',
        '&:hover': {
          color: 'var(--variant-containedBg)',
        },
      },
      '&.MuiButton-colorError': {
        backgroundColor: '#FF8D8D33',
        'path': {
          fill: '#FF8D8D',
        },
      },
    } as CSSObject,
  },
};

export default MuiButton;