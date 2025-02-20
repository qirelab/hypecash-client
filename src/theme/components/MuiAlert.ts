const MuiAlert = {
  styleOverrides: {
    root: {
      maxWidth: '470px',
      height: '70px',
      borderRadius: '8px',
      padding: '20px 40px',
      fontSize: '20px',
      color: '#070C16',
      fontWeight: 700,
      gap: '10px',
      overflow: 'hidden',
      '& .MuiAlert-icon': {
        padding: 0,
        margin: 0,
        display: 'flex',
        alignItems: 'center',
      },
      '& .MuiAlert-message': {
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        padding: 0,
      },
      '& .MuiAlert-action': {
        padding: 0,
        alignItems: 'center',
        marginRight: 0,
      },
      '&.MuiAlert-colorError': {
        backgroundColor: '#FF8D8D',
      },
      '&.MuiAlert-colorSuccess': {
        backgroundColor: '#91FF4D',
      },
      '&.MuiAlert-colorInfo': {
        backgroundColor: '#91FF4D33',
        color: '#91FF4D',
        fontSize: '16px',
        fontWeight: 500,
        padding: '10px',
        border: '1px solid',
        gap: '0',
        maxWidth: '660px',
        height: 'auto',
      },
    },
  },
};

export default MuiAlert;
