import React from 'react'

type FooterProps = {
   footerData: {
      type: string;
      [key: string]: any;
   }[];
};
function CopyRight({ footerData }: FooterProps) {
   return (
      <div>
         {footerData.map((section, index) => (
            <div key={index}>
               {section.type === 'text' && (
                  <p>{section.content}</p>
               )}
            </div>

         )
         )}
      </div>
   )
}

export default CopyRight