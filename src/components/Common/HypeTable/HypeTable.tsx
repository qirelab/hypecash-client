'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
  CircularProgress,
} from '@mui/material';
import { HypeTableProps, StyledHypeTable } from './HypeTable.styles';

const HypeTable = <T,>({
  name,
  columns,
  rows,
  onLoadMore,
  isLoading = false,
  hasMore = false,
  maxHeight = '600px',
  ...props
}: HypeTableProps<T> & {
  onLoadMore?: () => void;
  isLoading?: boolean;
  hasMore?: boolean;
  maxHeight?: string | number;
}) => {
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const isInfiniteScroll = !!onLoadMore;

  useEffect(() => {
    if (!isInfiniteScroll) return;

    const container = tableContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = container;
      if (scrollTop + clientHeight >= scrollHeight - 20 && !isLoading && hasMore) {
        onLoadMore();
      }
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, [isLoading, hasMore, onLoadMore, isInfiniteScroll]);

  useEffect(() => {
    if (rows.length > 0) {
      setIsInitialLoad(false);
    }
  }, [rows]);

  return (
    <TableContainer ref={tableContainerRef} style={{ maxHeight, overflow: 'auto' }}>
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
          {rows.length > 0 ? (
            <>
              {rows.map((row, rowIndex) => (
                <TableRow key={rowIndex}>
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
              {isInfiniteScroll && isLoading && (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <CircularProgress size={24} />
                  </TableCell>
                </TableRow>
              )}
            </>
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length}>
                <Box
                  display="flex"
                  height="100px"
                  justifyContent="center"
                  alignItems="center"
                  width="100%"
                >
                  <Typography variant="body1">
                    {isInitialLoad && isLoading ? 'Loading...' : `No ${name} yet`}
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </StyledHypeTable>
    </TableContainer>
  );
};

export default HypeTable;