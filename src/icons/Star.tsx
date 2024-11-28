import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgStar = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="m18.304 8.973-3.516 3.033 1.071 4.537a1.281 1.281 0 0 1-1.914 1.392L10 15.507l-3.948 2.428a1.28 1.28 0 0 1-1.911-1.392l1.075-4.537L1.7 8.973a1.286 1.286 0 0 1 .728-2.254l4.61-.372 1.778-4.303a1.278 1.278 0 0 1 2.364 0l1.778 4.303 4.61.372a1.286 1.286 0 0 1 .731 2.255z"
    />
  </svg>
);
export default SvgStar;
