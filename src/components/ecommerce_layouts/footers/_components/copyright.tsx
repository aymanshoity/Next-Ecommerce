// CopyRight.tsx
import React from 'react';
import { FooterProps } from './types';

interface CopyRightProps {
  footerData: FooterProps; // single footer item
}

const CopyRight: React.FC<CopyRightProps> = ({ footerData }) => {
  return (
    <div className='lg:mb-0 h-full mb-[64px]'>
      <p className='lg:text-left text-center'>{footerData.copyright}</p>
    </div>
  );
};

export default CopyRight;
