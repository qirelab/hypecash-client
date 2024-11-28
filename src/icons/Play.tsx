import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgPlay = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M22.5 12a1.48 1.48 0 0 1-.712 1.267L8.28 21.53a1.5 1.5 0 0 1-2.075-.517 1.5 1.5 0 0 1-.205-.75V3.737a1.49 1.49 0 0 1 .761-1.296 1.5 1.5 0 0 1 1.519.028l13.508 8.263A1.48 1.48 0 0 1 22.5 12"
    />
  </svg>
);
export default SvgPlay;
