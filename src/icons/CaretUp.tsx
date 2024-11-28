import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCaretUp = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 20 21"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="m16.913 12.337-6.25-6.25a.936.936 0 0 0-1.328 0l-6.25 6.25a.94.94 0 1 0 1.328 1.328L10 8.078l5.587 5.588a.94.94 0 1 0 1.328-1.328z"
    />
  </svg>
);
export default SvgCaretUp;
