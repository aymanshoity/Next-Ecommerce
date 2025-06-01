import React from 'react'

type FooterProps = {
   footerData: {
      type: string;
      [key: string]: any;
   }[];
};
function CopyRight({ footerData }: FooterProps) {
   return (
      <div className='lg:mb-0 h-full mb-[64px]'>
         {footerData.map((section, index) => (
            <div  key={index}>
               {section.type === 'text' && (
                  <p className='lg:text-left text-center'>{section.content}</p>
               )}
            </div>

         )
         )}
      </div>
   )
}

export default CopyRight