const MuiSwitch = {
  styleOverrides: {
    root: {
      width: '52px',
      height: '28px',
      padding: 0,
      borderRadius: '48px',
      '& > .MuiButtonBase-root': {
        padding: '1.8px 0 2px 1.5px',
        '&.Mui-checked': {
          transform: 'translateX(25px)',
          '& .MuiSwitch-thumb': {
            backgroundColor: '#91FF4D',
          },
        },
        '&.Mui-checked + .MuiSwitch-track': {
          backgroundColor: '#91FF4D',
          opacity: .2,
        },
        '& .MuiSwitch-thumb': {
          width: '24px',
          height: '24px',
          backgroundColor: 'white',
        },
      },
      '& .MuiSwitch-track': {
        backgroundColor: '#3E4479',
        opacity: 1,
      },
    },
  },
};

export default MuiSwitch;