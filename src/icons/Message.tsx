import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgMessage = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      fillRule="evenodd"
      /* eslint-disable-next-line max-len */
      d="M6.538 6.02c-.691.114-1.293.59-1.611 1.271-.096.204-.218.572-.196.588.447.322 7.221 4.89 7.252 4.89s6.805-4.568 7.252-4.89c.022-.016-.1-.384-.195-.588a2.27 2.27 0 0 0-1.342-1.213l-.214-.073-5.4-.005c-2.972-.002-5.467.007-5.546.02m-1.871 6.578c0 2.8.006 3.242.045 3.456.09.494.264.853.584 1.216q.525.593 1.259.695c.332.047 10.524.047 10.856 0 .772-.107 1.442-.681 1.732-1.482.159-.44.158-.417.15-3.894l-.008-3.202-3.43 2.325c-1.886 1.278-3.485 2.352-3.553 2.386a.84.84 0 0 1-.638 0c-.068-.034-1.646-1.093-3.506-2.355-1.86-1.26-3.407-2.307-3.437-2.325-.053-.031-.054.035-.054 3.18"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgMessage;
