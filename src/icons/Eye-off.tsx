import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgEyeoff = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
  <svg
    preserveAspectRatio="none"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    width={width || size}
    height={height || size}
    {...props}
  >
    <path
      fill={fill}
      /* eslint-disable-next-line max-len */
      d="M19.881 12.998a.84.84 0 0 1-.327 1.174.913.913 0 0 1-1.216-.316l-1.249-2.108a9.6 9.6 0 0 1-2.234.99L15.247 15a.83.83 0 0 1-.154.64.9.9 0 0 1-.725.359.9.9 0 0 1-.574-.203.85.85 0 0 1-.302-.512l-.381-2.201c-.74.08-1.487.08-2.226 0l-.378 2.203a.85.85 0 0 1-.303.513.91.91 0 0 1-1.046.07.9.9 0 0 1-.252-.229.84.84 0 0 1-.153-.64l.392-2.267a9.6 9.6 0 0 1-2.234-.99l-1.249 2.114a.89.89 0 0 1-.54.4.92.92 0 0 1-.676-.084.86.86 0 0 1-.415-.522.83.83 0 0 1 .088-.652l1.364-2.297q-.694-.605-1.282-1.309a.836.836 0 0 1 .152-1.181.91.91 0 0 1 1.23.103C6.77 9.734 8.847 11.426 12 11.426s5.23-1.692 6.418-3.112a.911.911 0 0 1 1.246-.124.836.836 0 0 1 .137 1.202q-.589.703-1.284 1.309z"
    />
  </svg>
);
export default SvgEyeoff;
