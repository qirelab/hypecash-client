import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgArrowRight = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 25 24"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="m21.713 12.796-6.75 6.75a1.127 1.127 0 0 1-1.594-1.594l4.83-4.827H4.416a1.125 1.125 0 1 1 0-2.25h13.781l-4.827-4.83a1.127 1.127 0 1 1 1.594-1.594l6.75 6.75a1.124 1.124 0 0 1-.002 1.595"
    />
  </svg>
);
export default SvgArrowRight;
