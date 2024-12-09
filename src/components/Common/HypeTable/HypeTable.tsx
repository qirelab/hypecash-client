'use client';

import React from 'react';
import { TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Typography } from '@mui/material';
import { HypeTableProps, StyledHypeTable } from './HypeTable.styles';

const HypeTable = <T,>({ name, columns, rows, ...props }: HypeTableProps<T>) => {
  if (rows.length === 0) {
    return (
      <TableContainer>
        <StyledHypeTable {...props}>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.key.toString()} align={col.align}>
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell colSpan={columns.length}>
                <Box
                  display="flex"
                  height="100px"
                  justifyContent="center"
                  alignItems="center"
                  width="100%"
                >
                  <Typography variant="body1">No {name} yet</Typography>
                </Box>
              </TableCell>
            </TableRow>
          </TableBody>
        </StyledHypeTable>
      </TableContainer>
    );
  }
  else {
    return (
      <TableContainer>
        <StyledHypeTable {...props}>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell key={col.key.toString()} align={col.align}>
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, rowIndex) => (
              <TableRow
                key={rowIndex}
              >
                {columns.map((col) => {
                  const cellValue = row[col.key];
                  return (
                    <TableCell key={col.key.toString()} align={col.align}>
                      {React.isValidElement(cellValue) ? cellValue : String(cellValue ?? '-')}
                    </TableCell>
                  );
                })}

              </TableRow>
            ))}
          </TableBody>
        </StyledHypeTable>
      </TableContainer>
    );
  }
};

export default HypeTable;
