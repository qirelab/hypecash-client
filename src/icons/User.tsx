import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgUser = ({ fill = '#070C16', size = 24, width, height, ...props }: CustomSVGProps) => (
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
      d="M18.04 17.188a.63.63 0 0 1-.54.312h-15a.625.625 0 0 1-.541-.937c1.19-2.057 3.023-3.532 5.163-4.232a5.625 5.625 0 1 1 5.755 0c2.14.7 3.973 2.175 5.163 4.232a.62.62 0 0 1 0 .625"
    />
  </svg>
);
export default SvgUser;
