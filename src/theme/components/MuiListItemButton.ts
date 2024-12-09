const MuiListItemButton = {
  styleOverrides: {
    root: {
      padding: '10px 40px',
      height: '40px',
      width: '256px',
      'svg': {
        width: '20px',
        height: '20px',
        'path': {
          fill: '#A7B1F4',
        },
      },
      '& .MuiTypography-root': {
        fontSize: '14px',
        fontWeight: 700,
        textTransform: 'uppercase',
        color: '#A7B1F4',
      },
      '& .MuiListItemIcon-root': {
        minWidth: 'auto',
        marginRight: '10px',
        'svg': {
          width: '20px',
          height: '20px',
          'path': {
            fill: '#A7B1F4',
          },
        },
      },
      '&[color="success"]': {
        '& .MuiTypography-root': {
          color: '#FFFFFF',
        },
        '& .MuiListItemIcon-root svg path': {
          fill: '#91FF4D',
        },
      },
    },
  },
};

export default MuiListItemButton;
