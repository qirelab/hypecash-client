import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgLockLaminated = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 25 25"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M20 8h-3V5.75a4.5 4.5 0 1 0-9 0V8H5a1.5 1.5 0 0 0-1.5 1.5V20A1.5 1.5 0 0 0 5 21.5h15a1.5 1.5 0 0 0 1.5-1.5V9.5A1.5 1.5 0 0 0 20 8M9.5 5.75a3 3 0 1 1 6 0V8h-6zm8.25 12.75H7.25a.75.75 0 1 1 0-1.5h10.5a.75.75 0 1 1 0 1.5m0-3H7.25a.75.75 0 1 1 0-1.5h10.5a.75.75 0 1 1 0 1.5m0-3H7.25a.75.75 0 1 1 0-1.5h10.5a.75.75 0 1 1 0 1.5"
    />
  </svg>
);
export default SvgLockLaminated;
