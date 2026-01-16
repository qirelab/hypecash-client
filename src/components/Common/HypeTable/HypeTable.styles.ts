import { styled, Table, TableProps } from '@mui/material';

export interface ColumnDefinition<T> {
  key: keyof T;
  label: string;
  align: 'center' | 'left' | 'right';
  width?: string | number;
}

export interface HypeTableProps<T> extends TableProps {
  name: string;
  columns: ColumnDefinition<T>[];
  rows: T[];
  cellwidth?: string;
}

export const StyledHypeTable = styled(Table)<{ cellwidth?: string }>(({ cellwidth }) => ({
  tableLayout: 'fixed',
  '& .MuiTableCell-root': {
    width: cellwidth,
    paddingLeft: '5px',
  },
  '& .MuiTableHead-root .MuiTableCell-root': {
    whiteSpace: 'normal',
    wordWrap: 'break-word',
  },
  '& .MuiTableBody-root .MuiTableCell-root': {
    maxWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
}));
