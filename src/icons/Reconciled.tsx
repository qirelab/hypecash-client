import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgReconciled = ({ fill = '#FF8D8D', size = 20, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 22 22"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M17.75 11a6.72 6.72 0 0 1-1.48 4.21L6.79 5.73A6.745 6.745 0 0 1 17.75 11m-13.5 0a6.745 6.745 0 0 0 10.96 5.27L5.73 6.79A6.72 6.72 0 0 0 4.25 11m16.875 0A10.124 10.124 0 1 1 11 .875 10.136 10.136 0 0 1 21.125 11m-1.875 0A8.25 8.25 0 1 0 11 19.25 8.26 8.26 0 0 0 19.25 11"
    />
  </svg>
);
export default SvgReconciled;
