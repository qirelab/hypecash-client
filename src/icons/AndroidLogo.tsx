import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgAndroidLogo = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    viewBox="0 0 20 20"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="m16.177 6.302-.175-.17 1.94-1.94a.624.624 0 1 0-.884-.884l-2.031 2.03a8.71 8.71 0 0 0-10.043.016L2.942 3.308a.625.625 0 1 0-.884.884L4.016 6.15a8.86 8.86 0 0 0-2.766 6.438v1.787a1.25 1.25 0 0 0 1.25 1.25h15a1.25 1.25 0 0 0 1.25-1.25V12.5a8.7 8.7 0 0 0-2.573-6.198M7.187 12.5a.938.938 0 1 1 0-1.875.938.938 0 0 1 0 1.875m5.626 0a.937.937 0 1 1 0-1.875.937.937 0 0 1 0 1.875"
    />
  </svg>
);
export default SvgAndroidLogo;
