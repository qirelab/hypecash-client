import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgNotepad = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M16.25 2.5h-1.875v-.625a.625.625 0 1 0-1.25 0V2.5h-2.5v-.625a.625.625 0 1 0-1.25 0V2.5h-2.5v-.625a.625.625 0 0 0-1.25 0V2.5H3.75a.625.625 0 0 0-.625.625v12.5a2.5 2.5 0 0 0 2.5 2.5h8.75a2.5 2.5 0 0 0 2.5-2.5v-12.5a.625.625 0 0 0-.625-.625M9.375 4.375a.625.625 0 0 1 1.25 0V5a.625.625 0 1 1-1.25 0zM6.25 5.625A.625.625 0 0 1 5.625 5v-.625a.625.625 0 0 1 1.25 0V5a.625.625 0 0 1-.625.625m6.25 7.5h-5a.625.625 0 1 1 0-1.25h5a.624.624 0 1 1 0 1.25m0-2.5h-5a.625.625 0 1 1 0-1.25h5a.625.625 0 1 1 0 1.25M14.375 5a.625.625 0 1 1-1.25 0v-.625a.625.625 0 1 1 1.25 0z"
    />
  </svg>
);
export default SvgNotepad;
