import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgClose = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M16.289 14.962a.939.939 0 1 1-1.328 1.328L10 11.328l-4.962 4.96A.94.94 0 0 1 3.71 14.96L8.672 10l-4.96-4.962A.94.94 0 1 1 5.04 3.71L10 8.672l4.962-4.963a.94.94 0 1 1 1.328 1.328L11.33 10z"
    />
  </svg>
);
export default SvgClose;
