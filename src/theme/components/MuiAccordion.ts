const MuiAccordion = {
  styleOverrides: {
    root: {
      backgroundColor: '#1c1f44',
      '&:not(:last-child)': {
        borderBottom: 0,
      },
      '&::before': {
        display: 'none',
      },
      '&:first-of-type': {
        borderTopLeftRadius: '20px',
        borderTopRightRadius: '20px',
        '& .MuiAccordionSummary-root': {
          borderTopLeftRadius: '20px',
          borderTopRightRadius: '20px',
        },
      },
      '&:last-of-type': {
        borderBottomLeftRadius: '20px',
        borderBottomRightRadius: '20px',
        '& .MuiAccordionDetails-root': {
          borderBottomLeftRadius: '20px',
          borderBottomRightRadius: '20px',
        },
        '& .MuiAccordionSummary-root': {
          borderBottomLeftRadius: '20px',
          borderBottomRightRadius: '20px',
          '&::before': {
            border: 'none',
          },
        },
      },
    },
  },
};

export default MuiAccordion;
