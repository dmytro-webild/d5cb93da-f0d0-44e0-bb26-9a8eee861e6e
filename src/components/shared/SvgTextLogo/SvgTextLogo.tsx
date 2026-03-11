import React from 'react';

interface SvgTextLogoProps {
  text: string;
  className?: string;
  dominantBaseline?: 'auto' | 'text-bottom' | 'alphabetic' | 'ideographic' | 'middle' | 'central' | 'mathematical' | 'hanging';
}

export const SvgTextLogo: React.FC<SvgTextLogoProps> = ({
  text,
  className = '',
  dominantBaseline = 'middle',
}) => {
  return (
    <svg
      viewBox="0 0 1000 200"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={text}
    >
      <text
        x="500"
        y="100"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="120"
        fontWeight="bold"
        fill="currentColor"
      >
        {text}
      </text>
    </svg>
  );
}

export default SvgTextLogo;