import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgMoneyWavy = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M19.081 4.688a.63.63 0 0 0-.605-.032c-3.354 1.64-5.75.872-8.281.061C7.53 3.87 4.78 2.991.974 4.848a.63.63 0 0 0-.35.561v9.37a.625.625 0 0 0 .9.562c3.353-1.641 5.748-.872 8.284-.061 1.504.48 3.035.97 4.766.97 1.335 0 2.791-.29 4.446-1.098a.63.63 0 0 0 .35-.561V5.22a.63.63 0 0 0-.29-.533M3.75 11.875a.625.625 0 1 1-1.25 0v-5a.625.625 0 0 1 1.25 0zM10 12.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m7.5.625a.625.625 0 1 1-1.25 0v-5a.625.625 0 1 1 1.25 0z"
    />
  </svg>
);
export default SvgMoneyWavy;
