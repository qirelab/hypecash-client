import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgAlarm = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M16 4.5A12.5 12.5 0 1 0 28.5 17 12.514 12.514 0 0 0 16 4.5m0 22a9.5 9.5 0 1 1 9.5-9.5 9.51 9.51 0 0 1-9.5 9.5M4.06 9.06a1.503 1.503 0 1 1-2.125-2.125l4-4a1.503 1.503 0 1 1 2.125 2.125zm26 0a1.5 1.5 0 0 1-2.125 0l-4-4a1.503 1.503 0 0 1 2.125-2.125l4 4a1.5 1.5 0 0 1 0 2.125M22 15.5a1.5 1.5 0 0 1 0 3h-6a1.5 1.5 0 0 1-1.5-1.5v-6a1.5 1.5 0 0 1 3 0v4.5z"
    />
  </svg>
);

export default SvgAlarm;