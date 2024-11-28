import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgTag = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M19.009 10.625 11.25 2.866a1.24 1.24 0 0 0-.884-.366H3.125a.625.625 0 0 0-.625.625v7.241a1.24 1.24 0 0 0 .366.884l7.759 7.759a1.25 1.25 0 0 0 1.768 0l6.616-6.616a1.25 1.25 0 0 0 0-1.768M6.563 7.5a.938.938 0 1 1 0-1.875.938.938 0 0 1 0 1.875"
    />
  </svg>
);
export default SvgTag;
