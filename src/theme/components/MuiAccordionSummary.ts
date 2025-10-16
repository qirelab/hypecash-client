import { accordionSummaryClasses } from '@mui/material';
import { CSSObject } from '@emotion/react';

const MuiAccordionSummary = {
  styleOverrides: {
    root: {
      position: 'relative',
      backgroundColor: '#242954',
      '&::before': {
        content: '""',
        position: 'absolute',
        bottom: '0px',
        left: '20px',
        right: '0px',
        borderBottom: '1px solid #2d3362',
      },
      '&[aria-expanded="true"]': {
        '&::before': {
          borderBottom: 'none',
        },
      },
      padding: '0 20px',
      [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]: {
        transform: 'rotate(45deg)',
      },
      [`& .${accordionSummaryClasses.content}`]: {
        margin: '20px 0',
        'span': {
          fonstSize: '20px',
        },
      },
    } as CSSObject,
  },
};

export default MuiAccordionSummary;
