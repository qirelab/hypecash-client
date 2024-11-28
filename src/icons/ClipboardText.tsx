import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgClipboardText = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 32 32"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M21.5 20.5A1.5 1.5 0 0 1 20 22h-8a1.5 1.5 0 1 1 0-3h8a1.5 1.5 0 0 1 1.5 1.5M20 14h-8a1.5 1.5 0 0 0 0 3h8a1.5 1.5 0 1 0 0-3m7.5-8v21a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 27V6A2.5 2.5 0 0 1 7 3.5h4.316a6.486 6.486 0 0 1 9.368 0H25A2.5 2.5 0 0 1 27.5 6M12.536 7.5h6.928a3.5 3.5 0 0 0-6.928 0m11.964-1h-2.176c.116.492.176.995.176 1.5v1a1.5 1.5 0 0 1-1.5 1.5H11A1.5 1.5 0 0 1 9.5 9V8c0-.505.06-1.008.176-1.5H7.5v20h17z"
    />
  </svg>
);
export default SvgClipboardText;
