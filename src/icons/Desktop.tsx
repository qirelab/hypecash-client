import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgDesktop = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M16.25 3.125H3.75A1.875 1.875 0 0 0 1.875 5v8.75a1.875 1.875 0 0 0 1.875 1.875h5.625v1.25H7.5a.625.625 0 1 0 0 1.25h5a.624.624 0 1 0 0-1.25h-1.875v-1.25h5.625a1.875 1.875 0 0 0 1.875-1.875V5a1.875 1.875 0 0 0-1.875-1.875m0 11.25H3.75a.625.625 0 0 1-.625-.625V12.5h13.75v1.25a.624.624 0 0 1-.625.625"
    />
  </svg>
);
export default SvgDesktop;
