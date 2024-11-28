import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCaretLeft = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 6 12"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M5.797 10.662c.13.147.203.346.203.554a.84.84 0 0 1-.203.554.66.66 0 0 1-.49.23.66.66 0 0 1-.49-.23L.204 6.554A.8.8 0 0 1 .053 6.3a.87.87 0 0 1 0-.6.8.8 0 0 1 .15-.254L4.818.23a.66.66 0 0 1 .49-.23c.184 0 .36.083.49.23S6 .576 6 .784a.84.84 0 0 1-.203.554L1.675 5.999z"
    />
  </svg>
);
export default SvgCaretLeft;
