import * as React from 'react';
import type { SVGProps } from 'react';

interface PointSVGProps extends SVGProps<SVGSVGElement> {
  active?: boolean;
}

const SvgPoint = ({ active, ...props }: PointSVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={21}
    height={21}
    fill="none"
    {...props}
  >
    <rect width={21} height={21} fill={active ? '#91FF4D' : '#1F2350'} fillOpacity={active ? 0.2 : 0.8} rx={10.5} />
    <circle cx={10.5} cy={10.5} r={7.5} fill={active ? '#91FF4D' : '#A7B1F4'} />
  </svg>
);
export default SvgPoint;
