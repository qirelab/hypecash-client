import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgDiceFive = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M24 4H8a4 4 0 0 0-4 4v16a4 4 0 0 0 4 4h16a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4M11.5 22a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m0-9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m4.5 4.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m4.5 4.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3m0-9a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3"
    />
  </svg>
);
export default SvgDiceFive;
