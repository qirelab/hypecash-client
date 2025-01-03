import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgPlus = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M13 4.25C13 3.69772 12.5523 3.25 12 3.25C11.4477 3.25 11 3.69772 11 4.25V11.5H3.75C3.19772 11.5 2.75 11.9477 2.75 12.5C2.75 13.0523 3.19772 13.5 3.75 13.5H11V20.75C11 21.3023 11.4477 21.75 12 21.75C12.5523 21.75 13 21.3023 13 20.75V13.5H20.25C20.8023 13.5 21.25 13.0523 21.25 12.5C21.25 11.9477 20.8023 11.5 20.25 11.5H13V4.25Z"
    />
  </svg>
);
export default SvgPlus;
