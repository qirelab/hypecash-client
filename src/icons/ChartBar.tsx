import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgChartBar = ({ fill = '#070C16', size = 24, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 24 25"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M21.75 20a.75.75 0 0 1-.75.75H3a.75.75 0 1 1 0-1.5h.75v-6a.75.75 0 0 1 .75-.75h2.25a.75.75 0 0 1 .75.75v6H9V8.75A.75.75 0 0 1 9.75 8h3a.75.75 0 0 1 .75.75v10.5H15v-15a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 .75.75v15H21a.75.75 0 0 1 .75.75"
    />
  </svg>
);
export default SvgChartBar;
