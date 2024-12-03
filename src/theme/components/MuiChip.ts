const MuiChip = {
  styleOverrides: {
    root: {
      fontWeight: 700,
    },
    sizeSmall: {
      width: '26px',
      height: '19px',
      borderRadius: '4px',
      fontSize: '12px',
      '& span': {
        padding: '0 1px',
      },
    },
    sizeMedium: {
      width: '72px',
      height: '40px',
      borderRadius: '6px',
      fontSize: '16px',
      '& span': {
        padding: '0 10px',
      },
    },
    colorDefault: {
      backgroundColor: '#A7B1F433',
      color: '#A7B1F4',
    },
    colorSuccess: {
      backgroundColor: '#91FF4D33',
      color: '#91FF4D',
    },
  },
};

export default MuiChip;
