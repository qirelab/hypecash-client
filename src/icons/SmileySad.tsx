import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgSmileySad = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 60 61"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M30 5.188A25.313 25.313 0 1 0 55.313 30.5 25.34 25.34 0 0 0 30 5.188m0 45A19.688 19.688 0 1 1 49.688 30.5 19.71 19.71 0 0 1 30 50.188M17.813 25.812a3.75 3.75 0 1 1 7.499 0 3.75 3.75 0 0 1-7.5 0m24.375 0a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0m-.765 13.36a2.812 2.812 0 0 1-4.565 3.281 8.437 8.437 0 0 0-13.716 0 2.813 2.813 0 0 1-4.565-3.281 14.062 14.062 0 0 1 22.846 0"
    />
  </svg>
);
export default SvgSmileySad;
