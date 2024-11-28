import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgChat = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 32 33"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M29 8.5v16a2 2 0 0 1-2 2H10.375L6.3 30.02l-.011.009a1.99 1.99 0 0 1-2.138.281A1.98 1.98 0 0 1 3 28.5v-20a2 2 0 0 1 2-2h22a2 2 0 0 1 2 2"
    />
  </svg>
);
export default SvgChat;
