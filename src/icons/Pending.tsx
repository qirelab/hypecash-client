import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgPending = ({ fill = '#EFC045', size = 20, width, height, ...props }: CustomSVGProps) => (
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
      d="M10 .25A9.75 9.75 0 1 0 19.75 10 9.76 9.76 0 0 0 10 .25m-7.5 10.5a.75.75 0 1 1 0-1.5h2.25a.75.75 0 1 1 0 1.5zm4.318 3.492-1.594 1.594a.75.75 0 1 1-1.06-1.061l1.593-1.594a.75.75 0 0 1 1.06 1.06zm0-7.424a.75.75 0 0 1-1.06 0L4.164 5.224a.75.75 0 1 1 1.063-1.058L6.821 5.76a.75.75 0 0 1-.003 1.058M10.75 17.5a.75.75 0 1 1-1.5 0v-2.25a.75.75 0 1 1 1.5 0zm0-12.75a.75.75 0 1 1-1.5 0V2.5a.75.75 0 0 1 1.5 0zm5.084 11.084a.75.75 0 0 1-1.061 0l-1.594-1.594a.75.75 0 0 1 1.06-1.06l1.594 1.594a.75.75 0 0 1 .001 1.06M17.5 10.75h-2.25a.75.75 0 1 1 0-1.5h2.25a.75.75 0 1 1 0 1.5"
    />
  </svg>
);
export default SvgPending;
