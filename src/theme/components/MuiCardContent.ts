import { CSSObject } from '@emotion/react';

const MuiCardContent = {
  styleOverrides: {
    root: {
      padding: 0,
      display: 'flex',
      gap: '10px',
      flexDirection: 'column',
      '& > p': {
        color: '#A7B1F4',
      },
      '& .MuiBox-root': {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '100%',
        '& .MuiTypography-root': {
          fontSize: '20px',
          fontWeight: 700,
        },
      },
      'svg': {
        width: '48px',
        height: '48px',
        backgroundColor: '#A7B1F4',
        borderRadius: '8px',
        padding: '8px',
      },
    } as CSSObject,
  },
};

export default MuiCardContent;