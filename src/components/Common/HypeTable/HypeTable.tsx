'use client';

import React, { useEffect, useRef } from 'react';
import {
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Typography,
} from '@mui/material';
import HypeCircularProgress from '../HypeCircularProgress/HypeCircularProgress';
import { HypeTableProps, StyledHypeTable } from './HypeTable.styles';

const HypeTable = <T,>({
  name,
  columns,
  rows,
  onLoadMore,
  isLoading = false,
  hasMore = false,
  ...props
}: HypeTableProps<T> & {
  onLoadMore?: () => void;
  isLoading?: boolean;
  hasMore?: boolean;
}) => {
  const isInfiniteScroll = !!onLoadMore;

  const hasMoreRef = useRef(hasMore);
  const isLoadingRef = useRef(isLoading);

  useEffect(() => {
    hasMoreRef.current = hasMore;
    isLoadingRef.current = isLoading;
  }, [hasMore, isLoading]);

  useEffect(() => {
    const handleScroll = () => {
      if (!isInfiniteScroll) return;

      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;

      if (
        scrollTop + windowHeight >= fullHeight - 400 &&
        hasMoreRef.current && !isLoadingRef.current
      ) {
        onLoadMore?.();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [onLoadMore, isInfiniteScroll]);

  return (
    <TableContainer>
      <StyledHypeTable {...props}>
        <TableHead>
          <TableRow>
            {columns.map((col) => (
              <TableCell key={col.key.toString()} align={col.align} width={col.width}>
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
                      <TableCell key={col.key.toString()} align={col.align} width={col.width}>
                        {React.isValidElement(cellValue) ? cellValue : String(cellValue ?? '-')}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
              {isLoading && (
                <TableRow>
                  <TableCell colSpan={columns.length} align="center">
                    <Box display="flex" justifyContent="center" alignItems="center">
                      <HypeCircularProgress width="24px" height="24px" />
                    </Box>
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
                  <Typography variant="body1">No {name} yet</Typography>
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
