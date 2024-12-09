import { CSSObject } from '@emotion/react';

const MuiCard = {
  styleOverrides: {
    root: {
      backgroundColor: '#4D54924D',
      borderWidth: '2px',
      borderStyle: 'solid',
      borderImage: 'linear-gradient(to bottom, #3E447966, #3E447900) 1',
      borderRadius: '16px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      '& .MuiCardActions-root': {
        padding: 0,
        'button': {
          fontWeight: 700,
        },
        'li': {
          padding: 0,
          gap: '10px',
          'span': {
            fontSize: '14px',
          },
          '& .MuiAvatar-root': {
            width: '32px',
            height: '32px',
          },
        },
        '& .MuiListItemAvatar-root': {
          minWidth: 'auto',
        },
      },
    } as CSSObject,
  },
};

export default MuiCard;