import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgMeteor = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M17 20a5 5 0 1 1-10 0 5 5 0 0 1 10 0m9.293-4.707-6 6a1 1 0 0 0 1.415 1.415l6-6a1 1 0 0 0-1.415-1.415m-2.585-1.585a1 1 0 0 0-1.415-1.415l-3 3a1 1 0 0 0 1.415 1.415zm5-6.415a1 1 0 0 0-1.415 0l-2 2a1 1 0 0 0 1.415 1.415l2-2a1 1 0 0 0 0-1.415m-13.415 5.415a1 1 0 0 0 1.415 0l9-9a1.001 1.001 0 0 0-1.415-1.415l-9 9a1 1 0 0 0 0 1.415M16.95 24.95a7 7 0 0 1-9.9-9.9L17.394 4.708a1.001 1.001 0 0 0-1.415-1.415L5.636 13.636a9 9 0 1 0 12.728 12.728 1 1 0 0 0-1.414-1.414"
    />
  </svg>
);
export default SvgMeteor;
