import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgBellSimple = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 32 33"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M21 28.5a1 1 0 0 1-1 1h-8a1 1 0 0 1 0-2h8a1 1 0 0 1 1 1m6.726-6.007C27.031 21.298 26 17.916 26 13.5a10 10 0 0 0-20 0c0 4.418-1.032 7.797-1.726 8.993A2 2 0 0 0 6 25.5h20a2 2 0 0 0 1.725-3.008z"
    />
  </svg>
);
export default SvgBellSimple;
