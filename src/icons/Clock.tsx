import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgClock = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 21 21"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}

    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M10.333 2.375a8.125 8.125 0 1 0 8.125 8.125 8.133 8.133 0 0 0-8.125-8.125m4.375 8.75h-4.375a.625.625 0 0 1-.625-.625V6.125a.625.625 0 0 1 1.25 0v3.75h3.75a.625.625 0 0 1 0 1.25"
    />
  </svg>
);
export default SvgClock;
