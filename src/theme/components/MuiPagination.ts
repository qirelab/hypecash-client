const green = '#91FF4D';
const darkblue = '#4E548A';

const MuiPagination = {
  styleOverrides: {
    root: {
      height: '40px',
      '& .MuiPagination-ul': {
          width: '100%',
          height: '100%',
          gap: '8px',
      },
      '& li': {
          width: '40px',
          height: '40px',
          '&:first-child': {
              marginRight: '10px',
          },
          '&:last-child': {
              marginLeft: '10px',
          },
          '&:first-child, &:last-child': {
              transition: 'opacity .3s ease',
              'button' : {
                  backgroundColor: '#4D54924D',
                  opacity: 1,
                  'svg' : {
                      fill: green,
                  },
                  '&.Mui-disabled': {
                      opacity: 0.4,
                  },
              },
          },
          'button' : {
              transition: 'opacity .3s ease',
              width: '100%',
              height: '100%',
              margin: 0,
              backgroundColor: darkblue,
              fontWeight: 700,
              fontSize: '16px',
              borderRadius: '8px',
              opacity: 0.7,
              '&:hover': {
                  opacity: 1,
                  backgroundColor: darkblue,
              },
              '&.Mui-selected' : {
                  backgroundColor: green,
                  color: 'black',
                  opacity: 1,
                  '&:hover': {
                      opacity: 0.7,
                      backgroundColor: green,
                  },
              },
          },
          '& > div' : {
              margin: 0,
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: darkblue,
              borderRadius: '8px',
              opacity: 0.7,
          },
      },
    },
  },
};

export default MuiPagination;
