import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgChats = ({ fill = '#070C16', size = 24, width, height, ...props }: CustomSVGProps) => (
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
      d="M18.125 7.5a1.25 1.25 0 0 0-1.25-1.25h-2.5v-2.5a1.25 1.25 0 0 0-1.25-1.25h-10a1.25 1.25 0 0 0-1.25 1.25v10a.625.625 0 0 0 1.016.486l2.734-2.205v2.344a1.25 1.25 0 0 0 1.25 1.25h7.312l2.922 2.36a.625.625 0 0 0 .833-.043.62.62 0 0 0 .183-.442zm-3.324 7.014a.63.63 0 0 0-.39-.139H6.874v-2.5h6.25a1.25 1.25 0 0 0 1.25-1.25V7.5h2.5v8.691z"
    />
  </svg>
);
export default SvgChats;
