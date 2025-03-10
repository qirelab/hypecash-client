import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgArrowLeft = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M28.5 16a1.5 1.5 0 0 1-1.5 1.5H8.625l6.44 6.439a1.503 1.503 0 0 1-2.125 2.125l-9-9a1.5 1.5 0 0 1 0-2.125l9-9a1.503 1.503 0 1 1 2.125 2.125L8.625 14.5H27a1.5 1.5 0 0 1 1.5 1.5"
    />
  </svg>
);
export default SvgArrowLeft;
