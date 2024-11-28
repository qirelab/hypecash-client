import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgCaretRight = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M.203 10.662a.84.84 0 0 0-.203.554c0 .208.073.407.203.554s.306.23.49.23.36-.083.49-.23l4.613-5.216a.8.8 0 0 0 .151-.254.87.87 0 0 0 0-.6.8.8 0 0 0-.15-.254L1.182.23A.66.66 0 0 0 .693 0a.66.66 0 0 0-.49.23A.84.84 0 0 0 0 .784c0 .208.073.407.203.554l4.122 4.661z"
    />
  </svg>
);
export default SvgCaretRight;
