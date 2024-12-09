const MuiTable = {
  styleOverrides: {
    root: { 
      '& .MuiTableCell-root': {
        fontWeight: 700,
        padding: 0,
      },
      '& .MuiTableCell-body': {
        fontSize: '16px',
        borderColor: '#3E447980',
        height: '40px', 
      },
      '& .MuiTableCell-head': {
        color: '#A7B1F4',
        borderBottom: 'none', 
        height: '28px',
      },
    },
  },
};

export default MuiTable;
