import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCheckFat = ({ fill = '#FF8D8D', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="m30.414 11.364-16.05 16.05a2 2 0 0 1-2.828 0l-8.952-9a2 2 0 0 1 0-2.827l2.5-2.5a2 2 0 0 1 2.822 0L13 18.027 25.095 6.081a2 2 0 0 1 2.824 0l2.494 2.443a2 2 0 0 1 0 2.84"
    />
  </svg>
);
export default SvgCheckFat;
