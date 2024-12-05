'use client';
import React from 'react';
import { Pagination, PaginationProps } from '@mui/material';

const HypePagination: React.FC<PaginationProps> = (props) => {
  return (
    <Pagination {...props} />
  );
};
export default HypePagination;