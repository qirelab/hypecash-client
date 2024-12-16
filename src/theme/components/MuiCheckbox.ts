const MuiCheckbox = {
  styleOverrides: {
    root: {
      padding: 0,
      width: '20px',
      height: '20px',
      '& svg': {
        width: '20px',
        height: '20px',
      },
      '&.Mui-checked': {
        '& rect': {
          fill: '#91FF4D',
        },
      },
      '&.MuiCheckbox-colorError': {
        '&:not(.Mui-checked)': {
          '& rect': {
            stroke: '#FF8D8D',
          },
        },
        '&.Mui-checked': {
          '& rect': {
            fill: '#FF8D8D',
          },
        },
      },
      '&.MuiCheckbox-colorSuccess': {
        '&.Mui-checked': {
          '& rect': {
            fill: '#91FF4D',
          },
        },
      },
    },
  },
};

export default MuiCheckbox;
