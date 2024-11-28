import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgVault = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M27 4.5H5A2.5 2.5 0 0 0 2.5 7v17A2.5 2.5 0 0 0 5 26.5h1.5V28a1.5 1.5 0 0 0 3 0v-1.5h13V28a1.5 1.5 0 1 0 3 0v-1.5H27a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 27 4.5m-21.5 19v-16h21V14h-2.71a5.5 5.5 0 1 0 0 3h2.71v6.5zm15.5-8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"
    />
  </svg>
);
export default SvgVault;
