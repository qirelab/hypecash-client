import * as React from 'react';
import CustomSVGProps from '@/types/CustomSVGProps';

const SvgUsersThree = ({ fill = '#070C16', size = 32, width, height, ...props }: CustomSVGProps) => (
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
      d="M5.01 11.547a.31.31 0 0 1-.313.328H1.25a.625.625 0 0 1-.61-.482.65.65 0 0 1 .127-.541A5.3 5.3 0 0 1 2.891 9.18a3.125 3.125 0 1 1 5.192-2.797.31.31 0 0 1-.178.326A5.01 5.01 0 0 0 5 11.25c0 .1 0 .199.01.297m14.218-.696a5.3 5.3 0 0 0-2.119-1.67 3.126 3.126 0 1 0-5.192-2.797.31.31 0 0 0 .178.326A5.01 5.01 0 0 1 15 11.25c0 .1 0 .199-.01.297a.31.31 0 0 0 .313.328h3.447a.625.625 0 0 0 .61-.482.65.65 0 0 0-.128-.542zm-6.953 3.373a3.75 3.75 0 1 0-4.56 0 5.64 5.64 0 0 0-2.631 2.339.625.625 0 0 0 .541.937h8.75a.625.625 0 0 0 .541-.937 5.64 5.64 0 0 0-2.636-2.339z"
    />
  </svg>
);
export default SvgUsersThree;
