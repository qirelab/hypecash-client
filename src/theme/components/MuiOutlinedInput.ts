const MuiOutlinedInput = {
  styleOverrides: {
    root: {
      borderRadius: '8px',
      backgroundColor: '#3E4479',
      width: '100%',
      height: '48px',
      padding: '10px 12px',
      '& .MuiOutlinedInput-input': {
        padding: 0,
      },
      '& .MuiInputAdornment-root': {
        margin: 0,
        paddingLeft: '10px',
        position: 'relative',
      },
      '& .MuiInputAdornment-root p:hover': {
        color: '#5bef00',
      },
      '& > .MuiBox-root': {
        display: 'flex',
        alignItems: 'center',
        '& span': {
          width: '1px',
          height: '12px',
          margin: '0 12px',
          backgroundColor: 'rgb(167, 177, 244, 0.2)',
        },
      },
      '& .MuiOutlinedInput-notchedOutline': {
        border: '1px solid transparent',
        transition: 'border-color 0.1s ease',
      },
      '&:hover .MuiOutlinedInput-notchedOutline': {
        borderColor: '#A7B1F4',
      },
      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
        borderColor: '2px solid #A7B1F4',
      },
      '&.Mui-error .MuiOutlinedInput-notchedOutline': {
        border: '1px solid #FF8D8D',
      },
      '&.Mui-focused.Mui-error .MuiOutlinedInput-notchedOutline': {
        border: '2px solid #FF8D8D',
      },
      '& input::placeholder': {
        color: '#A7B1F4',
      },
      '&.Mui-disabled': {
        color: 'transparent',
        '& .MuiOutlinedInput-input': {
          color: '#A7B1F4 !important',
          WebkitTextFillColor: '#A7B1F4 !important',
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: 'transparent',
        },
      },
    },
  },
};

export default MuiOutlinedInput;
